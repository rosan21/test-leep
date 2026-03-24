import { ConsumeMessage } from "amqplib";
import { logger } from "@/core/logger/logger.service";
import { getChannel } from "@/core/queue/connection";
import { rabbitmqConfig } from "@/config/rabbitmq";
import { updateJobStatus, getJob } from "@/shared/services/jobService";
import { sendReportEmail } from "@/shared/services/emailService";
import { insertReportGenerationQuery } from "@/shared/queries/report-generation.query";
import { runQuery } from "@/core/database/query";

// Job types
export interface ReportJobData {
  jobId: string;
  reportIdentity: "grade9.chapter1" | "ninebox.grade9" | string;
  jobType: "grade_report" | "ninebox_report";
  params: Record<string, any>;
}

const resolveGrade = (job: ReportJobData): string | null => {
  const gradeFromParams =
    typeof job.params?.grade === "string" && job.params.grade.trim().length > 0
      ? job.params.grade.trim()
      : null;

  if (gradeFromParams) {
    return gradeFromParams;
  }

  const identity = job.reportIdentity || "";
  if (identity.startsWith("grade6.")) return "6";
  if (identity.startsWith("grade9.") || identity.startsWith("ninebox.grade9")) return "9";
  if (identity.startsWith("grade10.")) return "10";

  return null;
};

const queueMetrics = {
  processed: 0,
  succeeded: 0,
  failed: 0,
  retried: 0,
  deadLettered: 0,
};

export function getQueueMetricsSnapshot() {
  return {
    ...queueMetrics,
  };
}

export async function enqueueReportJob(data: ReportJobData) {
  const channel = getChannel();
  const queueName =
    data.jobType === "grade_report"
      ? rabbitmqConfig.queues.gradeReport
      : rabbitmqConfig.queues.nineboxReport;

  return channel.sendToQueue(queueName, Buffer.from(JSON.stringify(data)), {
    persistent: true,
    messageId: data.jobId,
  });
}

async function executeSyncController(
  controller: (req: any, res: any, next: (err?: unknown) => void) => Promise<void>,
  params: Record<string, any>,
) {
  let statusCode = 200;
  let responseBody: any;
  let nextError: unknown;

  const req = { query: params } as any;
  const res = {
    status(code: number) {
      statusCode = code;
      return this;
    },
    json(body: any) {
      responseBody = body;
      return this;
    },
  } as any;

  await controller(req, res, (error?: unknown) => {
    nextError = error;
  });

  if (nextError) {
    throw nextError;
  }

  if (statusCode >= 400 || !responseBody?.success) {
    throw new Error(responseBody?.message || "Synchronous report execution failed");
  }

  const data = responseBody?.data || {};
  const meta = responseBody?.meta || {};

  return {
    url: data.fileUrl,
    fileUrl: data.fileUrl,
    fileName: data.fileName,
    fileSize: data.fileSize,
    schoolName: data.schoolName,
    generationTime: meta.pdfGenerationTime || meta.processingTime || 0,
  };
}

async function executeReportByIdentity(reportIdentity: string, params: Record<string, any>) {
  switch (reportIdentity) {
    case "grade9.chapter1": {
      const { chapter1ReportControllerSync } =
        await import("@/modules/report/grade9/controllers/chapter1.controller");
      return executeSyncController(chapter1ReportControllerSync, params);
    }
    case "grade9.chapter2": {
      const { chapter2ReportControllerSync } =
        await import("@/modules/report/grade9/controllers/chapter2.controller");
      return executeSyncController(chapter2ReportControllerSync, params);
    }
    case "grade9.chapter3": {
      const { chapter3ReportControllerSync } =
        await import("@/modules/report/grade9/controllers/chapter3.controller");
      return executeSyncController(chapter3ReportControllerSync, params);
    }
    case "grade9.chapter4": {
      const { chapter4ReportControllerSync } =
        await import("@/modules/report/grade9/controllers/chapter4.controller");
      return executeSyncController(chapter4ReportControllerSync, params);
    }
    case "grade9.chapter5": {
      const { chapter5ReportControllerSync } =
        await import("@/modules/report/grade9/controllers/chapter5.controller");
      return executeSyncController(chapter5ReportControllerSync, params);
    }
    case "grade10.chapter1": {
      const { chapter1ReportControllerSync } =
        await import("@/modules/report/grade10/controllers/chapter1.controller");
      return executeSyncController(chapter1ReportControllerSync, params);
    }
    case "grade6.chapter1": {
      const { chapter1ReportControllerSync } =
        await import("@/modules/report/grade6/controllers/chapter1.controller");
      return executeSyncController(chapter1ReportControllerSync, params);
    }
    case "ninebox.grade9": {
      const { nineBoxReportControllerSync } =
        await import("@/modules/ninebox/grade9/controllers/ninebox.report.controller");
      return executeSyncController(nineBoxReportControllerSync, params);
    }
    default:
      throw new Error(`Unsupported report identity: ${reportIdentity}`);
  }
}

async function processMessage(job: ReportJobData) {
  const requestId = job.jobId;
  logger.info(`Processing ${job.reportIdentity} job ${requestId}`, {
    requestId,
    reportIdentity: job.reportIdentity,
  });

  try {
    const grade = resolveGrade(job);

    queueMetrics.processed += 1;
    await updateJobStatus(requestId, "processing", { startedAt: true });

    const result = await executeReportByIdentity(job.reportIdentity, job.params);
    const generationTime = result?.generationTime || 0;

    await updateJobStatus(requestId, "completed", {
      completedAt: true,
      fileUrl: result?.url || result?.fileUrl || null,
      fileName: result?.fileName || null,
      generationTime,
    });

    try {
      await runQuery(insertReportGenerationQuery, [
        job.jobType === "grade_report" ? "GradeReport" : "NineBox",
        job.params.school_id || job.params.schoolId || null,
        grade,
        job.params.section || null,
        result?.url || result?.fileUrl || null,
        result?.fileName || null,
        result?.fileSize || null,
        generationTime,
      ]);
    } catch (err) {
      logger.warn("Failed to insert generation log", err);
    }

    try {
      const jobRecord = await getJob(requestId);
      const recipientEmail =
        jobRecord?.requester_email ||
        (typeof job.params?.requesterEmail === "string" ? job.params.requesterEmail : null);

      if (recipientEmail && (result?.url || result?.fileUrl)) {
        const fileUrl = result?.url || result?.fileUrl;
        const reportType = job.jobType === "grade_report" ? "Grade Report" : "NineBox Report";

        await sendReportEmail({
          to: recipientEmail,
          subject: `Your ${reportType} is Ready`,
          message: `Your ${reportType} has been successfully generated.\n\nDownload your report here:\n${fileUrl}`,
        });
      }
    } catch (err) {
      logger.warn("Failed to send report email", err);
    }

    queueMetrics.succeeded += 1;

    return result;
  } catch (error) {
    queueMetrics.failed += 1;
    logger.error(`Job ${requestId} failed`, {
      error,
      message: error instanceof Error ? error.message : "Unknown queue error",
      stack: error instanceof Error ? error.stack : undefined,
    });
    await updateJobStatus(requestId, "failed", { errorMessage: (error as Error).message });
    throw error;
  }
}

export async function startReportWorker() {
  const channel = getChannel();
  const consumerTags: string[] = [];

  const resolveQueueNames = (jobType: "grade_report" | "ninebox_report") => {
    if (jobType === "grade_report") {
      return {
        mainQueue: rabbitmqConfig.queues.gradeReport,
        retryQueue: rabbitmqConfig.queues.gradeReportRetry,
      };
    }

    return {
      mainQueue: rabbitmqConfig.queues.nineboxReport,
      retryQueue: rabbitmqConfig.queues.nineboxReportRetry,
    };
  };

  const consumeHandler = (jobType: "grade_report" | "ninebox_report") => {
    return async (msg: ConsumeMessage | null) => {
      if (!msg) {
        return;
      }

      const { mainQueue, retryQueue } = resolveQueueNames(jobType);
      const currentRetryCount = Number(msg.properties.headers?.["x-retry-count"] || 0);

      try {
        const data = JSON.parse(msg.content.toString()) as ReportJobData;
        await processMessage({ ...data, jobType });
        channel.ack(msg);
      } catch (error) {
        logger.error("Queue job failed", {
          error,
          message: error instanceof Error ? error.message : "Unknown queue error",
          stack: error instanceof Error ? error.stack : undefined,
          jobType,
          retryCount: currentRetryCount,
        });

        if (currentRetryCount < rabbitmqConfig.maxRetries) {
          queueMetrics.retried += 1;
          channel.sendToQueue(retryQueue, msg.content, {
            persistent: true,
            messageId: msg.properties.messageId,
            contentType: msg.properties.contentType,
            correlationId: msg.properties.correlationId,
            headers: {
              ...(msg.properties.headers || {}),
              "x-retry-count": currentRetryCount + 1,
            },
          });
          channel.ack(msg);
          return;
        }

        channel.publish(rabbitmqConfig.deadLetterExchange, mainQueue, msg.content, {
          persistent: true,
          messageId: msg.properties.messageId,
          contentType: msg.properties.contentType,
          correlationId: msg.properties.correlationId,
          headers: {
            ...(msg.properties.headers || {}),
            "x-retry-count": currentRetryCount,
            "x-final-failure": true,
            "x-failure-message": error instanceof Error ? error.message : "Unknown queue error",
          },
        });

        queueMetrics.deadLettered += 1;

        channel.ack(msg);
      }
    };
  };

  const gradeConsumer = await channel.consume(
    rabbitmqConfig.queues.gradeReport,
    consumeHandler("grade_report"),
  );
  consumerTags.push(gradeConsumer.consumerTag);

  const nineboxConsumer = await channel.consume(
    rabbitmqConfig.queues.nineboxReport,
    consumeHandler("ninebox_report"),
  );
  consumerTags.push(nineboxConsumer.consumerTag);

  logger.info("RabbitMQ report worker started");
  const metricsIntervalId = setInterval(() => {
    logger.info("Queue worker metrics", {
      ...queueMetrics,
      maxRetries: rabbitmqConfig.maxRetries,
      retryDelayMs: rabbitmqConfig.retryDelayMs,
    });
  }, 60000);

  metricsIntervalId.unref();

  return {
    close: async () => {
      logger.info("RabbitMQ worker close requested");
      clearInterval(metricsIntervalId);
      await Promise.all(
        consumerTags.map(async (consumerTag) => {
          try {
            await channel.cancel(consumerTag);
          } catch (error) {
            logger.warn("Failed to cancel consumer", { consumerTag, error });
          }
        }),
      );
    },
  };
}
