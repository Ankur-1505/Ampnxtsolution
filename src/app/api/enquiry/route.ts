import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import os from "os";
import path from "path";
import nodemailer from "nodemailer";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export interface EnquiryPayload {
  name: string;
  phone: string;
  email?: string;
  area: string;
  service: string;
  brandModel?: string;
  mode?: string;
  message?: string;
  source?: string;
}

export interface StoredEnquiry extends EnquiryPayload {
  referenceId: string;
  createdAt: string;
  emailSent: boolean;
}

const DATA_DIR = path.join(process.cwd(), "data");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");

async function readEnquiries(): Promise<StoredEnquiry[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveEnquiry(record: StoredEnquiry): Promise<boolean> {
  const candidates = [
    { dir: DATA_DIR, file: ENQUIRIES_FILE },
    { dir: os.tmpdir(), file: path.join(os.tmpdir(), "ampnxt-enquiries.json") },
  ];

  for (const target of candidates) {
    try {
      await fs.mkdir(target.dir, { recursive: true });
      let existing: StoredEnquiry[] = [];
      try {
        const raw = await fs.readFile(target.file, "utf-8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) existing = parsed;
      } catch {
        existing = [];
      }
      existing.unshift(record);
      await fs.writeFile(
        target.file,
        JSON.stringify(existing, null, 2),
        "utf-8"
      );
      return true;
    } catch {
      // Try next writable location (e.g., /tmp on serverless platforms like Vercel)
    }
  }
  return false;
}

function generateReferenceId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AMP-${y}${m}${d}-${rand}`;
}

export async function GET() {
  const list = await readEnquiries();
  return NextResponse.json({
    ok: true,
    totalEnquiries: list.length,
    smtpConfigured: Boolean(
      process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
    ),
    latestReferenceId: list[0]?.referenceId ?? null,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EnquiryPayload>;

    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();
    const area = (body.area || "").trim();
    const service = (body.service || "").trim();
    const brandModel = (body.brandModel || "").trim();
    const mode = (body.mode || "Book Live Demo at Ghatkopar East").trim();
    const message = (body.message || "").trim();
    const source = (body.source || "Website").trim();

    const phoneDigits = phone.replace(/\D/g, "");
    if (!name || phoneDigits.length < 10 || !area || !service) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please provide your name, a valid 10-digit phone number, your city/area, and your requirement.",
        },
        { status: 400 }
      );
    }

    const referenceId = generateReferenceId();
    const createdAt = new Date().toISOString();

    const lines = [
      `Hello ${SITE_CONFIG.brandName},`,
      `Enquiry Ref: ${referenceId} (${source})`,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      email ? `• Email: ${email}` : null,
      `• Location: ${area}`,
      `• Requirement: ${service}`,
      brandModel ? `• Brand / Model: ${brandModel}` : null,
      `• Mode: ${mode}`,
      message ? `• Details: ${message}` : null,
    ].filter(Boolean) as string[];

    const summaryText = lines.join("\n");
    const whatsappUrl = buildWhatsAppUrl(summaryText);

    // Optional SMTP email dispatch when configured in .env.local
    let emailSent = false;
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: Number(process.env.SMTP_PORT || 587) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from: `"${SITE_CONFIG.brandName} Website" <${process.env.SMTP_USER}>`,
          to: process.env.ENQUIRY_TO_EMAIL || SITE_CONFIG.email,
          replyTo: email || undefined,
          subject: `[${referenceId}] New ${service} Enquiry — ${name}`,
          text: summaryText,
        });
        emailSent = true;
      } catch {
        emailSent = false;
      }
    }

    const record: StoredEnquiry = {
      referenceId,
      createdAt,
      name,
      phone,
      email: email || undefined,
      area,
      service,
      brandModel: brandModel || undefined,
      mode,
      message: message || undefined,
      source,
      emailSent,
    };

    const saved = await saveEnquiry(record);

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        saved,
        emailSent,
        whatsappUrl,
        summaryText,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
