import { useEffect, useState, type FormEvent } from "react";

type Need = "build" | "train" | "not-sure";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function getInitialNeed(): Need {
  if (typeof window === "undefined") return "build";
  const need = new URLSearchParams(window.location.search).get("need");
  return need === "train" || need === "not-sure" ? need : "build";
}

export default function ContactForm() {
  const [need, setNeed] = useState<Need>("build");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => setNeed(getInitialNeed()), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    setSubmitting(true);
    setStatus("");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(`Form submission failed with status ${response.status}`);
      setStatus("Thanks. Your message has been sent. NovaCore hub will follow up using the contact details you provided.");
      form.reset();
      const eventName = need === "train" ? "academy_enquiry" : "solutions_enquiry";
      window.gtag?.("event", eventName, { event_category: "contact", enquiry_type: need });
    } catch (error) {
      console.error("Contact form submission failed.", error);
      setStatus("Your message could not be sent. Please email info@novacorehub.com or call 0787878745.");
    } finally {
      setSubmitting(false);
    }
  }

  function chooseNeed(value: Need) {
    setNeed(value);
    setStatus("");
  }

  return (
    <div className="contact-form-shell">
      <div className="contact-choice-grid" role="group" aria-label="What can NovaCore hub help with?">
        {([
          ["build", "Have something built", "A website, system or AI pilot"],
          ["train", "Train my team", "A workshop or team session"],
          ["not-sure", "Not sure", "Talk through the options"],
        ] as const).map(([value, title, detail]) => (
          <button
            aria-pressed={need === value}
            className="contact-choice"
            key={value}
            onClick={() => chooseNeed(value)}
            type="button"
          >
            <strong>{title}</strong><span>{detail}</span>
          </button>
        ))}
      </div>

      <form action="https://formspree.io/f/xblaqygp" className="contact-form" id="contact-form" method="POST" onSubmit={submit}>
        <input name="_subject" type="hidden" value="NovaCore hub enquiry" />
        <input name="pillar" type="hidden" value={need === "train" ? "NovaCore Academy" : "NovaCore Solutions"} />
        <div className="contact-honeypot" aria-hidden="true">
          <label htmlFor="contact-company-site">Leave this field empty</label>
          <input autoComplete="off" id="contact-company-site" name="_gotcha" tabIndex={-1} />
        </div>

        <div className="form-grid">
          <div className="field">
            <label htmlFor="contact-name">Name</label>
            <input autoComplete="name" id="contact-name" name="name" required />
          </div>

          {need !== "not-sure" && (
            <div className="field">
              <label htmlFor="contact-organization">Organization</label>
              <input autoComplete="organization" id="contact-organization" name="organization" required />
            </div>
          )}

          {need === "build" && (
            <>
              <div className="field field--full">
                <label htmlFor="contact-build">What do you want built?</label>
                <textarea id="contact-build" name="what_you_want_built" required rows={4} />
              </div>
              <div className="field">
                <label htmlFor="contact-timeline">Timeline</label>
                <select defaultValue="" id="contact-timeline" name="timeline" required>
                  <option disabled value="">Choose a timeline</option>
                  <option>As soon as practical</option>
                  <option>Within 1 to 3 months</option>
                  <option>More than 3 months</option>
                  <option>Still deciding</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="contact-budget">Budget range</label>
                <input id="contact-budget" name="budget_range" placeholder="Approximate range in RWF" required />
              </div>
            </>
          )}

          {need === "train" && (
            <>
              <div className="field">
                <label htmlFor="contact-org-type">Organization type</label>
                <select defaultValue="" id="contact-org-type" name="organization_type" required>
                  <option disabled value="">Choose one</option>
                  <option>Business</option>
                  <option>NGO</option>
                  <option>University</option>
                  <option>Other organization</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="contact-team-size">Team size</label>
                <select defaultValue="" id="contact-team-size" name="team_size" required>
                  <option disabled value="">Choose a range</option>
                  <option>1 to 5</option>
                  <option>6 to 15</option>
                  <option>16 to 30</option>
                  <option>More than 30</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="contact-format">Session format</label>
                <select defaultValue="" id="contact-format" name="session_format" required>
                  <option disabled value="">Choose a format</option>
                  <option>At our venue</option>
                  <option>Online</option>
                  <option>Either</option>
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="contact-goal">What should the team learn?</label>
                <textarea id="contact-goal" name="training_goal" required rows={4} />
              </div>
            </>
          )}

          {need === "not-sure" && (
            <div className="field field--full">
              <label htmlFor="contact-question">Do you want it built, or do you want your team to learn to build it?</label>
              <textarea id="contact-question" name="question" required rows={4} />
            </div>
          )}

          <div className="field">
            <label htmlFor="contact-email">Email</label>
            <input autoComplete="email" id="contact-email" name="email" required type="email" />
          </div>
          {need !== "not-sure" && (
            <div className="field">
              <label htmlFor="contact-phone">Phone</label>
              <input autoComplete="tel" id="contact-phone" name="phone" type="tel" />
            </div>
          )}
        </div>
        <button className="button button--primary form-submit" disabled={submitting} type="submit">
          {submitting ? "Sending..." : "Send enquiry"}
        </button>
        <p aria-live="polite" className="form-status" role="status">{status}</p>
        <p className="form-privacy">Do not include confidential or personal data in this message.</p>
      </form>
    </div>
  );
}
