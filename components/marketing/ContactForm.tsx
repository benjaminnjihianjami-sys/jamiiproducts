"use client";

import { useState } from "react";

const INQUIRY_TYPES = [
  "General inquiry",
  "Training programs",
  "Bulk orders and packaging",
  "Courses and learning",
  "Partnerships and CSR",
];

type FormState = {
  name: string;
  phone: string;
  email: string;
  inquiryType: string;
  message: string;
};

const INITIAL_STATE: FormState = {
  name: "",
  phone: "",
  email: "",
  inquiryType: INQUIRY_TYPES[0],
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(INITIAL_STATE);

  function updateField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const body = [
      "Hello Jamii Products,",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone || "Not provided"}`,
      `Email: ${form.email || "Not provided"}`,
      `Inquiry type: ${form.inquiryType}`,
      "",
      "Message:",
      form.message,
    ].join("\n");

    const params = new URLSearchParams({
      subject: `${form.inquiryType} - ${form.name}`,
      body,
    });

    window.location.href = `mailto:info@jamiiproducts.co.ke?${params.toString()}`;
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Send Us A Message
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">Tell us what you need.</h2>
        </div>
        <div className="rounded-full border bg-secondary px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Email draft on submit
        </div>
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
        Fill in the details below and we will prepare a message to
        <span className="font-medium text-foreground"> info@jamiiproducts.co.ke</span> in
        your default mail app. This keeps the page useful immediately while preserving
        your details before a full backend form is wired in.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          <span>Your name</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Enter your full name"
            className="h-12 rounded-xl border bg-[--jamii-cream,oklch(0.96_0.025_85)] px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            required
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-foreground">
          <span>Phone number</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="Enter your mobile number"
            className="h-12 rounded-xl border bg-[--jamii-cream,oklch(0.96_0.025_85)] px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-foreground">
          <span>Email address</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="Enter your email"
            className="h-12 rounded-xl border bg-[--jamii-cream,oklch(0.96_0.025_85)] px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-foreground">
          <span>Inquiry type</span>
          <select
            name="inquiryType"
            value={form.inquiryType}
            onChange={(event) => updateField("inquiryType", event.target.value)}
            className="h-12 rounded-xl border bg-[--jamii-cream,oklch(0.96_0.025_85)] px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          >
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 grid gap-2 text-sm font-medium text-foreground">
        <span>Your message</span>
        <textarea
          name="message"
          autoComplete="off"
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="Tell us about your question, program interest, packaging needs, or partnership idea."
          className="min-h-40 rounded-[1.5rem] border bg-[--jamii-cream,oklch(0.96_0.025_85)] px-4 py-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          required
        />
      </label>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs leading-6 text-muted-foreground">
          Prefer direct contact instead? Use the phone and email cards on this page.
        </p>
        <button
          type="submit"
          className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition hover:opacity-90 sm:w-auto"
        >
          Prepare message
        </button>
      </div>
    </form>
  );
}
