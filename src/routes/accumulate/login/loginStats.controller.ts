import { Request, Response, NextFunction } from "express";
import { loginStats } from "../../../queries/accumulate/login.query";
import { runQuery } from "../../../controllers/commonController";

// Step 1: Define TypeScript interfaces for type safety

// Interface for your current API response format
interface ApiLoginData {
  month_key: string;
  month_label: string;
  user_type: string;
  total_logins: number;
}

// Interface for the Chart.js format
interface ChartDataset {
  label: string;
  data: number[];
}

interface ChartJsFormat {
  school_id: string;
  school_name: string;
  chart: string;
  labels: string[];
  data: ChartDataset[];
}

// Step 2: Helper function to convert month labels (keeping year for clarity)
function convertMonthLabel(monthLabel: string): string {
  const monthMap: { [key: string]: string } = {
    'Jan': 'Jan', 'Feb': 'Feb', 'Mar': 'Mar', 'Apr': 'Apr',
    'May': 'May', 'Jun': 'June', 'Jul': 'July', 'Aug': 'Aug',
    'Sep': 'Sept', 'Oct': 'Oct', 'Nov': 'Nov', 'Dec': 'Dec'
  };
  
  // Split "Jan 2024" into ["Jan", "2024"]
  const [monthPart, yearPart] = monthLabel.split(' ');
  const convertedMonth = monthMap[monthPart] || monthPart;
  
  // Return format: "Jan 2024"
  return `${convertedMonth} ${yearPart}`;
}

// Step 3: Main transformation function
function transformApiDataToChartJs(
  apiData: ApiLoginData[], 
  schoolId: string,
  schoolName?: string
): ChartJsFormat {
  
  // Step 3a: Extract unique months and user types
  const uniqueMonths = [...new Set(apiData.map(item => item.month_key))].sort();
  const uniqueUserTypes = [...new Set(apiData.map(item => item.user_type))];
  
  // Step 3b: Create labels array (convert month format)
  const labels = uniqueMonths.map(monthKey => {
    const item = apiData.find(d => d.month_key === monthKey);
    return item ? convertMonthLabel(item.month_label) : monthKey;
  });
  
  // Step 3c: Create data array for each user type
  const data: ChartDataset[] = uniqueUserTypes.map(userType => {
    const userTypeData = uniqueMonths.map(monthKey => {
      const item = apiData.find(d => 
        d.month_key === monthKey && d.user_type === userType
      );
      return item ? item.total_logins : 0;
    });
    
    return {
      label: userType,
      data: userTypeData
    };
  });
  
  // Step 3d: Return the Chart.js formatted object
  return {
    school_id: schoolId,
    school_name: schoolName || "Unknown School",
    chart: "loginStats",
    labels,
    data
  };
}


export const loginStatsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Extract optional filter parameters from the query string
    const startDate = req.query.startDate || null;
    const endDate = req.query.endDate || null;
    const school_id = req.query.school_id || null;

    // the params should be in this formate ['2024-09-01', '2025-06-01', '9']

    // Prepare parameters array for the query
    const params = [
      startDate, // For start date filter
      endDate, // For end date filter
      school_id, // For school filter
    ];

    // Execute the query with the parameters
    const [loginStatsQuery] = await Promise.all([
      runQuery(loginStats(), params),
    ]);

    const transformed = transformApiDataToChartJs(loginStatsQuery, "SCH001", "ABC High School");

    console.log();
    // Send the response with the query result
    res.status(200).json(transformed);
  } catch (error) {
    next(error);
  }
};
