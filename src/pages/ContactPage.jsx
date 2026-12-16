import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Phone } from "lucide-react";
import SEO from "../components/SEO";
import Footer from "../components/Footer";
import { COMPANY, mapsSearchUrl } from "../data/company";

const RATE_LIMIT_KEY = "we_contact_form_submits";
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 3;

const readSubmitTimestamps = () => {
  try {
    const raw = window.sessionStorage.getItem(RATE_LIMIT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    const cutoff = Date.now() - RATE_LIMIT_WINDOW_MS;
    return parsed.filter((ts) => typeof ts === "number" && ts > cutoff);
  } catch {
    return [];
  }
};

const recordSubmit = () => {
  const next = [...readSubmitTimestamps(), Date.now()];
  window.sessionStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(next));
};

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
    website: "", // honeypot — must stay empty
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const enquiryPreview = useMemo(() => {
    return [
      `Name: ${form.name.trim()}`,
      `Company: ${form.company.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      "",
      form.message.trim(),
    ].join("\n");
  }, [form]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    // Honeypot: bots that fill hidden fields are rejected silently.
    if (form.website.trim()) {
      setStatus("sent");
      return;
    }

    if (!form.name.trim() || !form.message.trim()) {
      setError("Please provide your name and a short message.");
      return;
    }

    if (!form.phone.trim() && !form.email.trim()) {
      setError("Please provide a phone number or email so we can reply.");
      return;
    }

    const recent = readSubmitTimestamps();
    if (recent.length >= RATE_LIMIT_MAX) {
      setError(
        "Too many enquiries from this browser in a short time. Please call us, or try again later."
      );
      return;
    }

    try {
      await navigator.clipboard.writeText(enquiryPreview);
    } catch {
      // Clipboard may be blocked; still allow confirmation + call CTA.
    }

    recordSubmit();
    setStatus("sent");
  };

  return (
    <div className="w-full bg-bg">
      <SEO
        title="Contact"
        description="Contact WE Engineering Pte Ltd for ACMV maintenance and installation enquiries in Singapore."
        path="/contact"
        image="https://we-engineering.net/chilledwater.png"
      />

      <section className="we-section bg-bg-alt">
        <div className="we-container">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h1 className="mt-3 text-hero-sm font-semibold text-ink md:text-hero">
            Start an enquiry
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
            Call for urgent plant issues, or send a short enquiry. We use your
            details only to reply — they are not sold. See our{" "}
            <Link to="/privacy" className="font-semibold text-accent hover:text-primary">
              Privacy notice
            </Link>
            .
          </p>
        </div>
      </section>

      <main className="we-section">
        <div className="we-container grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="we-card bg-primary-dark p-6 text-on-primary md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              Reach us
            </p>
            <h2 className="mt-3 text-section-sm font-semibold md:text-section">
              Phone, address, and hours
            </h2>
            <p className="mt-3 text-sm leading-7 text-white/80">
              ACMV maintenance, installation, chiller plant, chilled water, and
              BMS-related scopes.
            </p>
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="we-btn mt-6 bg-accent border-accent text-on-primary hover:bg-primary hover:border-primary"
            >
              <Phone size={16} />
              Call {COMPANY.phoneDisplay}
            </a>
            <div className="mt-6 space-y-3 text-sm text-white/80">
              <p>{COMPANY.addressDisplay}</p>
              <p>{COMPANY.hoursDisplay}</p>
              <p>UEN {COMPANY.uen}</p>
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-touch items-center font-semibold text-white underline underline-offset-4"
              >
                Open map
              </a>
            </div>
          </div>

          <div className="we-card p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Enquiry form
            </p>
            <h2 className="mt-3 text-card font-semibold text-ink">
              Name, company, and message
            </h2>

            {status === "sent" ? (
              <div className="mt-6 rounded-card border border-border bg-bg-alt p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-success" size={20} />
                  <div>
                    <p className="font-semibold text-ink">Enquiry prepared</p>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      Your message was copied where the browser allows it. Please
                      call {COMPANY.phoneDisplay} to send the details, or paste
                      them when you speak with the team. No marketing trackers
                      run on this form.
                    </p>
                    <a
                      href={`tel:${COMPANY.phoneTel}`}
                      className="we-btn we-btn-primary mt-4"
                    >
                      Call now
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
                {/* Honeypot field — hidden from users */}
                <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="font-medium text-ink">Name *</span>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="mt-1 w-full rounded-button border-border"
                      required
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="font-medium text-ink">Company</span>
                    <input
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      className="mt-1 w-full rounded-button border-border"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="font-medium text-ink">Phone</span>
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      className="mt-1 w-full rounded-button border-border"
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="font-medium text-ink">Email</span>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className="mt-1 w-full rounded-button border-border"
                    />
                  </label>
                </div>

                <label className="block text-sm">
                  <span className="font-medium text-ink">Message *</span>
                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-button border-border"
                    placeholder="Site address, scope, and preferred timing"
                    required
                  />
                </label>

                <p className="text-sm leading-6 text-muted">
                  Personal data is used only to reply to this enquiry and is not
                  sold. Full notice:{" "}
                  <Link to="/privacy" className="font-semibold text-accent hover:text-primary">
                    Privacy
                  </Link>
                  .
                </p>

                {error ? (
                  <p className="text-sm font-medium text-danger" role="alert">
                    {error}
                  </p>
                ) : null}

                <button type="submit" className="we-btn we-btn-primary">
                  Prepare enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
