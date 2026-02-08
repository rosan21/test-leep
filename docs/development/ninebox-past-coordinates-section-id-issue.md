# NineBox Past Coordinates — `section_id` Overwrite Issue

## Overview

When generating NineBox reports, students are expected to see their **past coordinate** (from a previous report run) displayed alongside their current coordinate. This allows teachers to track student progress over time.

However, an architectural mismatch between how `section_id` is **saved** and how it is **queried** causes some students to appear without past coordinates, even when a previous report was generated.

---

## Current Table Schema

```sql
CREATE TABLE IF NOT EXISTS ninebox_student_coordinates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    school_id INT NOT NULL,
    section_id INT NULL,
    grade VARCHAR(10) NOT NULL,
    coordinate VARCHAR(5) NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_school_grade (user_id, school_id, grade),

    INDEX idx_school_id (school_id),
    INDEX idx_section_id (section_id),
    INDEX idx_grade (grade)
);
```

**Key observation**: The UNIQUE constraint is on `(user_id, school_id, grade)` — `section_id` is **NOT** part of it.

This means each student has exactly **one record** per school per grade, regardless of section.

---

## The Problem

### Root Cause: `section_id` is overwritten on every upsert

The batch upsert query includes:

```sql
ON DUPLICATE KEY UPDATE
  coordinate = VALUES(coordinate),
  section_id = VALUES(section_id),   -- ← this overwrites section_id every time
  updated_at = CURRENT_TIMESTAMP
```

Because `section_id` is not part of the unique key, the upsert always hits the same row for a given student. The `section_id` column gets stamped with whatever value was passed in the most recent report generation — it does **not** represent a permanent attribute of the student record.

### How This Breaks Past Coordinates

Consider the following sequence of report generations for the same school/grade:

| Run | Request Parameters | Students in Dataset | `section_id` saved |
|-----|-------------------|---------------------|-------------------|
| 1 | `chapters=1` (no section) | All students | `NULL` |
| 2 | `chapters=1,2&section=5` | Only section 5 students | `5` for section 5 students; others untouched (still `NULL`) |
| 3 | `chapters=1,2` (no section) | All students | `NULL` again for everyone |

After Run 2, the table contains a mix:
- Students in section 5 → `section_id = 5`
- All other students → `section_id = NULL` (untouched from Run 1)

### The Broken Fetch Query

```typescript
// In ninebox.service.ts
const query = sectionId ? getPastCoordinatesWithSectionQuery : getPastCoordinatesQuery;
```

```sql
-- getPastCoordinatesWithSectionQuery
SELECT user_id, coordinate
FROM ninebox_student_coordinates
WHERE school_id = ? AND grade = ? AND section_id = ?
```

When Run 3 generates a report **without** a section filter and calls `fetchPastCoordinates`, it uses `getPastCoordinatesQuery` which fetches all records — this works fine.

But when a report is generated **with** `section_id = 5`, the fetch uses `getPastCoordinatesWithSectionQuery` with `WHERE section_id = 5`. This only returns students whose **last save** happened with `section_id = 5`. Any student whose record was last written during a non-section run (with `section_id = NULL`) will **not be returned** — they appear in the report without a past coordinate.

### Concrete Example

```
Timeline:
  - Jan 1: Generate report for school=1, chapters=1 (no section)
            → All 40 students saved with section_id = NULL

  - Jan 15: Generate report for school=1, chapters=1,2, section=5
            → 10 students in section 5 are updated, section_id = 5
            → The other 30 students remain with section_id = NULL

  - Jan 15 fetch (with section=5):
            → getPastCoordinatesWithSectionQuery: WHERE section_id = 5
            → Returns only 10 students ✅
            → The 10 section-5 students see their past coordinate from Jan 1 ✅

  - Feb 1: Generate report for school=1, chapters=1,2,3 (no section)
           → 40 students fetched, no section filter
           → getPastCoordinatesQuery: WHERE school_id = 1 AND grade = '9'
           → Returns all 40 students ✅ (this scenario actually works)

  - Feb 15: Generate report for school=1, chapters=1,2,3, section=5
            → 10 students in section 5
            → getPastCoordinatesWithSectionQuery: WHERE section_id = 5
            → Only 10 students have section_id = 5 (those updated on Jan 15)
            → The other students in section 5 added after Jan 15 have section_id = NULL
            → They appear WITHOUT a past coordinate ❌
```

---

## Secondary Issue: Students Below Threshold Were Not Saved (Pre-fix)

Before the recent fix, `saveCurrentCoordinates` filtered out students with `null` coordinates:

```typescript
// OLD code (before fix)
const validUsers = response.filter((user) => user.Coordinates && user.Coordinates.trim() !== "");
```

Students who didn't meet the 70% response threshold had no record saved. On subsequent runs, they appeared without past coordinates even if they now qualified. This has been fixed — below-threshold students are now saved with coordinate `"N/A"`.

---

## Why the Section Filter Doesn't Make Sense Here

Since the UNIQUE key is `(user_id, school_id, grade)`:

1. Each student has **exactly one row** in the table, regardless of section
2. `section_id` just reflects the **most recent report's section parameter**
3. It is **not a reliable identifier** of which section a student belongs to
4. Filtering past coordinates by `section_id` therefore yields unpredictable results

The `section_id` column in this table does not mean "this student is in this section." It means "the last time this student's coordinate was saved, this section parameter was used."

---

## Proposed Solutions

### Option A — Remove `section_id` from the fetch filter (Simplest)

Since there is one record per student anyway, `section_id` adds no value as a lookup filter.

**Changes required:**
- Always use `getPastCoordinatesQuery` (without section filter)
- Remove `getPastCoordinatesWithSectionQuery`
- Remove `section_id` from `ON DUPLICATE KEY UPDATE` so it reflects the student's actual section, not the report parameter

```typescript
// In ninebox.service.ts - fetchPastCoordinates
export async function fetchPastCoordinates(schoolId, grade, sectionId?) {
  // Always fetch by school + grade only; section_id is not a reliable filter
  const results = await runQuery(getPastCoordinatesQuery, [schoolId, grade]);
  // ...
}
```

**Pros:** Simple, no schema changes, reliable
**Cons:** Loses the ability to filter history by section (but it was broken anyway)

---

### Option B — Remove `section_id` from the table entirely

Since `section_id` is unreliable and serves no functional purpose given the current unique key design, remove it from the coordinates table.

**Changes required:**
- `ALTER TABLE ninebox_student_coordinates DROP COLUMN section_id`
- Remove `section_id` from all queries and service functions
- Remove the `idx_section_id` index

```sql
ALTER TABLE ninebox_student_coordinates DROP COLUMN section_id;
```

**Pros:** Cleaner schema, no confusion about what `section_id` means
**Cons:** Schema migration required; loses section metadata (though it was unreliable)

---

### Option C — Change the UNIQUE key to include `section_id` (Complex)

If true per-section history is needed (e.g., a student can exist in multiple sections), change the unique key.

**Changes required:**
- `ALTER TABLE ninebox_student_coordinates DROP INDEX unique_user_school_grade`
- `ALTER TABLE ninebox_student_coordinates ADD UNIQUE KEY unique_user_school_grade_section (user_id, school_id, grade, section_id)`

**Critical problem — MySQL NULL behavior:**

In MySQL, `NULL` values in a UNIQUE index are treated as **distinct from each other**. This means:

```sql
-- These would all be treated as DIFFERENT unique records:
INSERT (user_id=1, school_id=1, grade='9', section_id=NULL)   -- record 1
INSERT (user_id=1, school_id=1, grade='9', section_id=NULL)   -- record 2 (NOT duplicate!)
INSERT (user_id=1, school_id=1, grade='9', section_id=NULL)   -- record 3 (NOT duplicate!)
```

This means every non-section report run would create a **new row** instead of updating, causing unbounded table growth and multiple conflicting records per student.

**Workaround**: Use a sentinel value like `0` instead of `NULL` to represent "no section":

```sql
UNIQUE KEY unique_user_school_grade_section (user_id, school_id, grade, section_id)
-- Always insert 0 instead of NULL when no section is specified
```

**Pros:** True per-section history
**Cons:** Schema migration + application changes + NULL sentinel pattern is confusing; the fetch query now needs to handle `section_id = 0` vs real section IDs

---

### Option D — Separate tables for with-section and without-section runs (Most flexible)

Keep the current table for the "all students" snapshot and add a separate table for section-specific snapshots.

```sql
-- Current table: global snapshot per student
ninebox_student_coordinates (user_id, school_id, grade) -- UNIQUE

-- New table: section-specific snapshots
ninebox_student_coordinates_by_section (user_id, school_id, grade, section_id) -- UNIQUE, section_id NOT NULL
```

**Pros:** Clean separation of concerns; both global and section history preserved
**Cons:** More tables, more complex save/fetch logic

---

## Recommendation

**Option A** is the most pragmatic fix with the least risk. The `section_id` filter was already broken, so removing it doesn't lose any real functionality. It can be done entirely in application code with no schema migration.

**Option B** follows naturally after Option A and cleans up the schema, but requires a migration.

**Option C** requires careful handling of the MySQL NULL uniqueness behavior and is not recommended unless true per-section history tracking becomes a firm requirement.

---

## Files Affected by Any Fix

| File | Change Needed |
|------|---------------|
| `src/modules/ninebox/grade9/services/ninebox.service.ts` | Update `fetchPastCoordinates` and `saveCurrentCoordinates` |
| `src/modules/ninebox/grade9/queries/ninebox-coordinates.query.ts` | Remove or update section query |
| Database migration | Required for Option B, C, or D |
