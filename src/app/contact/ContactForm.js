"use client";

import { useState } from "react";
import { SITE } from "../_lib/constants";
import styles from "./ContactForm.module.css";

const WHATSAPP_NUMBER = `254${SITE.phone[0].slice(1)}`;
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [fallbackUrl, setFallbackUrl] = useState("");

  function buildMessage(data) {
    return [
      `Name: ${data.get("name") || ""}`,
      `Email: ${data.get("email") || ""}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      "",
      data.get("message") || "",
    ].join("\n");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(data))}`;
    setFallbackUrl(whatsappUrl);
    setStatus("sending");

    // Open a blank tab synchronously so popup blockers do not block the
    // WhatsApp fallback after the asynchronous Formspree request.
    const whatsappWindow = window.open("about:blank", "_blank");

    if (FORMSPREE_ID) {
      try {
        const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);

        if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
        form.reset();
        setStatus("sent");
        return;
      } catch {
        // Keep the WhatsApp fallback available; never report a false success.
      }
    }

    if (whatsappWindow && !whatsappWindow.closed) {
      whatsappWindow.location.href = whatsappUrl;
      setStatus("whatsapp");
    } else {
      setStatus("fallback");
    }
  }

  if (status === "sent") {
    return (
      <div className={styles.success} role="status" aria-live="polite">
        <p className={styles.successTitle}>Message received</p>
        <p className={styles.successDesc}>Your message was submitted successfully. The campaign team can now follow up with you.</p>
        <button type="button" className={styles.secondaryAction} onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  if (status === "whatsapp" || status === "fallback") {
    return (
      <div className={styles.success} role="status" aria-live="polite">
        <p className={styles.successTitle}>{status === "whatsapp" ? "Continue in WhatsApp" : "Choose a delivery option"}</p>
        <p className={styles.successDesc}>
          {status === "whatsapp"
            ? "Your message is prepared in WhatsApp. Press Send there to deliver it to the campaign team."
            : "The browser blocked the WhatsApp window. Use the button below to open your prepared message."}
        </p>
        <a className={styles.whatsappAction} href={fallbackUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp message</a>
        <button type="button" className={styles.secondaryAction} onClick={() => setStatus("idle")}>Return to form</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.row}>
        <label className={styles.label} htmlFor="name">Full Name</label>
        <input className={styles.input} type="text" id="name" name="name" autoComplete="name" maxLength={100} required placeholder="Your name" />
      </div>
      <div className={styles.row}>
        <label className={styles.label} htmlFor="email">Email Address</label>
        <input className={styles.input} type="email" id="email" name="email" autoComplete="email" maxLength={254} required placeholder="your@email.com" />
      </div>
      <div className={styles.row}>
        <label className={styles.label} htmlFor="phone">Phone Number</label>
        <input className={styles.input} type="tel" id="phone" name="phone" autoComplete="tel" maxLength={30} placeholder="07XX XXX XXX" />
      </div>
      <div className={styles.row}>
        <label className={styles.label} htmlFor="message">Message / I want to volunteer</label>
        <textarea className={styles.textarea} id="message" name="message" required maxLength={5000} placeholder="Tell us how you'd like to get involved..." rows={5} />
      </div>
      {status === "sending" && <p className={styles.formStatus} role="status">Preparing your message…</p>}
      <button type="submit" className={styles.submit} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
      <p className={styles.formHint}>If email delivery is unavailable, we will prepare your message in WhatsApp instead.</p>
    </form>
  );
}
