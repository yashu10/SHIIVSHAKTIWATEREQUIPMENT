"use client";

import { useEffect, useState } from "react";
import styles from "./export.module.css";

const EMPTY = {
  name: "",
  company: "",
  country: "",
  email: "",
  phone: "",
  machine: "",
  capacity: "",
  message: "",
  website: "", // honeypot: people never see or fill this
};

export default function ExportEnquiryForm({ machines }: { machines: string[] }) {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  // "Get quote" links on the machine cards pre-select that machine in the form
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLElement>("[data-machine]");
      if (link?.dataset.machine) setForm((f) => ({ ...f, machine: link.dataset.machine! }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");
    const message = [
      `Country: ${form.country}`,
      `Company: ${form.company || "-"}`,
      `Machine: ${form.machine || "-"}`,
      `Capacity / bottle size: ${form.capacity || "-"}`,
      "",
      form.message,
    ].join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          subject: `Export enquiry - ${form.country}`,
          message,
          website: form.website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setFeedback("Thank you. Your export enquiry has been sent. We will contact you soon.");
      setForm(EMPTY);
    } catch (err) {
      setStatus("error");
      setFeedback(
        (err instanceof Error && err.message ? err.message : "Could not send your enquiry.") +
          " You can also WhatsApp us on +91 97126 66160."
      );
    }
  };

  return (
    <form
      className={styles.form}
      onSubmit={submit}
      // WebMCP declarative tool: an agent may fill this in, the visitor still presses submit
      {...{
        toolname: "export_enquiry",
        tooldescription: "Fill in an export quotation enquiry for bottling machinery. The visitor reviews and submits it.",
      }}
    >
      <div className={styles.formGrid}>
        <label>
          Your name *
          <input name="name" value={form.name} onChange={change} autoComplete="name" maxLength={100} required />
        </label>
        <label>
          Company
          <input name="company" value={form.company} onChange={change} autoComplete="organization" maxLength={150} />
        </label>
        <label>
          Country *
          <input name="country" value={form.country} onChange={change} autoComplete="country-name" maxLength={80} required />
        </label>
        <label>
          Email *
          <input type="email" name="email" value={form.email} onChange={change} autoComplete="email" maxLength={150} required />
        </label>
        <label>
          Phone / WhatsApp (with country code) *
          <input type="tel" name="phone" value={form.phone} onChange={change} autoComplete="tel" placeholder="+" maxLength={30} required />
        </label>
        <label>
          Machine required
          <select name="machine" value={form.machine} onChange={change}>
            <option value="">Select a machine</option>
            <option value="Complete turnkey line">Complete turnkey line</option>
            {machines.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.full}>
          Capacity and bottle size (for example: 2000 BPH, 1 litre PET)
          <input name="capacity" value={form.capacity} onChange={change} maxLength={150} />
        </label>
        <label className={styles.full}>
          Your requirement *
          <textarea name="message" rows={4} value={form.message} onChange={change} maxLength={3500} required />
        </label>
      </div>

      <input
        className={styles.honeypot}
        name="website"
        value={form.website}
        onChange={change}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      {feedback && (
        <p role={status === "error" ? "alert" : "status"} className={status === "success" ? styles.ok : styles.err}>
          {feedback}
        </p>
      )}

      <button type="submit" className={styles.submit} disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send Export Enquiry"}
      </button>
    </form>
  );
}
