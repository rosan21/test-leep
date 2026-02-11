# Ninebox Module

## Overview

The Ninebox module generates nine-box analysis reports that position students on a 2D grid based on School Engagement and Social-Emotional Learning (SEL) metrics.

## Location

```md
src/modules/ninebox/
├── grade9/
│   ├── controllers/
│   │   └── ninebox.report.controller.ts
│   ├── services/
│   │   └── ninebox.service.ts
│   ├── queries/
│   │   ├── ninebox.query.ts
│   │   └── ninebox-coordinates.query.ts
│   └── generators/
│       └── ninebox-generator.ts
├── types/
│   ├── index.ts
│   └── ninebox-response.types.ts
├── utils/
│   ├── chapter.util.ts
│   ├── constants.ts
│   ├── coordinates.util.ts
│   └── formatters.ts
└── routes.ts
```

## Nine-Box Grid

```md
        Low         Moderate        High
      (Column C)   (Column B)    (Column A)
    ┌───────────┬───────────┬───────────┐
High│    C2     │    B2     │    A2     │  (Row 2)
SEL │           │           │           │
    ├───────────┼───────────┼───────────┤
Mod │    C1     │    B1     │    A1     │  (Row 1)
SEL │           │           │           │
    ├───────────┼───────────┼───────────┤
Low │    C0     │    B0     │    A0     │  (Row 0)
SEL │           │           │           │
    └───────────┴───────────┴───────────┘
         School Engagement →
```

### Coordinate Meanings

| Coordinate | Engagement | SEL | Description |
| --- | --- | --- | --- |
| A2 | High | High | Top performers |
| A1 | High | Moderate | Strong engagement |
| A0 | High | Low | Needs SEL support |
| B2 | Moderate | High | Good SEL, needs motivation |
| B1 | Moderate | Moderate | Average performers |
| B0 | Moderate | Low | Needs attention |
| C2 | Low | High | Disengaged but capable |
| C1 | Low | Moderate | At risk |
| C0 | Low | Low | Needs intervention |

## Coordinate Calculation

### School Engagement (Question 3)

Based on response distribution:

- **A (High):** High count > Max(Medium, Low)
- **B (Moderate):** Medium count >= Low count
- **C (Low):** Otherwise

### Social-Emotional Learning (Question 4)

Based on response distribution:

- **2 (High):** High count > Max(Medium, Low)
- **1 (Moderate):** Medium count >= Low count
- **0 (Low):** Otherwise

### Response Grouping

| Response | Category |
| --- | --- |
| a, b | Low |
| c, d | Medium |
| e | High |

### 70% Threshold Rule

Students must have at least 70% of expected responses for each question to be included:

```bash
Minimum Responses = ceil(Total Weeks * 0.7)
```

Example: Chapters 1-3 = 11 weeks → Minimum 8 responses

## Past Coordinates Feature

The module tracks students' previous positions to show movement over time.

### Database Table

```sql
CREATE TABLE ninebox_student_coordinates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  school_id INT NOT NULL,
  grade VARCHAR(10) NOT NULL,
  coordinate VARCHAR(5) NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_user_school_grade (user_id, school_id, grade)
);
```

### Display Format

Students who moved show their previous position:

```md
John Doe (B1)  ← Currently in A1, was in B1
Jane Smith     ← No change or first time
```

## Endpoint

```http
POST /api/ninebox/grade-9
```

### Query Parameters

| Parameter | Type | Required | Default | Description |
| --- | --- | --- | --- | --- | --- |
| school_id | number | No | 1 | School identifier |
| section | string | No | null | Section filter |
| teacher_name | string | No | "LEEP TEACHER" | Teacher name |
| chapters | string | No | - | Comma-separated (e.g., "1,2,3") |

### Example Request

```bash
curl -X POST \
  "http://localhost:3000/api/ninebox/grade-9?school_id=1&chapters=1,2,3&teacher_name=John" \
  -H "Authorization: Bearer <token>"
```

### Response

```json
{
  "success": true,
  "message": "Nine-box report generated successfully",
  "data": {
    "fileUrl": "https://bucket.s3.amazonaws.com/ninebox/school=1/grade=9/report.pdf",
    "fileName": "grade_9_chapters_1_2_3_SchoolName_1706698200000.pdf",
    "schoolId": 1,
    "schoolName": "School Name",
    "grade": "9",
    "section": "A",
    "selectedChapters": [1, 2, 3],
    "teacherName": "John Doe",
    "generatedAt": "2024-01-31T10:30:00.000Z",
    "reportType": "NineBox",
    "fileSize": 1234567
  }
}
```

## Types

```typescript
interface NineboxStudent {
  userId: number;
  email: string;
  name: string;
  pastCoordinate?: string | null;
}

interface CoordinatesMap {
  [key: string]: NineboxStudent[];  // A0, A1, A2, B0, B1, B2, C0, C1, C2
}

interface IFinalResponseNinebox {
  year: number;
  schoolName: string;
  teacherName: string;
  sectionName: string | null;
  chapters: number[];
  grade: string;
  coordinates: CoordinatesMap;
}
```

## Services

### fetchPastCoordinates

Retrieves students' previous coordinates from the database.

```typescript
async function fetchPastCoordinates(
  schoolId: number,
  grade: string,
  sectionId?: number | null
): Promise<PastCoordinatesMap>
```

### saveCurrentCoordinates

Saves current coordinates for future reference (upsert).

```typescript
async function saveCurrentCoordinates(
  response: UserResponse[],
  schoolId: number,
  grade: string,
  sectionId?: number | null
): Promise<void>
```

### processCoordinates

Organizes students by their coordinates.

```typescript
async function processCoordinates(
  response: UserResponse[],
  pastCoordinates?: PastCoordinatesMap
): Promise<CoordinatesMap>
```

## Chapter Configuration

```typescript
// Grade 9 chapters
Chapter 1: Weeks 1-4 (Forms 1-4)
Chapter 2: Weeks 5-9 (Forms 5-9)
Chapter 3: Weeks 10-14 (Forms 10-14)
Chapter 4: Weeks 15-17 (Forms 15-17)
Chapter 5: Weeks 18-21 (Forms 18-21)
```

## PDF Report Sections

1. **Cover Page:** School info, year, chapters
2. **Nine-Box Display:** Visual 9-box image
3. **Grid Overview:** 9-box with student counts
4. **A1 & A2 Students:** High engagement lists
5. **B1 & B2 Students:** Moderate engagement lists
6. **A0 & B0 Students:** Low SEL lists
7. **C1 & C2 Students:** Low engagement lists
8. **C0 Students:** Needs intervention list
