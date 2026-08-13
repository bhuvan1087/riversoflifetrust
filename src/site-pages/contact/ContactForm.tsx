"use client";

import { FormEvent, useMemo, useState } from "react";

type ContactFormConfig = {
  title: string;
  description: string;
  submission: {
    mode: string;
    email: string;
    subjectPrefix: string;
    successTitle: string;
    successMessage: string;
    notConfiguredMessage: string;
    preparedTitle: string;
    messageIntro: string;
    messageClosing: string;
  };
  fields: Record<"name" | "email" | "phone" | "message", { label: string; placeholder: string }> & {
    subject: { label: string; placeholder: string; options: readonly string[] };
  };
  buttons: {
    prepare: string;
    reset: string;
  };
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: ""
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function buildMailto(config: ContactFormConfig, state: FormState) {
  const subject = `${config.submission.subjectPrefix}: ${state.subject.trim()}`;
  const body = buildPreparedMessage(config, state);

  return `mailto:${config.submission.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function buildPreparedMessage(config: ContactFormConfig, state: FormState) {
  return [
    config.submission.messageIntro,
    "",
    "I would like to contact Rivers of Life Trust regarding the following enquiry.",
    "",
    `Name: ${state.name.trim()}`,
    `Email: ${state.email.trim()}`,
    state.phone.trim() ? `Phone: ${state.phone.trim()}` : "Phone: Not provided",
    `Subject: ${state.subject.trim()}`,
    "",
    "Message:",
    state.message.trim(),
    "",
    config.submission.messageClosing,
    state.name.trim()
  ].join("\n");
}

export function ContactForm({ config }: { config: ContactFormConfig }) {
  const [state, setState] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [submitState, setSubmitState] = useState<"idle" | "ready" | "error">("idle");

  const mailtoHref = useMemo(() => buildMailto(config, state), [config, state]);
  const preparedMessage = useMemo(() => buildPreparedMessage(config, state), [config, state]);

  function update(field: keyof FormState, value: string) {
    setState((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitState("idle");
  }

  function validate() {
    const nextErrors: Errors = {};

    if (!state.name.trim()) nextErrors.name = "Name is required.";
    if (!state.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!isValidEmail(state.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!state.subject.trim()) nextErrors.subject = "Subject is required.";
    if (!state.message.trim()) nextErrors.message = "Message is required.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validate()) {
      setSubmitState("error");
      return;
    }

    setSubmitState("ready");
  }

  function resetForm() {
    setState(initialState);
    setErrors({});
    setSubmitState("idle");
  }

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="contact-form-grid">
        {(["name", "email", "phone"] as const).map((field) => (
          <label key={field}>
            <span>
              {config.fields[field].label}
              {field === "phone" ? null : " *"}
            </span>
            <input
              aria-describedby={errors[field] ? `${field}-error` : undefined}
              aria-invalid={errors[field] ? "true" : "false"}
              autoComplete={field === "name" ? "name" : field === "email" ? "email" : field === "phone" ? "tel" : undefined}
              inputMode={field === "phone" ? "tel" : field === "email" ? "email" : "text"}
              name={field}
              placeholder={config.fields[field].placeholder}
              type={field === "email" ? "email" : "text"}
              value={state[field]}
              onChange={(event) => update(field, event.target.value)}
            />
            {errors[field] ? (
              <small id={`${field}-error`} role="alert">
                {errors[field]}
              </small>
            ) : null}
          </label>
        ))}
        <label>
          <span>{config.fields.subject.label} *</span>
          <select
            aria-describedby={errors.subject ? "subject-error" : undefined}
            aria-invalid={errors.subject ? "true" : "false"}
            name="subject"
            value={state.subject}
            onChange={(event) => update("subject", event.target.value)}
          >
            <option value="">{config.fields.subject.placeholder}</option>
            {config.fields.subject.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.subject ? (
            <small id="subject-error" role="alert">
              {errors.subject}
            </small>
          ) : null}
        </label>
      </div>

      <label>
        <span>{config.fields.message.label} *</span>
        <textarea
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={errors.message ? "true" : "false"}
          name="message"
          placeholder={config.fields.message.placeholder}
          rows={5}
          value={state.message}
          onChange={(event) => update("message", event.target.value)}
        />
        {errors.message ? (
          <small id="message-error" role="alert">
            {errors.message}
          </small>
        ) : null}
      </label>

      {submitState === "error" ? (
        <p className="contact-form-status contact-form-error" role="alert">
          Please correct the highlighted fields.
        </p>
      ) : null}

      {submitState === "ready" ? (
        <div className="contact-form-status contact-form-success" role="status">
          <strong>{config.submission.successTitle}</strong>
          <p>{config.submission.successMessage}</p>
          <p>{config.submission.notConfiguredMessage}</p>
          <div className="contact-prepared-message">
            <span>{config.submission.preparedTitle}</span>
            <pre>{preparedMessage}</pre>
          </div>
          <a className="button button-primary" href={mailtoHref}>
            OPEN EMAIL APP
          </a>
        </div>
      ) : null}

      <div className="contact-form-actions">
        <button className="button button-primary" type="submit">
          {config.buttons.prepare}
        </button>
        <button className="button button-secondary" type="button" onClick={resetForm}>
          {config.buttons.reset}
        </button>
      </div>
    </form>
  );
}
