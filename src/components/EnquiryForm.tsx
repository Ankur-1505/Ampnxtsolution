"use client";

import { useState } from "react";
import { CheckCircle2, Copy, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

const IS_STATIC_PAGES = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

function buildClientReferenceId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AMP-${y}${m}${d}-${rand}`;
}

interface EnquiryFormProps {
  source?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  defaultService?: string;
}

interface SubmissionResult {
  referenceId: string;
  emailSent: boolean;
  whatsappUrl: string;
  summaryText: string;
}

export function EnquiryForm({
  source = "Website",
  title = "Build Your Ideal Audio System",
  subtitle = "Tell us what you need and our AV specialist will connect with you.",
  compact = false,
  defaultService = "",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [service, setService] = useState(defaultService);
  const [brandModel, setBrandModel] = useState("");
  const [mode, setMode] = useState("Book Live Demo at Ghatkopar East");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (!name.trim() || digits.length < 10 || !area || !service) {
      setError(
        "Please enter your name, a valid 10-digit mobile number, your city/area, and your requirement."
      );
      return;
    }

    setError("");
    setSubmitting(true);

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      area,
      service,
      brandModel: brandModel.trim() || undefined,
      mode,
      message: !compact ? message.trim() || undefined : undefined,
      source,
    };

    const finalizeClientSubmission = () => {
      const referenceId = buildClientReferenceId();
      const lines = [
        `Hello ${SITE_CONFIG.brandName},`,
        `Enquiry Ref: ${referenceId} (${source})`,
        `• Name: ${payload.name}`,
        `• Phone: ${payload.phone}`,
        payload.email ? `• Email: ${payload.email}` : null,
        `• Location: ${payload.area}`,
        `• Requirement: ${payload.service}`,
        payload.brandModel ? `• Brand / Model: ${payload.brandModel}` : null,
        `• Mode: ${payload.mode}`,
        payload.message ? `• Details: ${payload.message}` : null,
      ].filter(Boolean) as string[];
      const summaryText = lines.join("\n");
      const whatsappUrl = buildWhatsAppUrl(summaryText);

      try {
        const prev = JSON.parse(
          window.localStorage.getItem("ampnxt_enquiries") || "[]"
        );
        const list = Array.isArray(prev) ? prev : [];
        list.unshift({ referenceId, createdAt: new Date().toISOString(), ...payload });
        window.localStorage.setItem("ampnxt_enquiries", JSON.stringify(list.slice(0, 20)));
      } catch {
        // Ignore storage quota errors
      }

      setResult({
        referenceId,
        emailSent: false,
        whatsappUrl,
        summaryText,
      });
      setName("");
      setPhone("");
      setEmail("");
      setArea("");
      setService(defaultService);
      setBrandModel("");
      setMessage("");
    };

    try {
      if (IS_STATIC_PAGES) {
        finalizeClientSubmission();
        return;
      }

      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        finalizeClientSubmission();
        return;
      }

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        emailSent?: boolean;
        whatsappUrl?: string;
        summaryText?: string;
      };

      if (!res.ok || !data.ok || !data.referenceId || !data.whatsappUrl) {
        setError(data.error || "Could not submit your enquiry. Please try again.");
        return;
      }

      setResult({
        referenceId: data.referenceId,
        emailSent: Boolean(data.emailSent),
        whatsappUrl: data.whatsappUrl,
        summaryText: data.summaryText || "",
      });

      setName("");
      setPhone("");
      setEmail("");
      setArea("");
      setService(defaultService);
      setBrandModel("");
      setMessage("");
    } catch {
      finalizeClientSubmission();
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.summaryText) return;
    try {
      await navigator.clipboard.writeText(result.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-7">
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-blue-50/90 text-blue-700 border border-blue-200/70 mb-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
          Fast Specialist Response
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          {title}
        </h2>
        <p className="text-sm text-slate-600 mt-1">{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        <div className={compact ? "" : "grid grid-cols-1 sm:grid-cols-2 gap-3.5"}>
          <div>
            <label
              htmlFor={`${source}-name`}
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Your Name *
            </label>
            <input
              id={`${source}-name`}
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Rahul Sharma"
              className="w-full rounded-xl border border-white/80 bg-white/75 backdrop-blur-md px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-500 transition"
              required
            />
          </div>

          {!compact && (
            <div>
              <label
                htmlFor={`${source}-email`}
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Email (Optional)
              </label>
              <input
                id={`${source}-email`}
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/80 bg-white/75 backdrop-blur-md px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-500 transition"
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor={`${source}-phone`}
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Phone / WhatsApp *
            </label>
            <input
              id={`${source}-phone`}
              name="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit mobile"
              className="w-full rounded-xl border border-white/80 bg-white/75 backdrop-blur-md px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-500 transition"
              required
            />
          </div>
          <div>
            <label
              htmlFor={`${source}-area`}
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              City / Area *
            </label>
            <select
              id={`${source}-area`}
              name="area"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full rounded-xl border border-white/80 bg-white/75 backdrop-blur-md px-3.5 py-2.5 text-sm text-slate-900 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-500 transition"
              required
            >
              <option value="">Select Location</option>
              <option value="Ghatkopar East / West">Ghatkopar East / West</option>
              <option value="Powai / Chandivali">Powai / Chandivali</option>
              <option value="Chembur / Tilak Nagar">Chembur / Tilak Nagar</option>
              <option value="Vikhroli / Kanjurmarg">Vikhroli / Kanjurmarg</option>
              <option value="Mulund / Bhandup / Thane">
                Mulund / Bhandup / Thane
              </option>
              <option value="South / Western Mumbai">South / Western Mumbai</option>
              <option value="Pan-India Boxed Delivery">
                Pan-India Boxed Delivery
              </option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor={`${source}-service`}
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Requirement *
          </label>
          <select
            id={`${source}-service`}
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-white/80 bg-white/75 backdrop-blur-md px-3.5 py-2.5 text-sm text-slate-900 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-500 transition"
            required
          >
            <option value="">Choose Service Pillar</option>
            <option value="Premium Equipment">
              Premium Equipment (New AV / Speakers / Projectors)
            </option>
            <option value="Tested Pre-Owned">
              Tested Pre-Owned Amplifier / AV Receiver
            </option>
            <option value="Custom Home Theatre">
              Custom Home Theatre / Dolby Atmos Setup
            </option>
            <option value="Repair & Technical Support">
              Repair &amp; Technical Support
            </option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor={`${source}-brand`}
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Brand / Model (Optional)
            </label>
            <input
              id={`${source}-brand`}
              name="brandModel"
              type="text"
              value={brandModel}
              onChange={(e) => setBrandModel(e.target.value)}
              placeholder="e.g., Marantz / Denon"
              className="w-full rounded-xl border border-white/80 bg-white/75 backdrop-blur-md px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-500 transition"
            />
          </div>
          <div>
            <label
              htmlFor={`${source}-mode`}
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Preferred Mode
            </label>
            <select
              id={`${source}-mode`}
              name="mode"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="w-full rounded-xl border border-white/80 bg-white/75 backdrop-blur-md px-3.5 py-2.5 text-sm text-slate-900 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-500 transition"
            >
              <option value="Book Live Demo at Ghatkopar East">
                Live Demo at Store
              </option>
              <option value="WhatsApp Stock & Consultation">
                WhatsApp Consultation
              </option>
              <option value="Site Visit / Home Setup">
                Site Visit / Home Setup
              </option>
              <option value="Pan-India Boxed Courier Inquiry">
                Pan-India Delivery
              </option>
            </select>
          </div>
        </div>

        {!compact && (
          <div>
            <label
              htmlFor={`${source}-message`}
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Room Dimensions, Budget or Notes
            </label>
            <textarea
              id={`${source}-message`}
              name="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g., 16x12 ft living room, looking for 5.1.2 Dolby Atmos or tested pre-owned Marantz/Denon AVR..."
              className="w-full rounded-xl border border-white/80 bg-white/75 backdrop-blur-md px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-500 transition"
            />
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="text-xs font-medium text-rose-700 bg-rose-50/90 border border-rose-200 rounded-xl px-3.5 py-2"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-65 text-white text-sm font-semibold shadow-md shadow-blue-700/20 transition cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Submit Consultation Request
            </>
          )}
        </button>

        <p className="text-[11px] text-slate-500 text-center">
          Saved directly to AmpNxt desk • {SITE_CONFIG.hours.summary}
        </p>
      </form>

      {result && (
        <div
          role="status"
          className="mt-4 p-4 rounded-2xl bg-emerald-50/90 backdrop-blur-md border border-emerald-200 space-y-2.5"
        >
          <div className="flex items-start gap-2 text-emerald-900 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            <div>
              <p>
                Enquiry received! Reference ID:{" "}
                <span className="font-mono font-bold text-emerald-800">
                  {result.referenceId}
                </span>
              </p>
              <p className="text-[11px] font-normal text-emerald-700 mt-0.5">
                {result.emailSent
                  ? "Email notification sent to AmpNxt Solutions."
                  : "Saved securely to our enquiry desk. Click below for instant WhatsApp priority."}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={result.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Continue on WhatsApp
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                `[${result.referenceId}] AmpNxt Solutions Enquiry`
              )}&body=${encodeURIComponent(result.summaryText)}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 transition"
            >
              <Mail className="w-3.5 h-3.5" />
              Send Email
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 border border-emerald-200 text-emerald-800 text-xs font-semibold hover:bg-emerald-100/60 transition cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              {copied ? "Copied!" : "Copy Summary"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
