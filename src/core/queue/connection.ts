import amqp, { Channel, ChannelModel } from "amqplib";
import { rabbitmqConfig } from "@/config/rabbitmq";
import { logger } from "@/core/logger/logger.service";

let connection: ChannelModel | null = null;
let channel: Channel | null = null;
let rabbitMqConnected = false;

export async function connectRabbitMQ() {
  try {
    connection = await amqp.connect(rabbitmqConfig.url);
    channel = await connection.createChannel();

    await channel.prefetch(rabbitmqConfig.prefetch);

    await channel.assertExchange(rabbitmqConfig.deadLetterExchange, "direct", {
      durable: true,
    });

    await channel.assertQueue(rabbitmqConfig.queues.gradeReportDead, { durable: true });
    await channel.assertQueue(rabbitmqConfig.queues.nineboxReportDead, { durable: true });

    await channel.bindQueue(
      rabbitmqConfig.queues.gradeReportDead,
      rabbitmqConfig.deadLetterExchange,
      rabbitmqConfig.queues.gradeReport,
    );
    await channel.bindQueue(
      rabbitmqConfig.queues.nineboxReportDead,
      rabbitmqConfig.deadLetterExchange,
      rabbitmqConfig.queues.nineboxReport,
    );

    await channel.assertQueue(rabbitmqConfig.queues.gradeReportRetry, {
      durable: true,
      arguments: {
        "x-message-ttl": rabbitmqConfig.retryDelayMs,
        "x-dead-letter-exchange": "",
        "x-dead-letter-routing-key": rabbitmqConfig.queues.gradeReport,
      },
    });

    await channel.assertQueue(rabbitmqConfig.queues.nineboxReportRetry, {
      durable: true,
      arguments: {
        "x-message-ttl": rabbitmqConfig.retryDelayMs,
        "x-dead-letter-exchange": "",
        "x-dead-letter-routing-key": rabbitmqConfig.queues.nineboxReport,
      },
    });

    await channel.assertQueue(rabbitmqConfig.queues.gradeReport, { durable: true });
    await channel.assertQueue(rabbitmqConfig.queues.nineboxReport, { durable: true });

    rabbitMqConnected = true;
    logger.info("RabbitMQ connected");
    return channel;
  } catch (error) {
    rabbitMqConnected = false;
    logger.error("RabbitMQ connection failed", error);
    throw error;
  }
}

export function getChannel() {
  if (!channel) throw new Error("RabbitMQ channel not initialized");
  return channel;
}

export async function closeRabbitMQ() {
  try {
    rabbitMqConnected = false;
    await channel?.close();
    await connection?.close();
    channel = null;
    connection = null;
    logger.info("RabbitMQ connection closed");
  } catch (err) {
    logger.warn("Error closing RabbitMQ", err);
  }
}

export function isRabbitMQConnected(): boolean {
  return rabbitMqConnected && channel !== null && connection !== null;
}

export async function getRabbitMQQueueDepths(): Promise<Record<string, number>> {
  if (!channel) {
    return {};
  }

  const activeChannel = channel;

  const queueNames = [
    rabbitmqConfig.queues.gradeReport,
    rabbitmqConfig.queues.nineboxReport,
    rabbitmqConfig.queues.gradeReportRetry,
    rabbitmqConfig.queues.nineboxReportRetry,
    rabbitmqConfig.queues.gradeReportDead,
    rabbitmqConfig.queues.nineboxReportDead,
  ];

  const depthEntries = await Promise.all(
    queueNames.map(async (queueName) => {
      try {
        const queueStatus = await activeChannel.checkQueue(queueName);
        return [queueName, queueStatus.messageCount] as const;
      } catch {
        return [queueName, 0] as const;
      }
    }),
  );

  return Object.fromEntries(depthEntries);
}
