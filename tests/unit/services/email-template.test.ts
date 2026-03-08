import {
  getReportReadyEmailSubject,
  getReportReadyEmailTemplate,
  getReportReadyEmailText,
} from "@/assets/templates/email/report-email.template";

describe("Report ready email template", () => {
  it("builds subject and includes key fields in html/text", () => {
    const params = {
      reportType: "Grade Report",
      fileUrl: "https://example.com/report.pdf",
      schoolId: 42,
      grade: "9",
      section: "A",
      generationTime: 1234,
    };

    const subject = getReportReadyEmailSubject(params.reportType);
    const html = getReportReadyEmailTemplate(params);
    const text = getReportReadyEmailText(params);

    expect(subject).toBe("Your Grade Report is Ready");

    expect(html).toContain("Your Grade Report is Ready");
    expect(html).toContain("School ID:</strong> 42");
    expect(html).toContain("Grade:</strong> 9");
    expect(html).toContain("Section:</strong> A");
    expect(html).toContain(params.fileUrl);

    expect(text).toContain("Your Grade Report is Ready");
    expect(text).toContain("School ID: 42");
    expect(text).toContain("Grade: 9");
    expect(text).toContain("Section: A");
    expect(text).toContain(`Download Report: ${params.fileUrl}`);
  });

  it("omits optional grade/section lines in text when not provided", () => {
    const text = getReportReadyEmailText({
      reportType: "NineBox Report",
      fileUrl: "https://example.com/ninebox.pdf",
      schoolId: 7,
      generationTime: 321,
    });

    expect(text).toContain("School ID: 7");
    expect(text).not.toContain("Grade:");
    expect(text).not.toContain("Section:");
  });
});
