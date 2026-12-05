import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ceremony, invitations, weddingLocality, type Invitation, type Side } from "./invitations";

const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
].join("; ");

const escapes: Record<string, string> = {
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => escapes[character]);
}

function animationSpans(text: string) {
  return text.split(" ").map((word) => {
    const spans = Array.from(word).map((character) => (
      `<span style="display:inline-block;opacity:0.001;filter:blur(10px);transform:translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)">${escapeHtml(character)}</span>`
    )).join("");
    return `<span style="white-space:${word.length <= 12 ? "nowrap" : "unset"}">${spans}</span>`;
  }).join(" ");
}

function makeContent(side: Side, path: string) {
  const invitation: Invitation = invitations[side];
  const [first, second] = invitation.names;
  const { wedding, reception } = invitation;
  const origin = process.env.NEXT_PUBLIC_SITE_URL
    ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);
  const canonical = origin ? new URL(path, origin).href : path;
  const image = "/wedding/illustrations/cover.webp";
  const receptionDate = reception.date === wedding.date ? "" : `${reception.dateLabel} · `;

  return {
    path,
    relativePath: `.${path}`,
    canonical,
    shareImage: origin ? new URL(image, origin).href : image,
    title: `${first.name} & ${second.name}`,
    description: `${wedding.dateLabel} · ${wedding.venue.name}`,
    firstName: first.name,
    secondName: second.name,
    familyNav: "Families",
    ceremonyNav: "Ceremony",
    bouquetLabel: "Catch the bouquet",
    locality: weddingLocality,
    region: "Kerala",
    month: "December",
    day: wedding.date.slice(8, 10),
    year: wedding.date.slice(0, 4),
    invitationTitle: "You’re warmly invited",
    message: invitation.message,
    familyLabel: "Our families",
    familyTitle: "With our parents’ blessings",
    familyDetails: `${first.name} ${first.parents}. ${second.name} ${second.parents}. With love, ${invitation.hosts}. Contact ${invitation.phones.join(" · ")}.`,
    ceremonyTitle: ceremony.title,
    venueLabel: "Wedding venue",
    venueName: wedding.venue.name,
    venueAddress: wedding.venue.address,
    ceremonyDate: `${wedding.dateLabel} · ${ceremony.malayalamDate}`,
    ceremonyTime: wedding.timeLabel,
    arrival: wedding.note ?? "",
    ceremonyMap: wedding.venue.url,
    ceremonyMapLabel: `View ${wedding.venue.name} on Google Maps`,
    reception: `${reception.title} · ${receptionDate}${reception.timeLabel}${reception.venue ? ` · ${reception.venue.name}, ${reception.venue.address}` : ""}`,
    receptionMap: reception.venue?.url ?? "",
    receptionMapLabel: reception.venue ? `View ${reception.venue.name} on Google Maps` : "",
    countdownTarget: wedding.startsAt,
    countdownDate: `${wedding.dateLabel} · 10:00 am IST`,
    countdownLabel: "Until the wedding",
    countdownComplete: "The wedding day is here.",
    countdownDays: "Days",
    countdownHours: "Hours",
    countdownMinutes: "Minutes",
    countdownSeconds: "Seconds",
    footerDate: wedding.dateLabel,
    footerPlace: wedding.venue.name + ", " + wedding.venue.address,
    otherUrl: side === "groom" ? "/bride" : "",
    otherLabel: "Bride’s side",
  };
}

export async function renderInvitation(side: Side, path: string) {
  const snapshot = await readFile(join(process.cwd(), "reference", "amorette.html"), "utf8");
  const content = makeContent(side, path);
  const escapedContent = Object.fromEntries(Object.entries(content).map(([key, value]) => [key, escapeHtml(value)]));
  const anchorClass = 'class="framer-text framer-styles-preset-119gaip venue-map-link" data-styles-preset="KLzZr1Rea"';
  const substitutions = {
    ...escapedContent,
    contentJson: JSON.stringify(content).replace(/</g, "\\u003c"),
    animatedFirstName: animationSpans(content.firstName),
    animatedSecondName: animationSpans(content.secondName),
    animatedInvitationTitle: animationSpans(content.invitationTitle),
    animatedFamilyTitle: animationSpans(content.familyTitle),
    animatedCeremonyTitle: animationSpans(content.ceremonyTitle),
    arrivalMarkup: content.arrival ? `<br>${escapedContent.arrival}` : "",
    receptionMapMarkup: content.receptionMap
      ? `<br><a ${anchorClass} href="${escapedContent.receptionMap}" target="_blank" rel="noopener">${escapedContent.receptionMapLabel}</a>`
      : "",
    otherLinkMarkup: content.otherUrl
      ? `<br><a class="framer-text framer-styles-preset-119gaip" data-styles-preset="KLzZr1Rea" href="${escapedContent.otherUrl}">${escapedContent.otherLabel}</a>`
      : "",
  };

  const html = snapshot.replaceAll(/\{\{(\w+)\}\}/g, (_match, key: string) => {
    if (!(Object.hasOwn(substitutions, key))) throw new Error(`Unknown invitation field: ${key}`);
    return substitutions[key as keyof typeof substitutions];
  });

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": contentSecurityPolicy,
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
