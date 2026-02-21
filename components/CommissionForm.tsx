"use client";

import { useMemo, useState } from "react";

import CopyToClipboardButton from "@/components/CopyButton";

import { getDictionary, type Locale } from "@/lib/i18n";

type CommissionFormProps = {
  locale: Locale;
  email: string;
  subjectPrefix: string;
  footerNote: string;
  defaultPreferredContact: string;
};

function fallback(locale: Locale): string {
  return locale === "pt" ? "Nao informado" : "Not provided";
}

export default function CommissionForm({
  locale,
  email,
  subjectPrefix,
  footerNote,
  defaultPreferredContact,
}: CommissionFormProps) {
  const copy = getDictionary(locale);

  const [name, setName] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [preferredContact, setPreferredContact] = useState(defaultPreferredContact);
  const [description, setDescription] = useState("");
  const [references, setReferences] = useState("");

  const message = useMemo(() => {
    const safeName = name.trim() || fallback(locale);
    const safeEmail = emailValue.trim() || fallback(locale);
    const safePreferredContact = preferredContact.trim() || fallback(locale);
    const safeDescription = description.trim() || fallback(locale);
    const safeReferences = references.trim() || fallback(locale);

    const lines = [
      `${copy.form.name}: ${safeName}`,
      `${copy.form.email}: ${safeEmail}`,
      `${copy.form.preferredContact}: ${safePreferredContact}`,
      `${copy.form.description}: ${safeDescription}`,
      `${copy.form.references}: ${safeReferences}`,
      "",
      footerNote,
    ];

    return lines.join("\n");
  }, [
    copy.form.description,
    copy.form.email,
    copy.form.name,
    copy.form.preferredContact,
    copy.form.references,
    description,
    emailValue,
    footerNote,
    locale,
    name,
    preferredContact,
    references,
  ]);

  const hasConfiguredEmail = Boolean(email) && !email.startsWith("TODO_");

  const mailtoHref = useMemo(() => {
    const safeName = name.trim() || fallback(locale);
    const subject = encodeURIComponent(`${subjectPrefix} - ${safeName}`);
    const body = encodeURIComponent(message);

    return `mailto:${email}?subject=${subject}&body=${body}`;
  }, [email, locale, message, name, subjectPrefix]);

  return (
    <form className="space-y-4 rounded-2xl border border-[#d8cebf] bg-white p-5">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1 text-sm">
          <span className="font-medium text-[#2b302d]">{copy.form.name}</span>
          <input
            className="w-full rounded-xl border border-[#cfc6b8] bg-[#fcfbf8] px-3 py-2 text-[#1f2322]"
            onChange={(event) => setName(event.target.value)}
            type="text"
            value={name}
          />
        </label>

        <label className="space-y-1 text-sm">
          <span className="font-medium text-[#2b302d]">{copy.form.email}</span>
          <input
            className="w-full rounded-xl border border-[#cfc6b8] bg-[#fcfbf8] px-3 py-2 text-[#1f2322]"
            onChange={(event) => setEmailValue(event.target.value)}
            type="email"
            value={emailValue}
          />
        </label>
      </div>

      <label className="space-y-1 text-sm">
        <span className="font-medium text-[#2b302d]">{copy.form.preferredContact}</span>
        <input
          className="w-full rounded-xl border border-[#cfc6b8] bg-[#fcfbf8] px-3 py-2 text-[#1f2322]"
          onChange={(event) => setPreferredContact(event.target.value)}
          type="text"
          value={preferredContact}
        />
      </label>

      <label className="space-y-1 text-sm">
        <span className="font-medium text-[#2b302d]">{copy.form.description}</span>
        <textarea
          className="min-h-28 w-full rounded-xl border border-[#cfc6b8] bg-[#fcfbf8] px-3 py-2 text-[#1f2322]"
          onChange={(event) => setDescription(event.target.value)}
          value={description}
        />
      </label>

      <label className="space-y-1 text-sm">
        <span className="font-medium text-[#2b302d]">{copy.form.references}</span>
        <input
          className="w-full rounded-xl border border-[#cfc6b8] bg-[#fcfbf8] px-3 py-2 text-[#1f2322]"
          onChange={(event) => setReferences(event.target.value)}
          type="url"
          value={references}
        />
      </label>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          className="rounded-xl bg-[#1f6a63] px-4 py-2 font-semibold text-white transition hover:bg-[#18554f] disabled:cursor-not-allowed disabled:bg-[#a3a39f]"
          disabled={!hasConfiguredEmail}
          onClick={() => {
            if (hasConfiguredEmail) {
              window.location.href = mailtoHref;
            }
          }}
          type="button"
        >
          {hasConfiguredEmail ? copy.form.openMailDraft : copy.form.emailUnavailable}
        </button>

        <CopyToClipboardButton
          copiedLabel={copy.common.copied}
          label={copy.form.copyMessage}
          text={message}
        />
      </div>

      {!hasConfiguredEmail && (
        <p className="text-sm text-[#7a4a1f]">{copy.form.missingEmailHint}</p>
      )}
    </form>
  );
}
