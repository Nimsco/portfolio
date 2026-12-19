"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Copy unavailable. Select the email address above.");
    }
  }
  return <div className="copy-email">
    <button type="button" onClick={copy}>{status === "Email copied" ? <Check size={15} /> : <Copy size={15} />} Copy email</button>
    <span role="status">{status}</span>
  </div>;
}
