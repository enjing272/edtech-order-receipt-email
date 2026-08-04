import { infrai } from "./infrai.ts";

export type EnrollmentOrder = {
  orderId: string;
  learnerEmail: string;
  courseName: string;
  amountCents: number;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatAmount(amountCents: number): string {
  return `$${(amountCents / 100).toFixed(2)}`;
}

export async function sendEnrollmentReceipt(order: EnrollmentOrder): Promise<string> {
  const course = escapeHtml(order.courseName);
  const receipt = await infrai.email.send(
    {
      to: order.learnerEmail,
      subject: `Receipt for ${order.courseName}`,
      html: `<h1>Enrollment confirmed</h1><p>Thanks for enrolling in <strong>${course}</strong>.</p><p>Order: ${escapeHtml(order.orderId)}</p><p>Total: ${formatAmount(order.amountCents)}</p>`,
    },
    `enrollment-receipt:${order.orderId}`,
  );
  return receipt.message_id;
}
