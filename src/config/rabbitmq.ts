export const rabbitmqConfig = {
  url: process.env.RABBITMQ_URL || "amqp://localhost:5672",
  prefetch: parseInt(process.env.QUEUE_PREFETCH || "2", 10),
  queues: {
    gradeReport: "report.grade",
    nineboxReport: "report.ninebox",
    gradeReportRetry: "report.grade.retry",
    nineboxReportRetry: "report.ninebox.retry",
    gradeReportDead: "report.grade.dead",
    nineboxReportDead: "report.ninebox.dead",
  },
  deadLetterExchange: "dlx.reports",
  maxRetries: parseInt(process.env.MAX_RETRIES || "3", 10),
  retryDelayMs: parseInt(process.env.QUEUE_RETRY_DELAY_MS || "30000", 10),
};
