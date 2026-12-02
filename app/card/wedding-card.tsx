import type { Metadata } from "next";
import { ceremony, invitations, type Invitation, type Side, type Venue } from "../invitations";
import styles from "./card.module.css";

export function cardMetadata(side: Side): Metadata {
  const invitation: Invitation = invitations[side];
  const [first, second] = invitation.names;
  const title = `${first.name} & ${second.name} · ${invitation.label}`;
  const description = `${ceremony.dateLabel} · ${invitation.wedding.venue.name} · ${invitation.reception.title}`;
  const path = `/${side}/card`;
  const hasSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const images = hasSiteUrl
    ? [{ url: `/wedding/card-${side}.jpg`, width: 900, height: 1260, alt: title }]
    : undefined;

  return {
    title,
    description,
    icons: { icon: "/_amorette/media/SUT7D3JJSAketkSFAvOi4FMcPU.png" },
    alternates: hasSiteUrl ? { canonical: path } : undefined,
    openGraph: { type: "website", locale: "en_IN", url: hasSiteUrl ? path : undefined, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

function MapLink({ venue, label }: { venue: Venue; label: string }) {
  return (
    <a className={styles.directions} href={venue.url}>
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

export function WeddingCard({ side }: { side: Side }) {
  const invitation: Invitation = invitations[side];
  const [first, second] = invitation.names;
  const { wedding, reception } = invitation;

  return (
    <main className={styles.stage}>
      <article className={styles.card} aria-labelledby="couple-names">
        <div className={styles.frame} aria-hidden="true" />
        <div className={styles.florals} aria-hidden="true" />
        <div className={styles.content}>
          <header className={styles.heading}>
            <p className={styles.blessing}>You’re warmly invited</p>
            <div className={styles.ornament} aria-hidden="true"><span>✧</span></div>
            <p className={styles.eyebrow}>{invitation.label}</p>
            <h1 className={styles.names} id="couple-names">
              <span>{first.name}</span>{" "}
              <span className={styles.ampersand}>&amp;</span>{" "}
              <span>{second.name}</span>
            </h1>
          </header>

          <div className={styles.information}>
            <div className={styles.ornament} aria-hidden="true"><span>✧</span></div>
            <dl className={styles.details}>
              <div>
                <dt>Date</dt>
                <dd><time dateTime={wedding.date}>{wedding.dateLabel}</time></dd>
                <dd className={styles.secondary}>{ceremony.malayalamDate}</dd>
              </div>
              <div>
                <dt>Ceremony time</dt>
                <dd><time dateTime={wedding.startsAt}>{wedding.timeLabel}</time></dd>
                {wedding.note && <dd className={styles.secondary}>{wedding.note}</dd>}
              </div>
              <div>
                <dt>Wedding venue</dt>
                <dd>{wedding.venue.name}</dd>
                <dd className={styles.secondary}>{wedding.venue.address}</dd>
                <dd className={styles.secondary}>
                  {reception.title} ·{" "}
                  {reception.date !== wedding.date && <><time dateTime={reception.date}>{reception.dateLabel}</time>{" · "}</>}
                  <time dateTime={reception.startsAt}>{reception.timeLabel}</time>
                </dd>
                {reception.venue && <dd className={styles.secondary}>{reception.venue.name}, {reception.venue.address}</dd>}
              </div>
            </dl>
            <div className={styles.mapLinks}>
              <MapLink venue={wedding.venue} label={reception.venue ? "Bride’s home" : "View on map"} />
              {reception.venue && <MapLink venue={reception.venue} label="Royal Avenue" />}
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
