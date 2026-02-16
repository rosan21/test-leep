# Grades Module

## Overview

The Grades module provides information about available grades and their configurations in the LEEP system.

## Location

```
src/modules/grades/
├── controllers/
│   └── grades.controller.ts
├── services/
│   └── grades.service.ts
└── routes.ts
```

## Supported Grades

| Grade | ID | Chapters | Description |
|-------|-----|----------|-------------|
| Grade 6 | 1 | 4 | Elementary level |
| Grade 9 | 4 | 5 | Middle school |
| Grade 10 | 5 | 4 | High school |

## Endpoints

### List All Grades

```http
GET /api/grades/
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Grade 6",
      "chapters": 4,
      "description": "Elementary level curriculum"
    },
    {
      "id": 4,
      "name": "Grade 9",
      "chapters": 5,
      "description": "Middle school curriculum"
    },
    {
      "id": 5,
      "name": "Grade 10",
      "chapters": 4,
      "description": "High school curriculum"
    }
  ]
}
```

### Get Grade Details

```http
GET /api/grades/:grade
```

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| grade | string | Grade identifier (e.g., "9") |

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 4,
    "name": "Grade 9",
    "chapters": 5,
    "description": "Middle school curriculum",
    "chapterDetails": [
      {
        "chapter": 1,
        "weeks": [1, 2, 3, 4],
        "formIds": [1, 2, 3, 4]
      },
      {
        "chapter": 2,
        "weeks": [5, 6, 7, 8, 9],
        "formIds": [5, 6, 7, 8, 9]
      }
    ]
  }
}
```

## Grade Configuration

### Grade 6

```
Chapter 1: Weeks 1-4
Chapter 2: Weeks 5-8
Chapter 3: Weeks 9-12
Chapter 4: Weeks 13-16
```

### Grade 9

```
Chapter 1: Weeks 1-4   (Forms 1-4)
Chapter 2: Weeks 5-9   (Forms 5-9)
Chapter 3: Weeks 10-14 (Forms 10-14)
Chapter 4: Weeks 15-17 (Forms 15-17)
Chapter 5: Weeks 18-21 (Forms 18-21)
```

### Grade 10

```
Chapter 1: Weeks 1-4
Chapter 2: Weeks 5-8
Chapter 3: Weeks 9-12
Chapter 4: Weeks 13-16
```

## Constants

Grade configurations are defined in `src/modules/ninebox/utils/constants.ts`:

```typescript
const GRADE_CONFIG = {
  6: {
    gradeId: 1,
    chapters: 4,
    weeksPerChapter: 4
  },
  9: {
    gradeId: 4,
    chapters: 5,
    totalWeeks: 21
  },
  10: {
    gradeId: 5,
    chapters: 4,
    weeksPerChapter: 4
  }
};
```

## Usage

### In Report Generation

```typescript
import { GRADE_CONFIG } from '@/modules/grades/constants';

const grade9Config = GRADE_CONFIG[9];
// { gradeId: 4, chapters: 5, totalWeeks: 21 }
```

### In Ninebox Module

```typescript
// Validate chapter selection
if (chapter > GRADE_CONFIG[grade].chapters) {
  throw new Error('Invalid chapter for this grade');
}
```
