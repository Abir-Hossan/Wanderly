import "server-only";

export function recoveryEnabled() {
  return Boolean(process.env.RESEND_API_KEY && process.env.WANDERLY_EMAIL_FROM);
}

export async function sendPasswordReset(email: string, url: string) {
  const key = process.env.RESEND_API_KEY;
  const sender = process.env.WANDERLY_EMAIL_FROM;
  if (!key || !sender) throw new Error("Password recovery email is unavailable.");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: sender, to: [email], subject: "Reset your Wanderly password",
      text: `Use this link to reset your Wanderly password: ${url}\n\nIf you did not request a password reset, you can ignore this message.`,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error("Password recovery email could not be delivered.");
}
