import type { Metadata } from "next";
import styles from "./card.module.css";

const bride = "Fathima Shehadiya V P";
const groom = "Anas K";
const date = "Sunday, 10 January 2027";
const venue = "Rose Garden Auditorium";
const locality = "Kinassery, Kerala";
const directions = "https://maps.app.goo.gl/BHVC23tHCDQ4tK3z7?g_st=ai";

const cardUrl = "https://shadiya-weds-anas.vercel.app/card";
const title = `Nikah Invitation · ${bride} & ${groom}`;
const description = `Join us on ${date} at ${venue}, ${locality}.`;
const shareImage = {
  url: `${cardUrl}/invite-preview.jpg`,
  width: 900,
  height: 1260,
  alt: `Floral Nikah invitation for ${bride} and ${groom}`,
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: cardUrl },
  icons: { icon: "/_amorette/media/SUT7D3JJSAketkSFAvOi4FMcPU.png" },
  openGraph: { type: "website", url: cardUrl, title, description, images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

export default function WeddingCardPage() {
  return (
    <main className={styles.stage}>
      <article className={styles.card} aria-labelledby="couple-names">
        <div className={styles.frame} aria-hidden="true" />
        <div className={styles.florals} aria-hidden="true" />
        <div className={styles.content}>
          <header className={styles.heading}>
            <p className={styles.blessing} lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
            <div className={styles.ornament} aria-hidden="true"><span>✧</span></div>
            <p className={styles.eyebrow}>Nikah Ceremony</p>
            <h1 className={styles.names} id="couple-names">
              <span>{bride}</span>{" "}
              <span className={styles.ampersand}>&amp;</span>{" "}
              <span>{groom}</span>
            </h1>
          </header>

          <div className={styles.information}>
            <div className={styles.ornament} aria-hidden="true"><span>✧</span></div>
            <dl className={styles.details}>
              <div>
                <dt>Date</dt>
                <dd><time dateTime="2027-01-10">{date}</time></dd>
                <dd className={styles.secondary}>2 Shaban 1448</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd><time dateTime="2027-01-10T12:30:00+05:30">12:30 pm</time> &amp; <time dateTime="2027-01-10T15:00:00+05:30">3:00 pm</time></dd>
              </div>
              <div>
                <dt>Venue</dt>
                <dd>{venue}</dd>
                <dd className={styles.secondary}>{locality}</dd>
              </div>
            </dl>
            <a className={styles.directions} href={directions}>
              View on map <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
    </main>
  );
}
