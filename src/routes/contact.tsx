import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Github, Linkedin, Send, CheckCircle2 } from "lucide-react";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { StarsBackground } from "@/components/ui/stars-background";
import { Button } from "@/components/ui/stateful-button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Abdul Mateen" },
      { name: "description", content: "Get in touch with Abdul Mateen for opportunities, collaborations, or a friendly hello." },
      { property: "og:title", content: "Contact — Abdul Mateen" },
      { property: "og:description", content: "Get in touch with Abdul Mateen for opportunities, collaborations, or a friendly hello." },
    ],
  }),
  component: Contact,
});

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Name is required.";
    else if (form.name.length > 100) e.name = "Keep name under 100 characters.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.subject.trim()) e.subject = "Subject is required.";
    else if (form.subject.length > 150) e.subject = "Keep subject under 150 characters.";
    if (!form.message.trim()) e.message = "Message is required.";
    else if (form.message.length > 2000) e.message = "Keep message under 2000 characters.";
    return e;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    try {
      const response = await fetch("https://formsubmit.co/abdulmateen33e@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          _template: "table",
          _captcha: "false",
        }),
      });

      if (response.ok) {
        setSent(true);
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        console.error("Form submission failed:", response.status);
        // optionally set an error state here to show the user something went wrong
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const update = (k: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: ev.target.value });

  return (
    <main className="relative">
      <ShootingStars></ShootingStars>
      <StarsBackground></StarsBackground>
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 md:py-24">
        <header className="animate-fade-up max-w-2xl">
          <h1 className="text-4xl font-semibold text-foreground md:text-5xl">Let's talk</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Have a project, role, or idea to share? I'd love to hear from you.
          </p>
        </header>

        <div className="mt-12 grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <form
            onSubmit={submit}
            noValidate
            className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] md:p-8"
          >
            {sent && (
              <div className="flex items-start gap-2 rounded-lg bg-primary/10 p-3 text-sm text-primary">
                <CheckCircle2 size={16} className="mt-0.5" />
                Thanks — your message is ready to send. Wire up an email service to actually deliver it
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" value={form.name} onChange={update("name")} error={errors.name} />
              <Field label="Email" type="email" value={form.email} onChange={update("email")} error={errors.email} />
            </div>
            <Field label="Subject" value={form.subject} onChange={update("subject")} error={errors.subject} />
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Message</label>
              <textarea
                value={form.message}
                onChange={update("message")}
                rows={6}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>
            <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90">
                <Send size={16} /> Send message
              </button>
          </form>

          <aside className="space-y-3">
            <InfoRow icon={<Mail size={16} />} label="Email" value="abdulmateen33e@gmail.com" href="mailto:abdulmateen33e@gmail.com" />
            <InfoRow icon={<Phone size={16} />} label="Phone" value="+92 341 9131959" />
            <InfoRow icon={<MapPin size={16} />} label="Location" value="Karachi, Pakistan" />
            <InfoRow icon={<Linkedin size={16} />} label="LinkedIn" value="[linkedin.com/in/abdul-mateen]" href="https://www.linkedin.com/in/abdul-mateen-90352a318?utm_source=share_via&utm_content=profile&utm_medium=member_android" />
            <InfoRow icon={<Github size={16} />} label="GitHub" value="[github.com/Mateen-Shaikh]" href="https://www.github.com/Mateen-Shaikh" />
          </aside>
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-muted-foreground">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-primary">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </span>
      <div>
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="text-sm text-foreground">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block">
      {inner}
    </a>
  ) : (
    inner
  );
}
