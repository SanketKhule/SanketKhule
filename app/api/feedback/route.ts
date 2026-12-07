import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const ratingLabels: Record<number, string> = {
  1: "Needs work",
  2: "Could be better",
  3: "Solid",
  4: "Really good",
  5: "Exceptional",
};

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

type FeedbackBody = {
  name?: unknown;
  email?: unknown;
  role?: unknown;
  rating?: unknown;
  message?: unknown;
  website?: unknown;
};

function asTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function singleLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character] ?? character,
  );
}

function isRateLimited(key: string) {
  const now = Date.now();
  const bucket = rateBuckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  if (bucket.count >= RATE_LIMIT) return true;

  bucket.count += 1;
  return false;
}

function detailRow(label: string, value: string) {
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #e8eff7;font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:#7b8da5;width:132px;vertical-align:top;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #e8eff7;font-size:14px;line-height:1.6;color:#18283c;">${value}</td>
    </tr>`;
}

function buildEmail({
  appName,
  name,
  email,
  role,
  rating,
  message,
  receivedAt,
}: {
  appName: string;
  name: string;
  email: string;
  role: string;
  rating: number;
  message: string;
  receivedAt: string;
}) {
  const label = ratingLabels[rating];
  const safeName = escapeHtml(name);
  const safeEmail = email
    ? `<a href="mailto:${escapeHtml(email)}" style="color:#4f6f94;text-decoration:none;">${escapeHtml(email)}</a>`
    : '<span style="color:#7b8da5;">Not provided</span>';
  const safeRole = escapeHtml(role || "Not specified");
  const safeMessage = escapeHtml(message);

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:32px 16px;background:#edf3f8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#121b2a;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;border-collapse:separate;border-spacing:0;overflow:hidden;border:1px solid #d6e2ee;border-radius:20px;background:#ffffff;box-shadow:0 18px 50px rgba(28,41,59,0.12);">
            <tr>
              <td style="padding:28px 32px;background:#0e1522;background-image:linear-gradient(135deg,#111a2b,#1c293b);color:#f5f8fc;">
                <div style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#8ea7c7;">${escapeHtml(appName)} / Feedback</div>
                <div style="margin-top:10px;font-size:24px;font-weight:600;letter-spacing:-.02em;">New note from ${safeName}</div>
                <div style="margin-top:8px;font-size:14px;color:#c4d2e4;">Rating: <strong style="color:#e9ddf5;">${rating} / 5</strong> &mdash; ${label}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:26px 32px 6px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                  ${detailRow("Name", safeName)}
                  ${detailRow("Email", safeEmail)}
                  ${detailRow("Perspective", safeRole)}
                  ${detailRow("Rating", `${rating} / 5 &mdash; ${label}`)}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px 30px;">
                <div style="font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:#7b8da5;">Message</div>
                <div style="margin-top:10px;padding:18px 20px;border:1px solid #e2ebf4;border-left:3px solid #8ea7c7;border-radius:10px;background:#f6f9fc;font-size:15px;line-height:1.7;color:#18283c;white-space:pre-wrap;">${safeMessage}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px;border-top:1px solid #e5edf5;background:#f9fbfd;font-size:12px;line-height:1.6;color:#7b8da5;">
                Received ${escapeHtml(receivedAt)} &middot; ${email ? "Reply directly to this email." : "No reply address was shared."}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    `New portfolio feedback`,
    ``,
    `Name: ${name}`,
    `Email: ${email || "Not provided"}`,
    `Perspective: ${role || "Not specified"}`,
    `Rating: ${rating} / 5 - ${label}`,
    ``,
    `Message:`,
    message,
    ``,
    `Received: ${receivedAt}`,
  ].join("\n");

  return { html, text };
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again later." },
      { status: 429 },
    );
  }

  let body: FeedbackBody;

  try {
    body = (await request.json()) as FeedbackBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const name = asTrimmedString(body.name);
  const email = asTrimmedString(body.email);
  const role = asTrimmedString(body.role);
  const message = asTrimmedString(body.message);
  const website = asTrimmedString(body.website);
  const rating = Number(body.rating);

  if (website) {
    return NextResponse.json({ ok: true });
  }

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ ok: false, error: "Please add a valid name." }, { status: 400 });
  }

  if (email && (email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return NextResponse.json({ ok: false, error: "Please add a valid email." }, { status: 400 });
  }

  if (role.length > 40) {
    return NextResponse.json({ ok: false, error: "Invalid perspective." }, { status: 400 });
  }

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ ok: false, error: "Please choose a rating." }, { status: 400 });
  }

  if (message.length < 10 || message.length > 700) {
    return NextResponse.json(
      { ok: false, error: "Feedback must be between 10 and 700 characters." },
      { status: 400 },
    );
  }

  const gmailUser = (process.env.GAMAIL || process.env.GMAIL_USER || "").trim();
  const gmailPassword = (process.env.GMAILPASSWORD || "").replace(/\s+/g, "");
  const recipient = (process.env.FEEDBACK_TO || gmailUser).trim();
  const appName = singleLine(process.env.APPNAME || "Portfolio");

  if (!gmailUser || !gmailPassword || !recipient) {
    return NextResponse.json(
      { ok: false, error: "Email delivery is not configured." },
      { status: 503 },
    );
  }

  const receivedAt = `${new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date())} IST`;

  const { html, text } = buildEmail({
    appName,
    name,
    email,
    role,
    rating,
    message,
    receivedAt,
  });

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: gmailUser, pass: gmailPassword },
  });

  try {
    await transporter.sendMail({
      from: `"${appName} Feedback" <${gmailUser}>`,
      to: recipient,
      replyTo: email || undefined,
      subject: singleLine(`Portfolio feedback from ${name} — ${rating}/5 (${ratingLabels[rating]})`),
      text,
      html,
    });
  } catch (error) {
    console.error(
      "Feedback email failed:",
      error instanceof Error ? error.message : "Unknown email error",
    );
    return NextResponse.json(
      { ok: false, error: "Unable to send feedback right now." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
