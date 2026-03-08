import { getChannel } from "@/core/queue/connection";
import { logger } from "@/core/logger/logger.service";

export async function publishJob(queue: string, data: any) {
  const channel = getChannel();
  const message = Buffer.from(JSON.stringify(data));

  const sent = channel.sendToQueue(queue, message, {
    persistent: true,
    messageId: data.jobId,
  });

  if (sent) {
    logger.info(`Job published to ${queue}`, { jobId: data.jobId });
  }

  return sent;
}
