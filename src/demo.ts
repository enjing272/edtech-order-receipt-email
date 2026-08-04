import { sendEnrollmentReceipt } from "./send-receipt.ts";

const learnerEmail = process.env.RECEIPT_RECIPIENT;
if (!learnerEmail) throw new Error("Set RECEIPT_RECIPIENT to the learner email address.");

const messageId = await sendEnrollmentReceipt({
  orderId: "course-2048",
  learnerEmail,
  courseName: "Foundations of Algebra",
  amountCents: 4900,
});

console.log(`Receipt sent: ${messageId}`);
