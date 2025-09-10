import { Worker } from "bullmq";
import handlebars from "handlebars";
import transporter from "./config/mailer.js";
import IORedis from "ioredis";

const connection = new IORedis(process.env.REDIS_URL, {
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
});

// Worker create
const worker = new Worker(
  "emailQueue",
  async (job) => {
    const { to, subject, template, variables } = job.data;

    // Compile handlebars template
    const compiled = handlebars.compile(template);
    const html = compiled(variables);

    // Send email
    await transporter.sendMail({
      from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
      to,
      subject,
      html,
    });

    console.log(`📩 Email sent to ${to}`);
  },
  { connection }
);

console.log("👷 Worker started, waiting for jobs...");

// Worker events
worker.on("completed", (job) => {
  console.log(`✅ Job ${job.id} completed for ${job.data.to}`);
});

worker.on("failed", (job, err) => {
  console.error(`❌ Job ${job?.id} failed: ${err.message}`);
});
