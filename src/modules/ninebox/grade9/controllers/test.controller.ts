// Example usage in your controller or service
import { Request, Response, NextFunction } from "express";
import { generateNineBoxQuery } from "@/modules/ninebox/grade9/queries/ninebox.query";

export const testController = async (req: Request, res: Response, next: NextFunction) => {
  // Generate query for chapters 1-3
  const queryCh1to3 = generateNineBoxQuery([1, 2, 3]);
  console.log(queryCh1to3);

  // // Generate query for chapters 2-3
  // const queryCh2to3 = generateNineBoxQuery([2, 3]);
  // console.log(queryCh2to3);

  // // Generate query for just chapter 1
  // const queryCh1 = generateNineBoxQuery([1]);
  // console.log(queryCh1);

  res.send(queryCh1to3);

  // This will throw an error (non-consecutive chapters)
  try {
    const invalidQuery = generateNineBoxQuery([1, 2, 3, 4, 5, 6, 7]);
  } catch (error) {
    console.error((error as Error).message); // "Chapters must be consecutive. Example: [1, 2, 3] or [2, 3]"
  }
};
