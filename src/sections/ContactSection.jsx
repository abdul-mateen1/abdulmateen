import { useState } from "react";

const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/abdulmateen33e@gmail.com";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({
    submitting: false,
    error: "",
    submitted: false,
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.error || status.submitted) {
      setStatus((prev) => ({ ...prev, error: "", submitted: false }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        submitting: false,
        error: "Please fill out your name, email, and message.",
        submitted: false,
      });
      return;
    }

    setStatus({ submitting: true, error: "", submitted: false });

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          _captcha: "false",
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || (data && data.success === "false")) {
        throw new Error(data?.message || "Form submission failed.");
      }

      setFormData({ name: "", email: "", message: "" });
      setStatus({ submitting: false, error: "", submitted: true });
    } catch (err) {
      setStatus({
        submitting: false,
        error:
          err instanceof Error && err.message
            ? err.message
            : "Could not reach the form service. Check your connection or try another endpoint.",
        submitted: false,
      });
    }
  }

  return (
    <section className="contact-section section-container" id="contact">
      <div className="section-heading">
        <span className="section-number">06</span>

        <div>
          <p className="section-eyebrow">Let&apos;s work together</p>
          <h2>Contact Me</h2>
          <p className="section-placeholder-text">
            Have a project or opportunity in mind? Get in touch.
          </p>
        </div>
      </div>

      <div className="contact-container">
        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <div className="contact-row">
            <div className="contact-field">
              <label htmlFor="name" className="contact-label">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className="contact-input"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="email" className="contact-label">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="contact-input"
              />
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="message" className="contact-label">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              className="contact-textarea"
            />
          </div>

          {status.error && (
            <p role="alert" className="text-sm text-red-600">
              {status.error}
            </p>
          )}

          {status.submitted && (
            <p role="status" className="text-sm text-gray-700">
              Message sent. If this is your first submission, check your inbox to activate FormSubmit.
            </p>
          )}

          <div className="contact-actions">
            <button
              type="submit"
              disabled={status.submitting}
              className="contact-submit"
            >
              {status.submitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}