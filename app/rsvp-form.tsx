"use client";

import { useState, type FormEvent } from "react";

export function RsvpForm() {
  const [previewed, setPreviewed] = useState(false);

  function previewResponse(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreviewed(true);
  }

  return (
    <form
      className="rsvp-form"
      onSubmit={previewResponse}
      onChange={() => setPreviewed(false)}
      aria-describedby="preview-note"
    >
      <label htmlFor="guest-name">Full name</label>
      <input id="guest-name" autoComplete="name" maxLength={100} required />
      <label htmlFor="guest-email">Email address</label>
      <input id="guest-email" type="email" autoComplete="email" maxLength={254} required />
      <fieldset>
        <legend>Will you be joining us?</legend>
        <label className="choice">
          <input name="attendance" type="radio" value="yes" required />
          Joyfully accepts
        </label>
        <label className="choice">
          <input name="attendance" type="radio" value="no" required />
          Regretfully declines
        </label>
      </fieldset>
      <label htmlFor="guest-note">Dietary requirements or a note (optional)</label>
      <textarea id="guest-note" maxLength={500} rows={2} />
      <button type="submit" className="button">Preview response</button>
      <p className="preview-note" id="preview-note">Design preview. Responses stay on this page.</p>
      <p className="form-status" role="status">{previewed && "Thank you! RSVP preview complete."}</p>
    </form>
  );
}
