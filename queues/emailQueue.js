import { Queue, Worker } from "bullmq";
import redis from "../config/redis.js";

const emailQueue = new Queue("emailQueue", { connection: redis });

emailQueue.createWorker = (processor) => {
  return new Worker("emailQueue", processor, { connection: redis });
};

export default emailQueue;
