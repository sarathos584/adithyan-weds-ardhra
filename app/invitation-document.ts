import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ceremony, invitations, type Invitation, type Side } from "./invitations";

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
    const characters = /[\u0D00-\u0D7F]/.test(word) ? [word] : Array.from(word);
    const spans = characters.map((character) => (
      `<span style="display:inline-block;opacity:0.001;filter:blur(10px);transform:translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)">${escapeHtml(character)}</span>`
    )).join("");
    return `<span style="white-space:${word.length <= 12 ? "nowrap" : "unset"}">${spans}</span>`;
  }).join(" ");
}

function makeContent(side: Side, path: string) {
  const invitation: Invitation = invitations[side];
  const [first, second] = invitation.names;
  const { wedding, reception } = invitation;
  const otherSide = side === "bride" ? "groom" : "bride";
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
    title: `${first.name} & ${second.name} · ${invitation.label}`,
    description: `${wedding.dateLabel} · ${wedding.venue.name} · ${invitation.label}`,
    firstName: first.name,
    secondName: second.name,
    label: invitation.label,
    familyNav: "കുടുംബം",
    ceremonyNav: "വിവാഹം",
    menu: "മെനു",
    close: "അടയ്ക്കുക",
    bouquetLabel: "പൂച്ചെണ്ട് പിടിക്കുക",
    locality: "കാരലാപൊയിൽ",
    region: "കേരളം",
    month: "ഡിസംബർ",
    day: wedding.date.slice(8, 10),
    year: wedding.date.slice(0, 4),
    invitationTitle: "സ്നേഹപൂർവം ക്ഷണിക്കുന്നു",
    message: invitation.message,
    familyLabel: "ഞങ്ങളുടെ കുടുംബം",
    familyTitle: "മാതാപിതാക്കളുടെ അനുഗ്രഹത്തോടെ",
    familyDetails: `${first.name}, ${first.parents}. ${second.name}, ${second.parents}. സ്നേഹപൂർവം, ${invitation.hosts}. ബന്ധപ്പെടാൻ ${invitation.phones.join(" · ")}.`,
    ceremonyTitle: ceremony.title,
    venueLabel: "വിവാഹവേദി",
    venueName: wedding.venue.name,
    venueAddress: wedding.venue.address,
    ceremonyDate: `${wedding.dateLabel} · ${ceremony.malayalamDate}`,
    ceremonyTime: wedding.timeLabel,
    arrival: wedding.note ?? "",
    ceremonyMap: wedding.venue.url,
    ceremonyMapLabel: `${wedding.venue.name} മാപ്പിൽ കാണുക`,
    reception: `${reception.title} · ${receptionDate}${reception.timeLabel}${reception.venue ? ` · ${reception.venue.name}, ${reception.venue.address}` : ""}`,
    receptionMap: reception.venue?.url ?? "",
    receptionMapLabel: reception.venue ? `${reception.venue.name} മാപ്പിൽ കാണുക` : "",
    countdownTarget: wedding.startsAt,
    countdownDate: `${wedding.dateLabel} · രാവിലെ 10 മണി`,
    countdownLabel: "വിവാഹത്തിലേക്ക് ഇനി",
    countdownComplete: "വിവാഹദിനം വന്നെത്തി.",
    countdownDays: "ദിവസം",
    countdownHours: "മണിക്കൂർ",
    countdownMinutes: "മിനിറ്റ്",
    countdownSeconds: "സെക്കൻഡ്",
    footerDate: wedding.dateLabel,
    footerPlace: wedding.venue.name + ", " + wedding.venue.address,
    cardUrl: `/${side}/card`,
    cardLabel: "ഡിജിറ്റൽ കാർഡ്",
    otherUrl: `/${otherSide}`,
    otherLabel: invitations[otherSide].label,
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
