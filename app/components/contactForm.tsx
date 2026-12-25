"use client";

import React, { useState } from "react";
import Button from "./button";
import { FaEnvelope, FaExternalLinkAlt, FaCopy, FaCheck } from "react-icons/fa";
import { siteConfig } from "@/data/profile";

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [dispatched, setDispatched] = useState(false);

  const recipientEmail = siteConfig.email;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getEmailContent = () => {
    const formattedSubject =
      formData.subject.trim() || `Inquiry from ${formData.name.trim() || "Website Visitor"}`;
    const formattedBody = `From: ${formData.name.trim()}\n\n${formData.message.trim()}`;
    return { formattedSubject, formattedBody };
  };

  const getMailtoUrl = () => {
    const { formattedSubject, formattedBody } = getEmailContent();
    return `mailto:${recipientEmail}?subject=${encodeURIComponent(
      formattedSubject
    )}&body=${encodeURIComponent(formattedBody)}`;
  };

  const getGmailUrl = () => {
    const { formattedSubject, formattedBody } = getEmailContent();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${recipientEmail}&su=${encodeURIComponent(
      formattedSubject
    )}&body=${encodeURIComponent(formattedBody)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;

    const mailtoUrl = getMailtoUrl();
    window.location.href = mailtoUrl;
    setDispatched(true);
  };

  const handleCopyBody = () => {
    const { formattedSubject, formattedBody } = getEmailContent();
    const fullText = `Subject: ${formattedSubject}\nTo: ${recipientEmail}\n\n${formattedBody}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full h-full rounded-3xl surface-paper p-6 sm:p-8 md:p-10 flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight font-outfit text-primary">
          Draft &amp; Send Message
        </h2>
        <p className="text-sm text-primary/75 mt-1 font-normal">
          Fill in the form below to open your default email app (Gmail,
          Thunderbird, Outlook, Apple Mail) with the subject and message
          pre-filled. Nothing is sent through a third-party form service.
        </p>
      </div>

      <form className="flex-1 flex flex-col gap-4" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-bold uppercase tracking-wider text-primary/75 mb-1.5 font-outfit"
          >
            Name / Organization <span className="text-red-700">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Your name or company"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl surface-input text-primary placeholder:text-primary/45 focus:outline-none text-base sm:text-sm transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="subject"
            className="block text-xs font-bold uppercase tracking-wider text-primary/75 mb-1.5 font-outfit"
          >
            Subject / Topic
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            placeholder="Role opportunity / Backend project / AppSec review"
            value={formData.subject}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl surface-input text-primary placeholder:text-primary/45 focus:outline-none text-base sm:text-sm transition-all"
          />
        </div>

        <div className="flex-1 flex flex-col">
          <label
            htmlFor="message"
            className="block text-xs font-bold uppercase tracking-wider text-primary/75 mb-1.5 font-outfit"
          >
            Message <span className="text-red-700">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Share the scope, timeline, role, or technical context..."
            value={formData.message}
            onChange={handleChange}
            className="w-full flex-1 min-h-[120px] px-4 py-2.5 rounded-xl surface-input text-primary placeholder:text-primary/45 focus:outline-none text-base sm:text-sm transition-all resize-y"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full mt-2 py-3 text-base flex items-center justify-center gap-2"
        >
          <FaEnvelope className="w-4 h-4" aria-hidden="true" />
          <span>Open &amp; Send in Email App</span>
        </Button>
      </form>

      {/* Alternative dispatch links & copied status */}
      {dispatched && (
        <div
          className="mt-5 p-4 rounded-2xl surface-well space-y-3"
          role="status"
          aria-live="polite"
        >
          <p className="text-xs sm:text-sm font-semibold text-primary">
            Your default email app is opening with the subject and message
            pre-filled.
          </p>
          <p className="text-xs opacity-75">
            If no local email app is configured or nothing opens, use Gmail in
            the browser or copy the full message:
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href={getGmailUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-primary text-secondary hover:opacity-90 transition-opacity"
            >
              <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
              <span>Open in Web Gmail</span>
            </a>
            <button
              type="button"
              onClick={handleCopyBody}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-primary/25 bg-secondary text-primary hover:bg-primary/5 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <FaCheck className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <FaCopy className="w-3 h-3" aria-hidden="true" />
                  <span>Copy Full Message</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactForm;
