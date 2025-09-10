// testjob.js
import emailQueue from "./queues/emailQueue.js";

const recipients = [
  "vv73091@gmail.com",
  "vvikram7102@gmail.com",
  "vvikram3312@gmail.com",
  "vikramshubham10@gmail.com",
  "1sarthak1@gmail.com",
];

// Har ek recipient ke liye ek job add karo
for (const email of recipients) {
  await emailQueue.add("sendEmail", {
    to: email,
    subject: "🚀 Bulk Email Test",
    template: "<p>Hello {{name}}, this is a bulk email test!</p>",
    variables: { name: email.split("@")[0] }, // naam auto generate
  });
}

console.log("✅ Bulk jobs added to queue");
process.exit(0);
