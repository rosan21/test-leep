import {
  Week6Q3Analysis,
  getTopOptionsWeek6Q1,
  week9Q2Analysis,
} from "@/modules/report/grade9/services/chapter2.service";
import { week13and14Q1Analysis } from "@/modules/report/grade9/services/chapter3.service";
import { week17Q1Analysis } from "@/modules/report/grade9/services/chapter4.service";
import {
  totalResponseForWeek21Q1,
  week21Q2Analysis,
} from "@/modules/report/grade9/services/chapter5.service";

import * as chapter2Processors from "@/modules/report/grade9/response-processors/chapter2";
import * as chapter3Processors from "@/modules/report/grade9/response-processors/chapter3";
import * as chapter4Processors from "@/modules/report/grade9/response-processors/chapter4";
import * as chapter5Processors from "@/modules/report/grade9/response-processors/chapter5";

jest.mock("@/modules/report/grade9/response-processors/chapter2", () => ({
  week5Question1Responses: jest.fn(),
  week5Question2Responses: jest.fn(),
  week6Question1Responses: jest.fn(),
  week6Question2Responses: jest.fn(),
  week6Question3Responses: jest.fn(),
  week8Question1Responses: jest.fn(),
  week8Question2Responses: jest.fn(),
  week8Question6Responses: jest.fn(),
  week9Question1Responses: jest.fn(),
  week9Question2Responses: jest.fn(),
  week9Question3Responses: jest.fn(),
  week9Question7Responses: jest.fn(),
}));

jest.mock("@/modules/report/grade9/response-processors/chapter3", () => ({
  week10and11Question1Responses: jest.fn(),
  week10and11Question2Responses: jest.fn(),
  week10and11Question6Responses: jest.fn(),
  week12Question1Responses: jest.fn(),
  week12Question5Responses: jest.fn(),
  week13and14Question1Responses: jest.fn(),
  week13and14Question2Responses: jest.fn(),
  week13and14Question3Responses: jest.fn(),
  week13and14Question8Responses: jest.fn(),
}));

jest.mock("@/modules/report/grade9/response-processors/chapter4", () => ({
  week15Question1Responses: jest.fn(),
  week15Question5Responses: jest.fn(),
  week16Question1Responses: jest.fn(),
  week16Question2Responses: jest.fn(),
  week16Question6Responses: jest.fn(),
  week17Question1Responses: jest.fn(),
  week17Question2Responses: jest.fn(),
  week17Question3Responses: jest.fn(),
  week17Question5Responses: jest.fn(),
  week17Question6Responses: jest.fn(),
}));

jest.mock("@/modules/report/grade9/response-processors/chapter5", () => ({
  week18Question1Responses: jest.fn(),
  week18Question2Responses: jest.fn(),
  week18Question5Responses: jest.fn(),
  week18Question7Responses: jest.fn(),
  week19Question1Responses: jest.fn(),
  week19Question2Responses: jest.fn(),
  week19Question6Responses: jest.fn(),
  week20Question1Responses: jest.fn(),
  week20Question5Responses: jest.fn(),
  week21Question1Responses: jest.fn(),
  week21Question2Responses: jest.fn(),
  week21Question3Responses: jest.fn(),
  week21Question4Responses: jest.fn(),
}));

describe("Grade 9 report services sparse data guards", () => {
  it("handles empty week 6 Q1 responses without throwing", () => {
    (chapter2Processors.week6Question1Responses as jest.Mock).mockReturnValue([]);

    expect(getTopOptionsWeek6Q1([])).toEqual({
      weekSixQ1MostResponse: "",
      weekSixQ1MostResponsePercentage: 0,
    });
  });

  it("handles sparse week 6 Q3 rows with numeric defaults", () => {
    (chapter2Processors.week6Question3Responses as jest.Mock).mockReturnValue([["a", 10]]);

    expect(Week6Q3Analysis([])).toEqual({
      uncommitted: 10,
      notSure: 0,
      committed: 0,
    });
  });

  it("handles partial week 9 Q2 rows with safe defaults", () => {
    (chapter2Processors.week9Question2Responses as jest.Mock).mockReturnValue([["A", "Focus", 33]]);

    expect(week9Q2Analysis([])).toEqual({
      weekNineQ2OptionOne: 33,
      weekNineQ2OptionTwo: 0,
      weekNineQ2OptionThree: 0,
      weekNineQ2OptionFour: 0,
      weekNineQ2OptionFive: 0,
      recommendationTwo: "A",
    });
  });

  it("handles empty week 13 and 14 Q1 rows", () => {
    (chapter3Processors.week13and14Question1Responses as jest.Mock).mockReturnValue([]);

    expect(week13and14Q1Analysis([])).toEqual({
      weekThirteenAndFourteenQ1OptionOne: 0,
      weekThirteenAndFourteenQ1OptionTwo: 0,
      weekThirteenAndFourteenQ1OptionThree: 0,
      weekThirteenAndFourteenQ1OptionFour: 0,
      weekThirteenAndFourteenQ1OptionFive: 0,
      recommendationOne: "",
    });
  });

  it("handles single-row week 17 Q1 response", () => {
    (chapter4Processors.week17Question1Responses as jest.Mock).mockReturnValue([
      ["A", "Prioritize attendance", 40],
    ]);

    expect(week17Q1Analysis([])).toEqual({
      weekSeventeenQ1OptionOne: 40,
      weekSeventeenQ1OptionTwo: 0,
      weekSeventeenQ1OptionThree: 0,
      weekSeventeenQ1OptionFour: 0,
      weekSeventeenQ1OptionFive: 0,
      recommendationOne: "Prioritize attendance",
    });
  });

  it("handles empty week 21 recommendation sets", () => {
    (chapter5Processors.week21Question1Responses as jest.Mock).mockReturnValue([]);
    (chapter5Processors.week21Question2Responses as jest.Mock).mockReturnValue([]);

    expect(totalResponseForWeek21Q1([])).toEqual({
      weekTwentyOneQ1OptionOne: 0,
      weekTwentyOneQ1OptionTwo: 0,
      weekTwentyOneQ1OptionThree: 0,
      weekTwentyOneQ1OptionFour: 0,
      weekTwentyOneQ1OptionFive: 0,
      recommendationOne: "",
    });

    expect(week21Q2Analysis([])).toEqual({ recommendationTwo: "" });
  });
});
