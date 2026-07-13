"use client";

import { services } from "../lib/site-data";
import { FormEvent, useMemo, useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export function QuoteForm() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [status, setStatus] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  const servicesError = useMemo(
    () => status === "error" && selectedServices.length === 0,
    [selectedServices.length, status]
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (selectedServices.length === 0) {
      setStatus("error");
      setMessage("Select at least one requested service.");
      return;
    }

    const payload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      carMake: String(formData.get("carMake") || ""),
      carModel: String(formData.get("carModel") || ""),
      year: String(formData.get("year") || ""),
      services: selectedServices,
      details: String(formData.get("details") || "")
    };

    const subject = `Quote Request: ${payload.year} ${payload.carMake} ${payload.carModel}`;
    const body = [
      `Name: ${payload.name}`,
      `Phone: ${payload.phone}`,
      `Email: ${payload.email || "Not provided"}`,
      `Vehicle: ${payload.year} ${payload.carMake} ${payload.carModel}`,
      `Requested Services: ${payload.services.join(", ")}`,
      "",
      "Details:",
      payload.details || "No details provided"
    ].join("\n");

    window.location.href = `mailto:mcwrapspdx@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("success");
    setMessage("Your email app should open with your quote request ready to send.");
  }

  function toggleService(service: string) {
    setSelectedServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service]
    );
  }

  return (
    <form data-netlify="true" name="quote" className="space-y-6 rounded-lg border border-white/10 bg-white/[0.055] p-5 shadow-premium backdrop-blur md:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="field">
          <span>Name *</span>
          <input name="name" required minLength={2} maxLength={50} autoComplete="name" />
        </label>
        <label className="field">
          <span>Phone Number *</span>
          <input name="phone" type="tel" inputMode="tel" required autoComplete="tel" />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" inputMode="email" autoComplete="email" />
        </label>
        <label className="field">
          <span>Year</span>
          <input name="year" inputMode="numeric" pattern="[0-9]{4}" />
        </label>
        <label className="field">
          <span>Car Make</span>
          <input name="make" placeholder="Porsche, Tesla, BMW..." />
        </label>
        <label className="field">
          <span>Car Model</span>
          <input name="model" placeholder="911, Model S, M4..." />
        </label>
      </div>

      <fieldset className={`rounded-md border p-4 transition ${servicesError ? "border-red-400" : "border-white/10"}`}>
        <legend className="px-2 text-sm uppercase tracking-[0.2em] text-steel">Requested Service *</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <label key={service.title} className="flex cursor-pointer items-center gap-3 rounded-md border border-white/10 bg-ink/40 px-3 py-3 text-sm text-platinum transition hover:border-signal/50">
              <input
                type="checkbox"
                name="services"
                checked={selectedServices.includes(service.title)}
                onChange={() => toggleService(service.title)}
                className="h-4 w-4 accent-signal"
              />
              {service.title}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span>Message / Details</span>
        <textarea name="details" rows={5} placeholder="Tell us about the finish, timeline, vehicle condition, or commercial fleet needs." />
      </label>

      <button className="button-primary w-full">
        Request a Quote
      </button>

      {message ? (
        <p className={`text-sm ${status === "success" ? "text-signal" : "text-red-300"}`}>{message}</p>
      ) : null}
    </form>
  );
}
