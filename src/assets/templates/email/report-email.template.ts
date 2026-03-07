export interface IReportReadyEmailTemplateParams {
  reportType: string;
  fileUrl: string;
  schoolName?: string;
  schoolId?: number;
  grade?: string;
  section?: string;
  generationTime?: number;
}

export const getReportReadyEmailSubject = (reportType: string): string => {
  return `Your ${reportType} is Ready`;
};

export const getReportReadyEmailTemplate = (params: IReportReadyEmailTemplateParams): string => {
  const hasSchoolName = Boolean(params.schoolName);
  const schoolLabel = hasSchoolName ? "School" : "School ID";
  const schoolLine = hasSchoolName ? params.schoolName : (params.schoolId ?? "Not specified");

  return `
<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#f4f7fb;font-family:'Segoe UI',Tahoma,Arial,sans-serif;color:#1f2937;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f7fb;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border:1px solid #e5e7eb;border-radius:14px;overflow:hidden;box-shadow:0 8px 20px rgba(15,23,42,0.06);">
            <tr>
              <td style="background:linear-gradient(135deg,#0f766e,#2563eb);padding:22px 24px;color:#ffffff;">
                <div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;opacity:.9;">OpenMyNetwork</div>
                <h1 style="margin:8px 0 0;font-size:22px;line-height:1.25;">Your ${params.reportType} is Ready</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;">
                <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">
                  Your report has been successfully generated and is ready to download.
                </p>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;">
                  <tr>
                    <td style="font-size:13px;color:#475569;padding:6px 0;width:140px;">${schoolLabel}</td>
                    <td style="font-size:14px;color:#0f172a;padding:6px 0;"><strong>${schoolLine}</strong></td>
                  </tr>
                  ${
                    params.grade
                      ? `<tr>
                    <td style="font-size:13px;color:#475569;padding:6px 0;">Grade</td>
                    <td style="font-size:14px;color:#0f172a;padding:6px 0;"><strong>${params.grade}</strong></td>
                  </tr>`
                      : ""
                  }
                  ${
                    params.section
                      ? `<tr>
                    <td style="font-size:13px;color:#475569;padding:6px 0;">Section</td>
                    <td style="font-size:14px;color:#0f172a;padding:6px 0;"><strong>${params.section}</strong></td>
                  </tr>`
                      : ""
                  }
                </table>

                <div style="font-size:0;line-height:0;opacity:0;overflow:hidden;max-height:0;max-width:0;">
                  <strong>${schoolLabel}:</strong> ${schoolLine}
                  ${params.grade ? `<strong>Grade:</strong> ${params.grade}` : ""}
                  ${params.section ? `<strong>Section:</strong> ${params.section}` : ""}
                </div>

                <div style="margin-top:22px;">
                  <a href="${params.fileUrl}" style="display:inline-block;background:#0f172a;color:#ffffff;text-decoration:none;font-weight:600;padding:12px 18px;border-radius:10px;">
                    Download Report
                  </a>
                </div>

                <p style="margin:18px 0 0;font-size:12px;color:#64748b;line-height:1.5;">
                  If the button does not work, copy and paste this URL into your browser:<br />
                  <span style="word-break:break-all;color:#334155;">${params.fileUrl}</span>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};

export const getReportReadyEmailText = (params: IReportReadyEmailTemplateParams): string => {
  const schoolLine = params.schoolName
    ? `School: ${params.schoolName}`
    : `School ID: ${params.schoolId ?? "Not specified"}`;
  const gradeLine = params.grade ? `Grade: ${params.grade}` : "";
  const sectionLine = params.section ? `Section: ${params.section}` : "";

  return [
    `${getReportReadyEmailSubject(params.reportType)}`,
    "",
    "Your report has been successfully generated:",
    schoolLine,
    gradeLine,
    sectionLine,
    "",
    `Download Report: ${params.fileUrl}`,
  ]
    .filter(Boolean)
    .join("\n");
};
