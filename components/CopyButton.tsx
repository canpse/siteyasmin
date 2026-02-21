"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

type CopyToClipboardButtonProps = {
  text: string;
  label: string;
  copiedLabel: string;
  className?: string;
};

export default function CopyToClipboardButton({
  text,
  label,
  copiedLabel,
  className,
}: CopyToClipboardButtonProps) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      className={cn(
        "rounded-xl border border-[#cfc6b8] bg-white px-4 py-2 font-semibold text-[#2c3130] transition hover:bg-[#ece6db]",
        className
      )}
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      type="button"
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
