"use client";

import { useState } from "react";
import { useToast } from "./ToastProvider";

export default function ContactForm() {
  const { notify } = useToast();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, message }),
    });
    if (res.ok) {
      setStatus("sent");
      setEmail("");
      setMessage("");
      notify("Message sent to /api/contact");
    } else {
      setStatus("error");
      notify("Check email and message fields");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-xl border border-[#262626] bg-[#141414] p-5">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@domain.com"
        className="w-full rounded-lg border border-[#262626] bg-[#0a0a0a] px-3 py-2 text-sm text-[#f5f5f5] outline-none focus:border-[var(--accent)]"
      />
      <textarea
        required
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Quick note or inquiry..."
        className="w-full rounded-lg border border-[#262626] bg-[#0a0a0a] px-3 py-2 text-sm text-[#f5f5f5] outline-none focus:border-[var(--accent)]"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-lg bg-[#f5f5f5] px-4 py-2 text-sm font-medium text-[#0a0a0a] transition hover:bg-[var(--accent)] disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : status === "sent" ? "Sent" : "Send"}
      </button>
    </form>
  );
}