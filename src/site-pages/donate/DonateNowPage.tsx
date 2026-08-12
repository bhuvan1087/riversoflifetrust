"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";

type PaymentKey = "upiQr" | "upiId" | "bank";

export type DonationConfig = {
  brand: {
    name: string;
    primaryColor: string;
  };
  images: Record<string, string>;
  hero: {
    eyebrow: string;
    title: string;
    body: string;
  };
  amounts: {
    currency: string;
    symbol: string;
    min: number;
    max: number;
    presets: number[];
  };
  donor: {
    addressRequired: boolean;
  };
  purposes: string[];
  eightyG: {
    enabled: boolean;
    title: string;
    question: string;
    yesLabel: string;
    noLabel: string;
    wording: string;
    declaration: string;
  };
  paymentMethods: {
    upiQr: {
      enabled: boolean;
      label: string;
      title: string;
      qrImageKey?: string;
      qrAlt: string;
      upiId: string;
    };
    upiId: {
      enabled: boolean;
      label: string;
      title: string;
      upiId: string;
    };
    bank: {
      enabled: boolean;
      label: string;
      title: string;
      accountName: string;
      bankName: string;
      accountNumber: string;
      ifsc: string;
      branch: string;
    };
  };
  instructions: {
    title: string;
    body: string;
  };
  whatsapp: {
    number: string;
    includePan: boolean;
    buttonLabel: string;
    preparedTitle: string;
    preparedBody: string;
    messageIntro: string;
    messageClosing: string;
  };
  verification: {
    title: string;
    status: string;
    notice: string;
    steps: string[];
  };
};

type FormState = {
  amountMode: "preset" | "custom";
  presetAmount: number;
  customAmount: string;
  name: string;
  mobile: string;
  address: string;
  purpose: string;
  wants80G: "yes" | "no";
  pan: string;
  legalName: string;
  eightyGAddress: string;
  declaration: boolean;
  paymentMethod: PaymentKey;
  utr: string;
  paymentDate: string;
  paymentAmount: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const fieldLabels: Partial<Record<keyof FormState, string>> = {
  name: "Full Name",
  mobile: "Mobile Number",
  address: "Address",
  customAmount: "Custom Amount",
  purpose: "Donation Purpose",
  pan: "PAN",
  legalName: "Full Legal Name",
  eightyGAddress: "80G Address",
  declaration: "80G Declaration",
  utr: "Payment Reference / UTR",
  paymentDate: "Payment Date",
  paymentAmount: "Payment Amount",
};

function formatAmount(symbol: string, amount: number) {
  return `${symbol}${amount.toLocaleString("en-IN")}`;
}

function cleanMobile(value: string) {
  return value.replace(/\s+/g, "");
}

function isValidIndianMobile(value: string) {
  const mobile = cleanMobile(value);
  return /^(?:\+91|91)?[6-9]\d{9}$/.test(mobile);
}

function isValidPan(value: string) {
  return /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(value);
}

function isSafeReference(value: string) {
  return /^[A-Za-z0-9/._ -]{6,60}$/.test(value.trim());
}

function getEnabledPaymentMethods(config: DonationConfig): PaymentKey[] {
  return (Object.keys(config.paymentMethods) as PaymentKey[]).filter((key) => config.paymentMethods[key].enabled);
}

function buildWhatsAppMessage(config: DonationConfig, state: FormState, amount: number) {
  const method = config.paymentMethods[state.paymentMethod].label;
  const lines = [
    config.whatsapp.messageIntro,
    "",
    `Donor Name: ${state.name.trim()}`,
    `Mobile: ${state.mobile.trim()}`,
    "",
    `Donation Amount: ${config.amounts.symbol}${amount.toLocaleString("en-IN")}`,
    "",
    `Donation Purpose: ${state.purpose}`,
    "",
    `Payment Method: ${method}`,
    "",
    `Payment Date: ${state.paymentDate}`,
    "",
    `Payment Reference / UTR: ${state.utr.trim()}`,
    "",
    `80G Deduction Requested: ${state.wants80G === "yes" ? "Yes" : "No"}`,
  ];

  if (state.wants80G === "yes") {
    lines.push(`PAN: ${config.whatsapp.includePan ? state.pan.trim().toUpperCase() : "Provided in the donation form"}`);
  }

  lines.push("", config.whatsapp.messageClosing);
  return lines.join("\n");
}

function CopyButton({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  async function copyValue() {
    if (!value) return;
    await navigator.clipboard?.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button className="copy-button" type="button" onClick={copyValue}>
      {copied ? `${label} copied` : `Copy ${label}`}
    </button>
  );
}

function DonationHero({ config }: { config: DonationConfig }) {
  const logo = config.images.logo;

  return (
    <section className="donation-hero">
      <h1>{config.hero.title}</h1>
      <span className="donation-title-rule" />
      <p>{config.hero.body}</p>
      {logo ? (
        <div className="donation-logo-showcase">
          <Image src={logo} alt={`${config.brand.name} emblem`} width={560} height={390} priority />
        </div>
      ) : null}
    </section>
  );
}

function DonationAmountSelector({
  config,
  state,
  errors,
  update,
}: {
  config: DonationConfig;
  state: FormState;
  errors: Errors;
  update: (patch: Partial<FormState>) => void;
}) {
  return (
    <section className="donation-panel" aria-labelledby="amount-title">
      <h2 id="amount-title">Donation Amount</h2>
      <div className="amount-grid">
        {config.amounts.presets.map((amount) => (
          <button
            className={state.amountMode === "preset" && state.presetAmount === amount ? "is-selected" : ""}
            key={amount}
            type="button"
            onClick={() => update({ amountMode: "preset", presetAmount: amount, paymentAmount: String(amount) })}
          >
            {formatAmount(config.amounts.symbol, amount)}
          </button>
        ))}
        <button
          className={state.amountMode === "custom" ? "is-selected" : ""}
          type="button"
          onClick={() => update({ amountMode: "custom", paymentAmount: state.customAmount })}
        >
          Custom Amount
        </button>
      </div>
      {state.amountMode === "custom" ? (
        <label className="field">
          <span>Custom Amount *</span>
          <input
            name="customAmount"
            inputMode="numeric"
            min={config.amounts.min}
            max={config.amounts.max}
            value={state.customAmount}
            onChange={(event) => update({ customAmount: event.target.value, paymentAmount: event.target.value })}
          />
          {errors.customAmount ? <small>{errors.customAmount}</small> : null}
        </label>
      ) : null}
    </section>
  );
}

function DonorDetailsForm({
  config,
  state,
  errors,
  update,
}: {
  config: DonationConfig;
  state: FormState;
  errors: Errors;
  update: (patch: Partial<FormState>) => void;
}) {
  return (
    <section className="donation-panel" aria-labelledby="donor-title">
      <h2 id="donor-title">Donor Information</h2>
      <div className="donation-form-grid">
        <label className="field">
          <span>Full Name *</span>
          <input name="name" value={state.name} onChange={(event) => update({ name: event.target.value })} />
          {errors.name ? <small>{errors.name}</small> : null}
        </label>
        <label className="field">
          <span>Mobile Number *</span>
          <input name="mobile" inputMode="tel" value={state.mobile} onChange={(event) => update({ mobile: event.target.value })} />
          {errors.mobile ? <small>{errors.mobile}</small> : null}
        </label>
      </div>
      <label className="field">
        <span>Address{config.donor.addressRequired ? " *" : ""}</span>
        <textarea name="address" rows={3} value={state.address} onChange={(event) => update({ address: event.target.value })} />
        {errors.address ? <small>{errors.address}</small> : null}
      </label>
    </section>
  );
}

function DonationPurposeSelector({
  config,
  state,
  errors,
  update,
}: {
  config: DonationConfig;
  state: FormState;
  errors: Errors;
  update: (patch: Partial<FormState>) => void;
}) {
  return (
    <section className="donation-panel" aria-labelledby="purpose-title">
      <h2 id="purpose-title">Donation Purpose</h2>
      <label className="field">
        <span>Purpose *</span>
        <select name="purpose" value={state.purpose} onChange={(event) => update({ purpose: event.target.value })}>
          <option value="">Select a purpose</option>
          {config.purposes.map((purpose) => (
            <option key={purpose} value={purpose}>
              {purpose}
            </option>
          ))}
        </select>
        {errors.purpose ? <small>{errors.purpose}</small> : null}
      </label>
    </section>
  );
}

function EightyGSection({
  config,
  state,
  errors,
  update,
}: {
  config: DonationConfig;
  state: FormState;
  errors: Errors;
  update: (patch: Partial<FormState>) => void;
}) {
  if (!config.eightyG.enabled) return null;

  return (
    <section className="donation-panel" aria-labelledby="eighty-g-title">
      <h2 id="eighty-g-title">{config.eightyG.title}</h2>
      <p>{config.eightyG.question}</p>
      <div className="choice-row">
        <label>
          <input checked={state.wants80G === "yes"} name="wants80G" type="radio" onChange={() => update({ wants80G: "yes" })} />
          <span>Yes</span>
        </label>
        <label>
          <input checked={state.wants80G === "no"} name="wants80G" type="radio" onChange={() => update({ wants80G: "no" })} />
          <span>No</span>
        </label>
      </div>
      <p className="donation-note">{state.wants80G === "yes" ? config.eightyG.yesLabel : config.eightyG.noLabel}</p>
      <p className="donation-note">{config.eightyG.wording}</p>
      {state.wants80G === "yes" ? (
        <>
          <div className="donation-form-grid">
            <label className="field">
              <span>PAN *</span>
              <input
                name="pan"
                value={state.pan}
                onChange={(event) => update({ pan: event.target.value.toUpperCase() })}
                maxLength={10}
                autoCapitalize="characters"
              />
              {errors.pan ? <small>{errors.pan}</small> : null}
            </label>
            <label className="field">
              <span>Full Legal Name *</span>
              <input name="legalName" value={state.legalName} onChange={(event) => update({ legalName: event.target.value })} />
              {errors.legalName ? <small>{errors.legalName}</small> : null}
            </label>
          </div>
          <label className="field">
            <span>Address *</span>
            <textarea
              name="eightyGAddress"
              rows={3}
              value={state.eightyGAddress}
              onChange={(event) => update({ eightyGAddress: event.target.value })}
            />
            {errors.eightyGAddress ? <small>{errors.eightyGAddress}</small> : null}
          </label>
          <label className="check-field">
            <input
              checked={state.declaration}
              name="declaration"
              type="checkbox"
              onChange={(event) => update({ declaration: event.target.checked })}
            />
            <span>{config.eightyG.declaration}</span>
          </label>
          {errors.declaration ? <small className="field-error">{errors.declaration}</small> : null}
        </>
      ) : null}
    </section>
  );
}

function PaymentMethodSelector({
  config,
  state,
  update,
}: {
  config: DonationConfig;
  state: FormState;
  update: (patch: Partial<FormState>) => void;
}) {
  const methods = getEnabledPaymentMethods(config);

  return (
    <section className="donation-panel" aria-labelledby="payment-method-title">
      <h2 id="payment-method-title">Select Payment Method</h2>
      <div className="payment-method-grid">
        {methods.map((method) => (
          <button
            className={state.paymentMethod === method ? "is-selected" : ""}
            key={method}
            type="button"
            onClick={() => update({ paymentMethod: method })}
          >
            {config.paymentMethods[method].label}
          </button>
        ))}
      </div>
    </section>
  );
}

function UPIQRCode({ images, method }: { images: DonationConfig["images"]; method: DonationConfig["paymentMethods"]["upiQr"] }) {
  const qrImage = method.qrImageKey ? images[method.qrImageKey] : "";

  return (
    <article className="payment-details-card">
      <h3>{method.title}</h3>
      {qrImage ? (
        <Image className="donation-qr" src={qrImage} alt={method.qrAlt} width={280} height={280} />
      ) : (
        <div className="donation-qr-placeholder">Official UPI QR image will be added here</div>
      )}
      <p>
        <strong>UPI ID:</strong> {method.upiId}
      </p>
      <CopyButton label="UPI ID" value={method.upiId} />
    </article>
  );
}

function UPIIdCard({ method }: { method: DonationConfig["paymentMethods"]["upiId"] }) {
  return (
    <article className="payment-details-card">
      <h3>{method.title}</h3>
      <p className="payment-value">{method.upiId}</p>
      <CopyButton label="UPI ID" value={method.upiId} />
    </article>
  );
}

function BankDetailsCard({ method }: { method: DonationConfig["paymentMethods"]["bank"] }) {
  const rows = [
    ["Account Name", method.accountName],
    ["Bank Name", method.bankName],
    ["Account Number", method.accountNumber],
    ["IFSC", method.ifsc],
    ["Branch", method.branch],
  ];

  return (
    <article className="payment-details-card">
      <h3>{method.title}</h3>
      <dl className="bank-details">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
            {label !== "Bank Name" && label !== "Branch" ? <CopyButton label={label} value={value} /> : null}
          </div>
        ))}
      </dl>
    </article>
  );
}

function PaymentInstructions({ config, method }: { config: DonationConfig; method: PaymentKey }) {
  return (
    <section className="donation-panel" aria-labelledby="instructions-title">
      <h2 id="instructions-title">{config.instructions.title}</h2>
      <p>{config.instructions.body}</p>
      {method === "upiQr" ? <UPIQRCode images={config.images} method={config.paymentMethods.upiQr} /> : null}
      {method === "upiId" ? <UPIIdCard method={config.paymentMethods.upiId} /> : null}
      {method === "bank" ? <BankDetailsCard method={config.paymentMethods.bank} /> : null}
    </section>
  );
}

function PaymentReferenceForm({
  state,
  errors,
  update,
}: {
  state: FormState;
  errors: Errors;
  update: (patch: Partial<FormState>) => void;
}) {
  return (
    <section className="donation-panel" aria-labelledby="reference-title">
      <h2 id="reference-title">Payment Reference / UTR</h2>
      <div className="donation-form-grid">
        <label className="field">
          <span>Payment Reference / UTR *</span>
          <input name="utr" value={state.utr} onChange={(event) => update({ utr: event.target.value })} />
          {errors.utr ? <small>{errors.utr}</small> : null}
        </label>
        <label className="field">
          <span>Payment Date *</span>
          <input name="paymentDate" type="date" value={state.paymentDate} onChange={(event) => update({ paymentDate: event.target.value })} />
          {errors.paymentDate ? <small>{errors.paymentDate}</small> : null}
        </label>
      </div>
      <label className="field">
        <span>Payment Amount *</span>
        <input
          name="paymentAmount"
          inputMode="numeric"
          value={state.paymentAmount}
          onChange={(event) => update({ paymentAmount: event.target.value })}
        />
        {errors.paymentAmount ? <small>{errors.paymentAmount}</small> : null}
      </label>
    </section>
  );
}

function DonationVerificationNotice({ config }: { config: DonationConfig }) {
  return (
    <section className="donation-panel verification-panel" aria-labelledby="verification-title">
      <span>{config.verification.status}</span>
      <h2 id="verification-title">{config.verification.title}</h2>
      <ol>
        {config.verification.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p>{config.verification.notice}</p>
    </section>
  );
}

function WhatsAppDonationButton({
  config,
  onSubmit,
  prepared,
}: {
  config: DonationConfig;
  onSubmit: () => void;
  prepared: boolean;
}) {
  return (
    <section className="donation-submit-panel">
      <button aria-label={config.whatsapp.buttonLabel} type="button" onClick={onSubmit}>
        {config.whatsapp.buttonLabel}
      </button>
      {prepared ? (
        <div className="donation-prepared" role="status">
          <strong>{config.whatsapp.preparedTitle}</strong>
          <p>{config.whatsapp.preparedBody}</p>
        </div>
      ) : null}
    </section>
  );
}

export function DonateNowPage({ config }: { config: DonationConfig }) {
  const firstPaymentMethod = getEnabledPaymentMethods(config)[0] ?? "upiId";
  const [state, setState] = useState<FormState>({
    amountMode: "preset",
    presetAmount: config.amounts.presets[0] ?? config.amounts.min,
    customAmount: "",
    name: "",
    mobile: "",
    address: "",
    purpose: "",
    wants80G: "no",
    pan: "",
    legalName: "",
    eightyGAddress: "",
    declaration: false,
    paymentMethod: firstPaymentMethod,
    utr: "",
    paymentDate: "",
    paymentAmount: String(config.amounts.presets[0] ?? config.amounts.min),
  });
  const [errors, setErrors] = useState<Errors>({});
  const [prepared, setPrepared] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const selectedAmount = useMemo(() => {
    const value = state.amountMode === "custom" ? Number(state.customAmount) : state.presetAmount;
    return Number.isFinite(value) ? value : 0;
  }, [state.amountMode, state.customAmount, state.presetAmount]);

  function update(patch: Partial<FormState>) {
    setState((current) => ({ ...current, ...patch }));
    setPrepared(false);
  }

  function validate() {
    const nextErrors: Errors = {};
    const amount = selectedAmount;
    const paymentAmount = Number(state.paymentAmount);

    if (state.name.trim().length < 2 || state.name.trim().length > 80) nextErrors.name = "Enter a valid full name.";
    if (!isValidIndianMobile(state.mobile)) nextErrors.mobile = "Enter a valid Indian mobile number.";
    if (config.donor.addressRequired && state.address.trim().length < 8) nextErrors.address = "Address is required.";
    if (!amount || amount < config.amounts.min) nextErrors.customAmount = `Minimum donation amount is ${formatAmount(config.amounts.symbol, config.amounts.min)}.`;
    if (config.amounts.max && amount > config.amounts.max) nextErrors.customAmount = `Maximum donation amount is ${formatAmount(config.amounts.symbol, config.amounts.max)}.`;
    if (!state.purpose) nextErrors.purpose = "Select a donation purpose.";
    if (!getEnabledPaymentMethods(config).includes(state.paymentMethod)) nextErrors.paymentMethod = "Select a payment method.";
    if (!isSafeReference(state.utr)) nextErrors.utr = "Enter a valid UTR/payment reference.";
    if (!state.paymentDate) nextErrors.paymentDate = "Enter the payment date.";
    if (!paymentAmount || paymentAmount < config.amounts.min) nextErrors.paymentAmount = "Enter a valid payment amount.";

    if (state.wants80G === "yes") {
      if (!isValidPan(state.pan.trim().toUpperCase())) nextErrors.pan = "Enter PAN in ABCDE1234F format.";
      if (state.legalName.trim().length < 2) nextErrors.legalName = "Enter the full legal name.";
      if (state.eightyGAddress.trim().length < 8) nextErrors.eightyGAddress = "Address is required for 80G documentation.";
      if (!state.declaration) nextErrors.declaration = "Confirm the 80G declaration.";
    }

    return nextErrors;
  }

  function focusFirstError(nextErrors: Errors) {
    const firstKey = Object.keys(nextErrors)[0];
    if (!firstKey || !formRef.current) return;
    const field = formRef.current.querySelector<HTMLElement>(`[name="${firstKey}"]`);
    field?.focus();
  }

  function submitToWhatsApp() {
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    const message = buildWhatsAppMessage(config, state, selectedAmount);
    const number = config.whatsapp.number.replace(/\D/g, "");
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setPrepared(true);
  }

  return (
    <div className="donation-page">
      <div className="donation-layout" ref={formRef}>
        <aside className="donation-sidebar">
          <DonationHero config={config} />
          <DonationVerificationNotice config={config} />
        </aside>
        <div className="donation-form-stack">
          <DonationAmountSelector config={config} state={state} errors={errors} update={update} />
          <DonorDetailsForm config={config} state={state} errors={errors} update={update} />
          <DonationPurposeSelector config={config} state={state} errors={errors} update={update} />
          <EightyGSection config={config} state={state} errors={errors} update={update} />
          <PaymentMethodSelector config={config} state={state} update={update} />
          <PaymentInstructions config={config} method={state.paymentMethod} />
          <PaymentReferenceForm state={state} errors={errors} update={update} />
          {Object.keys(errors).length > 0 ? (
            <div className="donation-error-summary" role="alert">
              <strong>Please check the highlighted fields.</strong>
              <ul>
                {Object.entries(errors).map(([key, error]) => (
                  <li key={key}>
                    {fieldLabels[key as keyof FormState] ?? key}: {error}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <WhatsAppDonationButton config={config} onSubmit={submitToWhatsApp} prepared={prepared} />
        </div>
      </div>
    </div>
  );
}
