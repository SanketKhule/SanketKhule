"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Loader2,
  Mail,
  MessageSquareHeart,
  Send,
  Star,
} from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

import { SectionHeading } from "@/components/aether/AtmosphericHeading";
import GlassPanel from "@/components/aether/GlassPanel";

const CONTACT_EMAIL = "sanketkhule5@gmail.com";
const FEEDBACK_ENDPOINT = "/api/feedback";

const ratingLabels: Record<number, string> = {
  1: "Needs work",
  2: "Could be better",
  3: "Solid",
  4: "Really good",
  5: "Exceptional",
};

const roles = ["Client", "Recruiter", "Developer", "Collaborator", "Other"];

type Status = "idle" | "sending" | "sent" | "error";

export default function Feedback() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const clearError = () => {
    if (!error) return;
    setError("");
    setStatus("idle");
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setRole("");
    setRating(5);
    setHoverRating(0);
    setMessage("");
    setHoneypot("");
    setError("");
    setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (honeypot) return;

    if (trimmedName.length < 2) {
      setError("Please add your name.");
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("That email address does not look quite right.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setError("Tell me a little more—at least 10 characters.");
      return;
    }

    setError("");
    setStatus("sending");

    try {
      const response = await fetch(FEEDBACK_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          role,
          rating,
          message: trimmedMessage,
          website: honeypot,
        }),
      });

      const data: { ok?: boolean; error?: string } | null = await response
        .json()
        .catch(() => null);

      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || "Request failed");
      }

      setName("");
      setEmail("");
      setRole("");
      setRating(5);
      setHoverRating(0);
      setMessage("");
      setStatus("sent");
    } catch (error) {
      const detail = error instanceof Error && error.message !== "Request failed" ? error.message : "";
      setStatus("error");
      setError(detail || "Couldn't deliver your note right now.");
    }
  };

  const isComplete = status === "sent";

  return (
    <section className="section feedback-section" id="feedback">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Feedback / Open line"
          title="Help shape what comes next."
          description="Leave a quick note about the work, the site, or a project you have in mind. Specific, honest feedback makes the next iteration better."
        />

        <div className="feedback-grid">
          <GlassPanel className="feedback-panel" tilt={false}>
            <AnimatePresence mode="wait" initial={false}>
              {isComplete ? (
                <motion.div
                  key="success"
                  className="feedback-success"
                  initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  role="status"
                  aria-live="polite"
                >
                  <span className="feedback-success-icon" aria-hidden="true">
                    <Check size={22} />
                  </span>
                  <span className="feedback-kicker">Signal received</span>
                  <h3>Thank you for the feedback.</h3>
                  <p>
                    Your message was delivered directly to Sanket&apos;s inbox.
                    If a reply makes sense, expect one within a day or two.
                  </p>
                  <div className="feedback-success-actions">
                    <button
                      type="button"
                      className="feedback-submit"
                      onClick={resetForm}
                    >
                      <Send size={15} aria-hidden="true" />
                      <span>Leave another note</span>
                    </button>
                    <a className="feedback-direct-link" href={`mailto:${CONTACT_EMAIL}`}>
                      <Mail size={14} aria-hidden="true" />
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="feedback-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <input
                    type="text"
                    name="website"
                    className="feedback-honeypot"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="feedback-form-grid">
                    <div className="feedback-field">
                      <label htmlFor="feedback-name">Your name</label>
                      <input
                        id="feedback-name"
                        className="feedback-input"
                        type="text"
                        name="name"
                        autoComplete="name"
                        placeholder="Ada Lovelace"
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value);
                          clearError();
                        }}
                        required
                      />
                    </div>

                    <div className="feedback-field">
                      <label htmlFor="feedback-email">
                        Email <span>optional</span>
                      </label>
                      <input
                        id="feedback-email"
                        className="feedback-input"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          clearError();
                        }}
                      />
                    </div>
                  </div>

                  <div className="feedback-form-grid">
                    <div className="feedback-field">
                      <label htmlFor="feedback-role">
                        You are <span>optional</span>
                      </label>
                      <select
                        id="feedback-role"
                        className="feedback-select"
                        name="role"
                        value={role}
                        onChange={(event) => {
                          setRole(event.target.value);
                          clearError();
                        }}
                      >
                        <option value="">Select one</option>
                        {roles.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <fieldset className="feedback-rating-field">
                      <legend>Overall impression</legend>
                      <div
                        className="feedback-rating"
                        onMouseLeave={() => setHoverRating(0)}
                      >
                        {[1, 2, 3, 4, 5].map((value) => (
                          <label
                            key={value}
                            className={`feedback-star ${
                              value <= (hoverRating || rating) ? "is-filled" : ""
                            }`.trim()}
                          >
                            <input
                              type="radio"
                              name="rating"
                              value={value}
                              checked={rating === value}
                              aria-label={`${value} out of 5 — ${ratingLabels[value]}`}
                              onChange={() => {
                                setRating(value);
                                clearError();
                              }}
                              onMouseEnter={() => setHoverRating(value)}
                              onFocus={() => setHoverRating(value)}
                              onBlur={() => setHoverRating(0)}
                            />
                            <Star size={20} aria-hidden="true" />
                          </label>
                        ))}
                        <span className="feedback-rating-label">
                          {ratingLabels[hoverRating || rating]}
                        </span>
                      </div>
                    </fieldset>
                  </div>

                  <div className="feedback-field">
                    <div className="feedback-label-row">
                      <label htmlFor="feedback-message">Your note</label>
                      <span className="feedback-count">{message.length}/700</span>
                    </div>
                    <textarea
                      id="feedback-message"
                      className="feedback-textarea"
                      name="message"
                      placeholder="What landed, what felt unclear, or what you'd like to see next…"
                      value={message}
                      maxLength={700}
                      onChange={(event) => {
                        setMessage(event.target.value);
                        clearError();
                      }}
                      required
                    />
                  </div>

                  {error ? (
                    <p className="feedback-error" role="alert">
                      {error} You can also email{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                    </p>
                  ) : null}

                  <div className="feedback-foot">
                    <p className="feedback-note">
                      Delivered straight to Sanket&apos;s inbox. Your details stay private.
                    </p>
                    <motion.button
                      type="submit"
                      className="feedback-submit"
                      disabled={status === "sending"}
                      whileTap={{ scale: 0.985 }}
                    >
                      {status === "sending" ? (
                        <Loader2 className="feedback-spin" size={16} aria-hidden="true" />
                      ) : (
                        <Send size={15} aria-hidden="true" />
                      )}
                      <span>{status === "sending" ? "Sending" : "Send feedback"}</span>
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </GlassPanel>

          <GlassPanel className="feedback-aside" tilt={false} delay={0.08}>
            <div className="feedback-aside-inner">
              <span className="feedback-aside-icon" aria-hidden="true">
                <MessageSquareHeart size={21} />
              </span>
              <span className="feedback-kicker">Direct line</span>
              <h3>Notes that actually help.</h3>
              <p>
                Good feedback is specific. Tell me what worked, what felt unclear,
                or what you want to see next.
              </p>
              <ul>
                <li><span>01</span> How the work reads</li>
                <li><span>02</span> What felt unclear</li>
                <li><span>03</span> What you&apos;d like next</li>
              </ul>
              <div className="feedback-aside-foot">
                <div>
                  <span>Response window</span>
                  <strong>Within 1–2 days</strong>
                </div>
                <a href={`mailto:${CONTACT_EMAIL}`}>
                  <Mail size={14} aria-hidden="true" />
                  {CONTACT_EMAIL}
                </a>
                <p>Every note is read personally.</p>
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}
