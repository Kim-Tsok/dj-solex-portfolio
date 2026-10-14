export type Enquiry = {
  name: string;
  email: string;
  phone?: string;
  service: string;
  date?: string;
  details: string;
  persona?: string;
};

export const LIMITS = {
  name: 100,
  email: 200,
  phone: 40,
  service: 80,
  date: 40,
  details: 2000,
} as const;

/** The text that lands in WhatsApp — used for the visitor prefill and the CallMeBot ping. */
export function formatEnquiry(e: Enquiry) {
  const lines = [
    "Hi DJ Solex 👋 New enquiry from your website:",
    "",
    `*Service:* ${e.service}`,
    `*Name:* ${e.name}`,
    `*Email:* ${e.email}`,
  ];
  if (e.phone) lines.push(`*Phone:* ${e.phone}`);
  if (e.date) lines.push(`*Date:* ${e.date}`);
  lines.push("", e.details);
  return lines.join("\n");
}
