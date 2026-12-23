"use client";

import React, { useState } from "react";

export default function DemoForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, "");
    const trimmedBusiness = business.trim();
    const trimmedCity = city.trim();

    if (
      !trimmedName ||
      !trimmedBusiness ||
      !trimmedCity ||
      cleanedPhone.replace(/\D/g, "").length < 10
    ) {
      setError(
        "Please saari details sahi se bharo (WhatsApp number 10 digit ka hona chahiye)."
      );
      return;
    }

    setError("");
    const msg =
      "Hi, mujhe FREE DEMO book karna hai.\n" +
      "Naam: " +
      trimmedName +
      "\n" +
      "WhatsApp: " +
      cleanedPhone +
      "\n" +
      "Business: " +
      trimmedBusiness +
      "\n" +
      "City: " +
      trimmedCity;

    window.open(
      "https://wa.me/917559337336?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <form id="demoForm" onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">Aapka naam *</label>
      <input
        id="name"
        required
        autoComplete="name"
        placeholder="e.g. Rahul Sharma"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label htmlFor="phone">WhatsApp number *</label>
      <input
        id="phone"
        required
        inputMode="tel"
        autoComplete="tel"
        placeholder="e.g. 98765 43210"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <label htmlFor="business">Business ka naam / type *</label>
      <input
        id="business"
        required
        placeholder="e.g. Sharma Salon, Pune"
        value={business}
        onChange={(e) => setBusiness(e.target.value)}
      />

      <label htmlFor="city">City *</label>
      <input
        id="city"
        required
        autoComplete="address-level2"
        placeholder="e.g. Pune"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <p className="err" id="err" style={{ display: error ? "block" : "none" }}>
        {error}
      </p>

      <button type="submit">WhatsApp par Demo Book Karo</button>
      <p className="note">
        Submit karte hi WhatsApp khulega — bas Send dabana hai. Koi spam nahi.
      </p>
    </form>
  );
}
