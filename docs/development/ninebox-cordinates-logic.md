# NineBox Coordinates Assignment Logic

## Overview

The NineBox system assigns coordinates to each user based on their responses to two key questions across selected chapters. The coordinate format is a combination of two dimensions:

- **School Engagement** (X-axis): Values A, B, or C
- **Social-Emotional Learning** (Y-axis): Values 0, 1, or 2

**Coordinate Format**: `{School Engagement}{Social-Emotional Learning}`

**Examples**: `A2`, `B1`, `C0`

---

## Data Requirements

### Minimum Response Threshold (70% Rule)

Before coordinates can be assigned, users must meet minimum response requirements:

- **Question 3 (School Engagement)**: At least 70% of expected responses
- **Question 4 (Social-Emotional Learning)**: At least 70% of expected responses

**Calculation**:
- **Chapter 1 only**: Minimum 3 out of 4 responses (70% of 4 = 2.8 → rounds to 3)
- **Chapters 1, 2, 3**: Minimum 8 out of 11 responses (70% of 11 = 7.7 → rounds to 8)

**Result**: If either threshold is not met, the coordinate is `NULL`.

---

## Response Classification

Both questions use a 5-point scale where responses are categorized into three groups:

| Response Value | Category | Interpretation |
|----------------|----------|----------------|
| `a`, `b` | Low | Negative/Low engagement or development |
| `c`, `d` | Medium | Moderate engagement or development |
| `e` | High | Positive/High engagement or development |

---

## School Engagement (X-Axis) Logic

School Engagement is derived from **Question 3** responses across all selected chapters.

### Step 1: Count Response Categories

Count the number of responses in each category:
- `Low_Count` = Count of 'a' or 'b' responses
- `Medium_Count` = Count of 'c' or 'd' responses  
- `High_Count` = Count of 'e' responses

### Step 2: Apply Decision Rules

The coordinate is assigned based on which category dominates:

```
IF High_Count > MAX(Medium_Count, Low_Count) THEN
    Engagement = 'A'
ELSE IF Medium_Count >= Low_Count THEN
    Engagement = 'B'
ELSE
    Engagement = 'C'
END IF
```

### Interpretation

- **A (High Engagement)**: User has more 'e' responses than both medium and low categories
- **B (Moderate Engagement)**: User has medium responses >= low responses (but not high dominant)
- **C (Low Engagement)**: User has more low responses than medium responses

### Edge Cases

**When High_Count = Medium_Count**:
- The first condition fails (High is not > Medium when they're equal)
- Falls through to second condition → assigns **B (Moderate)**
- Example: 5 'e', 5 'c/d', 1 'a/b' → Result: **B**

**When High_Count = Medium_Count = Low_Count**:
- All categories equal (e.g., 3, 3, 3)
- Second condition (Medium >= Low) is true → assigns **B (Moderate)**

**When Medium_Count = Low_Count**:
- Second condition (Medium >= Low) is true → assigns **B (Moderate)**
- Example: 6 'e', 2 'c/d', 2 'a/b' → Result: **A** (High dominates)
- Example: 1 'e', 4 'c/d', 4 'a/b' → Result: **B** (tie goes to Medium)

---

## Social-Emotional Learning (Y-Axis) Logic

Social-Emotional Learning is derived from **Question 4** responses across all selected chapters.

### Step 1: Count Response Categories

Count the number of responses in each category:
- `Low_Count` = Count of 'a' or 'b' responses
- `Medium_Count` = Count of 'c' or 'd' responses
- `High_Count` = Count of 'e' responses

### Step 2: Apply Decision Rules

The coordinate is assigned based on which category dominates:

```
IF High_Count > MAX(Medium_Count, Low_Count) THEN
    SEL = 2
ELSE IF Medium_Count >= Low_Count THEN
    SEL = 1
ELSE
    SEL = 0
END IF
```

### Interpretation

- **2 (High SEL)**: User has more 'e' responses than both medium and low categories
- **1 (Moderate SEL)**: User has medium responses >= low responses (but not high dominant)
- **0 (Low SEL)**: User has more low responses than medium responses

### Edge Cases

**When High_Count = Medium_Count**:
- The first condition fails (High is not > Medium when they're equal)
- Falls through to second condition → assigns **1 (Moderate)**
- Example: 5 'e', 5 'c/d', 1 'a/b' → Result: **1**

**When High_Count = Medium_Count = Low_Count**:
- All categories equal (e.g., 3, 3, 3)
- Second condition (Medium >= Low) is true → assigns **1 (Moderate)**

**When Medium_Count = Low_Count**:
- Second condition (Medium >= Low) is true → assigns **1 (Moderate)**
- Example: 6 'e', 2 'c/d', 2 'a/b' → Result: **2** (High dominates)
- Example: 1 'e', 4 'c/d', 4 'a/b' → Result: **1** (tie goes to Medium)

---

## Complete Coordinate Assignment

The final coordinate is a concatenation of both dimensions:

```sql
CONCAT(School_Engagement, Social_Emotional_Learning)
```

### The 9 Possible Coordinates

| Coordinate | School Engagement | Social-Emotional Learning | Interpretation |
|------------|-------------------|---------------------------|----------------|
| **A2** | High | High | Thriving student |
| **A1** | High | Moderate | Engaged but developing SEL |
| **A0** | High | Low | Engaged but low SEL |
| **B2** | Moderate | High | Moderate engagement, high SEL |
| **B1** | Moderate | Moderate | Average overall |
| **B0** | Moderate | Low | Moderate engagement, low SEL |
| **C2** | Low | High | Low engagement but high SEL |
| **C1** | Low | Moderate | Low engagement, moderate SEL |
| **C0** | Low | Low | Needs intervention |

---

## Example Calculations

### Example 1: User with High Engagement (Chapters 1-3)

**Question 3 Responses** (11 total):
- 'e': 7 responses
- 'c': 2 responses
- 'd': 2 responses
- Total: 11 responses ✓ (meets 70% threshold)

**Question 4 Responses** (11 total):
- 'e': 4 responses
- 'c': 3 responses
- 'd': 3 responses
- 'b': 1 response
- Total: 11 responses ✓ (meets 70% threshold)

**School Engagement Calculation**:
- High_Count = 7
- Medium_Count = 4 (c+d)
- Low_Count = 0
- Since 7 > MAX(4, 0) → **Result: A**

**Social-Emotional Learning Calculation**:
- High_Count = 4
- Medium_Count = 6 (c+d)
- Low_Count = 1
- Since 4 is NOT > MAX(6, 1) and 6 >= 1 → **Result: 1**

**Final Coordinate: A1**

---

### Example 2: User with Insufficient Responses

**Question 3 Responses** (11 total):
- 'e': 3 responses
- 'c': 2 responses
- Total: 5 responses ✗ (does not meet 70% threshold of 8)

**Question 4 Responses** (11 total):
- 'e': 6 responses
- 'c': 3 responses
- Total: 9 responses ✓ (meets 70% threshold)

**Result**: Since Question 3 has only 5 responses (< 8 required), the coordinate is **NULL**

---

## SQL Implementation

The logic is implemented in SQL using nested CASE statements:

```sql
CASE
    -- Check 70% threshold for both Q3 and Q4
    WHEN Q3_response_count < threshold OR Q4_response_count < threshold
    THEN NULL
    
    -- Otherwise, concatenate engagement + SEL
    ELSE CONCAT(
        -- School Engagement logic (Q3)
        CASE 
            WHEN Q3_high_count > GREATEST(Q3_medium_count, Q3_low_count) THEN 'A'
            WHEN Q3_medium_count >= Q3_low_count THEN 'B'
            ELSE 'C'
        END,
        
        -- Social-Emotional Learning logic (Q4)
        CASE 
            WHEN Q4_high_count > GREATEST(Q4_medium_count, Q4_low_count) THEN '2'
            WHEN Q4_medium_count >= Q4_low_count THEN '1'
            ELSE '0'
        END
    )
END AS "Coordinates"
```

---

## Key Points

1. **Independence**: School Engagement and Social-Emotional Learning are calculated independently
2. **Threshold**: Both dimensions require 70% response rate to generate coordinates
3. **Dominance**: The logic uses "greater than" for high category and "greater than or equal" for medium category
4. **Dynamic**: The system adapts based on the number of chapters selected
5. **NULL Handling**: Missing or insufficient data results in NULL coordinates rather than default values

---

## Dynamic SQL Generation for Different Chapters

The NineBox system uses dynamic SQL query generation to support flexible chapter selection. This allows the report to work with any combination of consecutive chapters (e.g., Chapter 1 only, Chapters 1-2, Chapters 1-3, etc.) without requiring separate queries for each combination.

### Architecture Overview

The SQL generation is handled by three main components:

1. **Configuration** (`utils/constants.ts`) - Defines chapter, week, form, and field mappings
2. **Chapter Utilities** (`utils/chapter.util.ts`) - Validates chapters and extracts relevant data
3. **Query Generator** (`queries/ninebox.query.ts`) - Builds the dynamic SQL query

### Configuration Structure

The `nineBoxConfig` object defines the mapping between chapters, weeks, forms, and field IDs:

```typescript
export const nineBoxConfig = {
  chapters: {
    1: {
      forms: {
        week1: { formId: 1, fields: { question3: 5, question4: 7 } },
        week2: { formId: 2, fields: { question3: 14, question4: 16 } },
        week3: { formId: 3, fields: { question3: 27, question4: 29 } },
        week4: { formId: 4, fields: { question3: 34, question4: 36 } }
      }
    },
    2: {
      forms: {
        week5: { formId: 5, fields: { question3: 43, question4: 45 } },
        week6: { formId: 6, fields: { question3: 54, question4: 56 } },
        // ... more weeks
      }
    }
    // ... more chapters
  }
}
```

**Key Elements**:
- Each chapter contains multiple weeks
- Each week has a unique form ID
- Each form has specific field IDs for Question 3 (School Engagement) and Question 4 (Social-Emotional Learning)

### Chapter Validation

Before generating SQL, the system validates the requested chapters:

```typescript
function validateChapters(chapters: number[]) {
  // 1. Check if chapters exist in configuration
  // 2. Ensure chapters are consecutive (e.g., [1,2,3] valid, [1,3] invalid)
  // 3. Throw error if validation fails
}
```

**Validation Rules**:
- At least one chapter must be specified
- All chapters must exist in the configuration
- Chapters must be consecutive (no gaps allowed)

### Data Extraction

The `getChapterData()` function processes the selected chapters and extracts:

```typescript
function getChapterData(chapters: number[]) {
  return {
    allForms: [1, 2, 3, 4],              // Unique form IDs
    allQuestion3Fields: [5, 14, 27, 34], // All Q3 field IDs
    allQuestion4Fields: [7, 16, 29, 36], // All Q4 field IDs
    weekColumns: [                        // Dynamic column selectors
      {
        week: "Ch1_week1",
        q3Select: "MAX(CASE WHEN s.form_id = 1 AND a.field_id = 5 THEN LEFT(a.value, 1) END)",
        q4Select: "MAX(CASE WHEN s.form_id = 1 AND a.field_id = 7 THEN LEFT(a.value, 1) END)"
      },
      // ... more weeks
    ]
  }
}
```

### Dynamic SQL Components

The query generator uses the extracted data to build dynamic SQL sections:

#### 1. Form and Field Lists

```typescript
const formIdList = "1, 2, 3, 4";          // Forms for selected chapters
const q3FieldList = "5, 14, 27, 34";      // Q3 fields for selected chapters
const q4FieldList = "7, 16, 29, 36";      // Q4 fields for selected chapters
```

These lists are injected into WHERE and CASE conditions throughout the query.

#### 2. Week Response Columns

Individual week responses are dynamically generated:

```sql
SELECT 
    -- For Chapter 1, Week 1:
    MAX(CASE WHEN s.form_id = 1 AND a.field_id = 5 THEN LEFT(a.value, 1) END) 
        AS "Ch1_week1 Question 3 Response",
    MAX(CASE WHEN s.form_id = 1 AND a.field_id = 7 THEN LEFT(a.value, 1) END) 
        AS "Ch1_week1 Question 4 Response",
    
    -- For Chapter 1, Week 2:
    MAX(CASE WHEN s.form_id = 2 AND a.field_id = 14 THEN LEFT(a.value, 1) END) 
        AS "Ch1_week2 Question 3 Response",
    -- ... more weeks
```

The number of week columns adjusts based on selected chapters.

#### 3. Response Count Aggregations

Dynamic aggregation across selected chapters:

```sql
-- Example for Question 3, Response 'e'
SUM(CASE 
    WHEN s.form_id IN (1, 2, 3, 4)          -- Dynamic form list
         AND a.field_id IN (5, 14, 27, 34)  -- Dynamic field list
         AND LEFT(a.value, 1) = 'e' 
    THEN 1 
    ELSE 0 
END) AS "Q3_Count_e"
```

This pattern is repeated for all response values (a, b, c, d, e) for both questions.

#### 4. Minimum Response Thresholds

The 70% threshold is calculated dynamically:

```typescript
const minResponsesQ3 = Math.ceil(allQuestion3Fields.length * 0.7);
const minResponsesQ4 = Math.ceil(allQuestion4Fields.length * 0.7);
```

**Examples**:
- **Chapter 1 only**: 4 weeks → 70% of 4 = 2.8 → rounds to **3 minimum**
- **Chapters 1-3**: 11 weeks → 70% of 11 = 7.7 → rounds to **8 minimum**

These values are injected into the SQL:

```sql
WHEN SUM(CASE 
    WHEN s.form_id IN (${formIdList}) 
         AND a.field_id IN (${q3FieldList}) 
         AND a.value IS NOT NULL
    THEN 1 
    ELSE 0 
END) < ${minResponsesQ3}  -- Dynamic threshold
THEN NULL
```

#### 5. Coordinate Logic

The same coordinate logic is applied, but operates on dynamically scoped data:

```sql
CASE
    -- Check 70% threshold (dynamic)
    WHEN response_count < ${minResponsesQ3} OR response_count < ${minResponsesQ4}
    THEN NULL
    
    -- Concatenate engagement + SEL
    ELSE CONCAT(
        -- School Engagement (dynamic form/field lists)
        CASE 
            WHEN high_count > GREATEST(medium_count, low_count) THEN 'A'
            WHEN medium_count >= low_count THEN 'B'
            ELSE 'C'
        END,
        -- Social-Emotional Learning (dynamic form/field lists)
        CASE 
            WHEN high_count > GREATEST(medium_count, low_count) THEN '2'
            WHEN medium_count >= low_count THEN '1'
            ELSE '0'
        END
    )
END AS "Coordinates"
```

### Example: Comparing Different Chapter Selections

#### Chapter 1 Only

```typescript
chapters = [1]
```

**Generated Lists**:
- Forms: `1, 2, 3, 4`
- Q3 Fields: `5, 14, 27, 34`
- Q4 Fields: `7, 16, 29, 36`
- Min Responses: **3** (70% of 4)

**SQL Condition Example**:
```sql
WHEN s.form_id IN (1, 2, 3, 4) 
     AND a.field_id IN (5, 14, 27, 34)
```

#### Chapters 1-3

```typescript
chapters = [1, 2, 3]
```

**Generated Lists**:
- Forms: `1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11`
- Q3 Fields: `5, 14, 27, 34, 43, 54, 63, 74, 87, 100, 111`
- Q4 Fields: `7, 16, 29, 36, 45, 56, 65, 76, 89, 102, 113`
- Min Responses: **8** (70% of 11)

**SQL Condition Example**:
```sql
WHEN s.form_id IN (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11) 
     AND a.field_id IN (5, 14, 27, 34, 43, 54, 63, 74, 87, 100, 111)
```

### Benefits of Dynamic SQL Generation

1. **Flexibility**: Supports any combination of consecutive chapters without code changes
2. **Maintainability**: Adding new chapters/weeks only requires configuration updates
3. **Consistency**: Same coordinate logic applies regardless of chapter selection
4. **Performance**: Single query execution regardless of complexity
5. **Accuracy**: Correct thresholds automatically calculated based on data scope

### Adding New Chapters or Weeks

To add new data to the system:

1. **Update Configuration** (`utils/constants.ts`):
   ```typescript
   chapters: {
     4: {
       forms: {
         week15: { formId: 12, fields: { question3: 126, question4: 128 } }
       }
     }
   }
   ```

2. **No Code Changes Required**: The system automatically:
   - Includes new forms/fields in queries
   - Adjusts minimum response thresholds
   - Generates appropriate week columns
   - Applies coordinate logic to expanded dataset

---

