"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ABOUT_DATA } from "@/lib/portfolioData";
import { soundFx } from "@/lib/soundFx";

export interface ContactAppProps {
  className?: string;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CONTACT_SOCIAL_ICONS: Record<string, string> = {
  linkedin: "/assets/icons/apps/linkedin.png",
  twitter: "/assets/icons/apps/twitter.png",
  email: "/assets/icons/apps/gmail.png",
};

function SocialIcon({ id }: { id: string }) {
  if (id === "github") {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
        <circle cx="8" cy="8" r="6.5" fill="#24292E" />
        <path
          d="M5.5 11.8C5.5 11 5.8 10.4 6.2 10.1C4.7 9.9 3.8 9.1 3.8 7.6C3.8 7 4 6.5 4.4 6.1C4.3 5.9 4.3 5.3 4.5 4.8C4.5 4.8 5 4.7 6 5.4C6.5 5.2 7.5 5.2 8 5.2C8.5 5.2 9.5 5.2 10 5.4C11 4.7 11.5 4.8 11.5 4.8C11.7 5.3 11.7 5.9 11.6 6.1C12 6.5 12.2 7 12.2 7.6C12.2 9.1 11.3 9.9 9.8 10.1C10.2 10.4 10.5 11 10.5 11.8V13.4H5.5V11.8Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  const src = CONTACT_SOCIAL_ICONS[id] ?? "/assets/icons/apps/gmail.png";
  return (
    <Image
      src={src}
      alt=""
      width={16}
      height={16}
      unoptimized
      draggable={false}
      className="pixelated h-4 w-4 shrink-0 object-contain"
    />
  );
}

/**
 * Outlook Express-inspired Contact Card & interactive Message Composer
 * powered by ABOUT_DATA.socials.
 */
export function ContactApp({ className = "" }: ContactAppProps) {
  const emailSocial = ABOUT_DATA.socials.find((s) => s.id === "email");
  const emailAddress = emailSocial?.handle ?? "krishnabhardwaj.dev@gmail.com";

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [copied, setCopied] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [sentInfo, setSentInfo] = useState<{
    subject: string;
    name: string;
    timestamp: string;
  } | null>(null);

  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(emailAddress);
      } else {
        const temp = document.createElement("textarea");
        temp.value = emailAddress;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      soundFx.playMouseClick(0);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      soundFx.playErrorChime();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      setErrorText("Please enter your name before sending.");
      setSentInfo(null);
      soundFx.playErrorChime();
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorText("Please enter a valid reply email address.");
      setSentInfo(null);
      soundFx.playErrorChime();
      return;
    }
    if (!trimmedSubject) {
      setErrorText("Please add a subject line for your message.");
      setSentInfo(null);
      soundFx.playErrorChime();
      return;
    }
    if (trimmedMessage.length < 5) {
      setErrorText("Please write a short message (at least 5 characters).");
      setSentInfo(null);
      soundFx.playErrorChime();
      return;
    }

    setErrorText(null);
    setSentInfo({
      subject: trimmedSubject,
      name: trimmedName,
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    });
    soundFx.playWindowOpen();
    setForm(INITIAL_FORM);
  };

  const mailtoHref = `mailto:${emailAddress}?subject=${encodeURIComponent(
    form.subject || "Hello Krishna!"
  )}&body=${encodeURIComponent(
    form.message
      ? `${form.message}\n\n— ${form.name || "Visitor"} (${form.email || ""})`
      : ""
  )}`;

  return (
    <div
      style={{ fontFamily: "Tahoma, 'Segoe UI', sans-serif" }}
      className={`flex h-full w-full flex-col overflow-hidden bg-[#ECE9D8] text-[#111111] ${className}`.trim()}
    >
      {/* Outlook Express Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#ACA899] bg-[#ECE9D8] px-2.5 py-1.5 text-[11px]">
        <div className="flex items-center gap-1.5">
          <Image
            src="/assets/icons/apps/outlook.png"
            alt=""
            width={18}
            height={18}
            unoptimized
            draggable={false}
            className="pixelated h-[18px] w-[18px] shrink-0 object-contain"
          />
          <button
            type="submit"
            form="xp-contact-form"
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#1E4EA8] bg-[#245EDC] px-2.5 py-0.5 text-[10.5px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] hover:bg-[#1D51C4] cursor-pointer"
          >
            <Image
              src="/assets/icons/apps/telegram.png"
              alt=""
              width={14}
              height={14}
              unoptimized
              draggable={false}
              className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
            />
            <span>Send</span>
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-t-white border-l-white border-r-[#7A776D] border-b-[#7A776D] bg-[#E3DFD0] px-2.5 py-0.5 text-[10.5px] font-semibold hover:bg-[#EEECE2] cursor-pointer"
          >
            <span>{copied ? "✓ Email Copied!" : "Copy Email"}</span>
          </button>
        </div>

        <a
          href={mailtoHref}
          className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-[#1848A0] underline hover:text-[#0A246A]"
        >
          <Image
            src="/assets/ui/pack2/stamp_postage_gold.png"
            alt=""
            width={16}
            height={16}
            unoptimized
            draggable={false}
            className="pixelated h-4 w-4 shrink-0 object-contain"
          />
          <span>Open Mail Client ↗</span>
        </a>
      </div>

      {/* Main Split Content */}
      <div className="min-h-0 flex-1 overflow-y-auto p-2.5">
        <div className="flex flex-wrap gap-2.5">
          {/* Left / Top Contact Card */}
          <aside className="flex min-w-[172px] flex-1 flex-col gap-2 rounded-[3px] border border-[#ACA899] bg-[#F7F6F0] p-2.5">
            <div className="flex items-center justify-between gap-2 border-b border-[#DCD8CB] pb-1.5">
              <div className="flex min-w-0 items-center gap-1.5">
                <Image
                  src="/assets/icons/apps/outlook.png"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  draggable={false}
                  className="pixelated h-[18px] w-[18px] shrink-0 object-contain"
                />
                <div className="min-w-0">
                  <div className="truncate font-pixel-mid text-[16px] leading-none font-bold text-[#0A246A]">
                    Outlook Express · Directory
                  </div>
                  <div className="mt-0.5 truncate text-[10px] text-[#555248]">
                    {ABOUT_DATA.name} ({ABOUT_DATA.handle})
                  </div>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <Image
                  src="/assets/ui/pack2/letter_open.png"
                  alt=""
                  width={18}
                  height={30}
                  unoptimized
                  draggable={false}
                  className="pixelated h-7 w-[17px] shrink-0 object-contain"
                />
                <Image
                  src="/assets/ui/pack2/stamp_postage_gold.png"
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                  draggable={false}
                  className="pixelated h-4 w-4 shrink-0 object-contain"
                />
              </div>
            </div>

            {/* Direct Email Box */}
            <div className="rounded-[2px] border border-[#BBD4F7] bg-[#EAF2FF] p-2">
              <div className="text-[9.5px] font-bold uppercase tracking-[0.04em] text-[#355A97]">
                Direct Inbox
              </div>
              <div className="mt-0.5 break-all font-mono text-[10.5px] font-semibold text-[#0E2B61]">
                {emailAddress}
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-1.5 w-full rounded-[2px] border border-[#7F9DB9] bg-white px-2 py-0.5 text-[10px] font-bold text-[#14306B] hover:bg-[#F5F9FF] cursor-pointer"
              >
                {copied ? "✓ Copied to Clipboard" : "Copy Address"}
              </button>
            </div>

            {/* Social Links */}
            <div className="space-y-1">
              <div className="text-[9.5px] font-bold uppercase tracking-[0.04em] text-[#585449]">
                Social Endpoints
              </div>
              {ABOUT_DATA.socials.map((social) => {
                const isExternal = social.href.startsWith("http");
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="flex items-center justify-between gap-2 rounded-[2px] border border-[#D4D0C4] bg-white px-2 py-1.5 text-[10.5px] hover:border-[#245EDC] hover:bg-[#EEF4FE]"
                  >
                    <div className="flex min-w-0 items-center gap-1.5">
                      <SocialIcon id={social.id} />
                      <div className="min-w-0">
                        <div className="font-bold leading-tight text-[#14306B]">
                          {social.label}
                        </div>
                        <div className="truncate font-mono text-[9.5px] text-[#555248]">
                          {social.handle}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 text-[10px] font-bold text-[#245EDC]">
                      ↗
                    </span>
                  </a>
                );
              })}
            </div>
          </aside>

          {/* Right / Main Message Composer */}
          <form
            id="xp-contact-form"
            onSubmit={handleSubmit}
            noValidate
            className="flex min-w-[235px] flex-[1.65] flex-col gap-2 rounded-[3px] border border-[#ACA899] bg-white p-2.5"
          >
            {/* Header Fields */}
            <div className="space-y-1.5 border-b border-[#E3DFD3] pb-2 text-[11px]">
              <div className="flex items-center gap-2">
                <span className="w-[54px] shrink-0 font-semibold text-[#555248]">
                  To:
                </span>
                <div className="min-w-0 flex-1 truncate rounded-[2px] border border-[#D4D0C4] bg-[#F5F3EC] px-2 py-0.5 font-mono text-[10.5px] text-[#14306B]">
                  {ABOUT_DATA.name} &lt;{emailAddress}&gt;
                </div>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="xp-contact-name"
                  className="w-[54px] shrink-0 font-semibold text-[#555248]"
                >
                  From:
                </label>
                <input
                  id="xp-contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Your name"
                  className="min-w-0 flex-1 rounded-[2px] border border-[#7F9DB9] bg-white px-2 py-0.5 text-[11px] outline-none focus:border-[#245EDC]"
                />
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="xp-contact-email"
                  className="w-[54px] shrink-0 font-semibold text-[#555248]"
                >
                  Reply-To:
                </label>
                <input
                  id="xp-contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@domain.com"
                  className="min-w-0 flex-1 rounded-[2px] border border-[#7F9DB9] bg-white px-2 py-0.5 text-[11px] outline-none focus:border-[#245EDC]"
                />
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="xp-contact-subject"
                  className="w-[54px] shrink-0 font-semibold text-[#555248]"
                >
                  Subject:
                </label>
                <input
                  id="xp-contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Project collaboration, role, or hello"
                  className="min-w-0 flex-1 rounded-[2px] border border-[#7F9DB9] bg-white px-2 py-0.5 text-[11px] outline-none focus:border-[#245EDC]"
                />
              </div>
            </div>

            {/* Validation / Sent Feedback Banners */}
            {errorText && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-[2px] border border-[#D44432] bg-[#FFF0EE] px-2 py-1 text-[10.5px] font-medium text-[#991E0F]"
              >
                <span className="font-bold">!</span>
                <span>{errorText}</span>
              </div>
            )}

            {sentInfo && (
              <div
                role="status"
                className="flex flex-wrap items-center justify-between gap-2 rounded-[2px] border border-[#2D8A3E] bg-[#E8F9EC] px-2.5 py-1.5 text-[10.5px] text-[#175B24]"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <div className="flex shrink-0 items-center gap-1">
                    <Image
                      src="/assets/ui/pack2/letter_closed.png"
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                      draggable={false}
                      className="pixelated h-6 w-6 shrink-0 object-contain"
                    />
                    <Image
                      src="/assets/ui/pack2/seal_medal_blue.png"
                      alt=""
                      width={16}
                      height={32}
                      unoptimized
                      draggable={false}
                      className="pixelated h-7 w-3.5 shrink-0 object-contain"
                    />
                  </div>
                  <span className="min-w-0">
                    <strong>Sent (Simulated):</strong> &ldquo;{sentInfo.subject}&rdquo; from{" "}
                    {sentInfo.name} at {sentInfo.timestamp}.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSentInfo(null)}
                  className="shrink-0 font-bold underline cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Message Body */}
            <textarea
              id="xp-contact-message"
              aria-label="Message body"
              value={form.message}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, message: e.target.value }))
              }
              placeholder="Write a note to Krishna..."
              rows={4}
              className="min-h-[82px] w-full flex-1 resize-y rounded-[2px] border border-[#7F9DB9] bg-white p-2 text-[11px] leading-[1.45] outline-none focus:border-[#245EDC]"
            />

            <div className="flex items-center justify-between gap-2 pt-0.5">
              <span className="text-[10px] text-[#5B574D]">
                Simulated XP mail composer · Copy email or Open Mail Client for live send
              </span>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border border-[#184EA8] bg-[#245EDC] px-3 py-1 text-[11px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] hover:bg-[#1E50C4] cursor-pointer"
              >
                <Image
                  src="/assets/icons/apps/telegram.png"
                  alt=""
                  width={14}
                  height={14}
                  unoptimized
                  draggable={false}
                  className="pixelated h-3.5 w-3.5 shrink-0 object-contain"
                />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactApp;
