"use client";
import { useState } from "react";

type ApiResponse = { ok: boolean; error?: string };

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "Unknown error";
}

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">(
    "idle"
  );
  const [errorText, setErrorText] = useState<string | null>(null);

  function update(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorText(null);

    if (!form.name || !form.email || !form.message) {
      setErrorText("Please fill all required fields.");
      setStatus("error");
      return;
    }

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });

      const json: ApiResponse = await res.json();

      if (res.ok && json.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setErrorText(json.error ?? "Failed to send");
        setStatus("error");
      }
    } catch (error: unknown) {
      setErrorText(getErrorMessage(error));
      setStatus("error");
    }
  }

  return (
    <section>
      <h1 className="text-2xl font-bold">Contact Us</h1>

      <form
        onSubmit={submit}
        className="mt-6 bg-white dark:bg-slate-800 p-4 rounded shadow space-y-4"
      >
        <input
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          className="w-full border rounded p-2"
        />

        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          className="w-full border rounded p-2"
        />

        <input
          placeholder="Subject"
          value={form.subject}
          onChange={(e) => update("subject", e.target.value)}
          className="w-full border rounded p-2"
        />

        <textarea
          rows={5}
          placeholder="Message"
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="w-full border rounded p-2"
        />

        <button
          type="submit"
          disabled={status === "submitting"}
          className="bg-brand-500 text-white px-4 py-2 rounded"
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
        </button>

        {status === "error" && (
          <p className="text-red-600 mt-2">{errorText}</p>
        )}

        {status === "sent" && (
          <p className="text-green-700 mt-2">
            Message sent successfully!
          </p>
        )}
      </form>
    </section>
  );
}