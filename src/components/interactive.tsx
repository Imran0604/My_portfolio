"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Icon } from "./icon";

/** Résumé download menu. A native <details> so it works before JS loads. */
export function ResumeMenu({ compact = false, align = "left" }: { compact?: boolean; align?: "left" | "right" }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const outside = (e: MouseEvent) => !el.contains(e.target as Node) && el.removeAttribute("open");
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && el.open) {
        el.removeAttribute("open");
        el.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("click", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <details ref={ref} className="group relative">
      <summary className={`btn ${compact ? "btn-primary" : ""} list-none [&::-webkit-details-marker]:hidden`}>
        <Icon name="download" />
        <span className={compact ? "max-md:hidden" : ""}>{compact ? "Résumé" : "Download résumé"}</span>
        <Icon name="chevron-down" className="size-4 transition-transform group-open:rotate-180" />
      </summary>
      <div
        className={`absolute top-[calc(100%+8px)] z-50 min-w-64 rounded-[10px] border border-line-strong bg-raised p-1.5 shadow-2xl shadow-black/50 ${
          align === "right" ? "right-0" : "left-0"
        }`}
      >
        {site.resumes.map((r) => (
          <a key={r.href} href={r.href} download className="flex flex-col gap-0.5 rounded-md px-3 py-2 hover:bg-surface">
            <strong className="text-sm font-medium">{r.label}</strong>
            <span className="text-xs text-muted">{r.note} · PDF</span>
          </a>
        ))}
      </div>
    </details>
  );
}

/** Email with a copy button and a polite status message for screen readers. */
export function CopyEmail() {
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setStatus("Email copied to clipboard.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus(`Copy failed. Email: ${site.email}`);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <a
          href={`mailto:${site.email}`}
          className="border-b border-line-strong font-mono text-[clamp(1rem,0.8rem+1vw,1.375rem)] break-all hover:border-accent"
        >
          {site.email}
        </a>
        <button type="button" onClick={copy} className="btn border-transparent px-2.5 text-muted">
          <Icon name={copied ? "check" : "copy"} />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-2 min-h-6 text-sm text-ok">
        {status}
      </p>
    </div>
  );
}
