export type UserResponse = {
  "User ID": number;
  Name: string;
  Email: string;
  Week1Question3Response: string;
  "Week1 Question 4 Response": string;
  "Week2 Question 3 Response": string;
  "Week2 Question 4 Response": string;
  "Week3 Question 3 Response": string;
  "Week3 Question 4 Response": string;
  "Week4 Question 3 Response": string;
  "Week4 Question 4 Response": string;
  Q3_Count_a: number;
  Q3_Count_b: number;
  Q3_Count_c: number;
  Q3_Count_d: number;
  Q3_Count_e: number;
  Q4_Count_a: number;
  Q4_Count_b: number;
  Q4_Count_c: number;
  Q4_Count_d: number;
  Q4_Count_e: number;
  "School Engagement": string;
  "Social-Emotional Learning": number;
  Coordinates: string;
};

export type CoordinatesMap = {
  [key: string]: { userId: number; email: string; name: string }[];
};
