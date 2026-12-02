import { MobileMenu } from "../mobile-menu";
import { RsvpForm } from "../rsvp-form";
import { wedding } from "../wedding";

const { firstName, secondName, initials, date, location, venue, address, directions, schedule, replyBy, questions } = wedding;

const navigation = [
  { href: "#invitation", label: "Invitation" },
  { href: "#story", label: "Our story" },
  { href: "#details", label: "Ceremony" },
  { href: "#schedule", label: "Schedule" },
  { href: "#questions", label: "Questions" },
] as const;

const photos = {
  portrait: {
    widths: [460, 760, 1040],
    width: 1800,
    height: 2705,
    alt: "",
  },
  cover: {
    widths: [540, 900, 1440],
    width: 1800,
    height: 2329,
    alt: "A couple walking along a country lane at dusk",
  },
  garden: {
    widths: [540, 900, 1440],
    width: 1800,
    height: 2700,
    alt: "Cypress trees and stone terraces in an Italian villa garden",
  },
} as const;

function Photo({ name, sizes, priority = false }: {
  name: keyof typeof photos;
  sizes: string;
  priority?: boolean;
}) {
  const { widths, width, height, alt } = photos[name];
  const sourceList = (format: "avif" | "webp") =>
    widths.map((size) => `/images/${name}-${size}.${format} ${size}w`).join(", ");

  return (
    <picture>
      <source type="image/avif" srcSet={sourceList("avif")} sizes={sizes} />
      <img
        src={`/images/${name}-${widths[1]}.webp`}
        srcSet={sourceList("webp")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? undefined : "lazy"}
        decoding={priority ? undefined : "async"}
      />
    </picture>
  );
}

function Monogram() {
  return (
    <span className="monogram" aria-hidden="true">
      {initials[0]} <i>&amp;</i> {initials[1]}
    </span>
  );
}

function Ornament() {
  return <span className="ornament" aria-hidden="true"><i /></span>;
}

export default function Invitation() {
  return (
    <>
      <a className="skip-link" href="#invitation">Skip to the invitation</a>
      <header className="site-header">
        <MobileMenu links={navigation} />
        <nav className="desktop-nav start-nav" aria-label="Invitation">
          {navigation.slice(0, 2).map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="brand" href="#top" aria-label={`${firstName} and ${secondName}, top`}>
          <Monogram />
        </a>
        <nav className="desktop-nav end-nav" aria-label="Wedding details">
          {navigation.slice(2).map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="header-rsvp" href="#rsvp">RSVP</a>
      </header>

      <main>
        <section className="hero" aria-labelledby="couple-names">
          <div className="hero-sheet">
            <span className="botanical botanical-start" aria-hidden="true" />
            <span className="botanical botanical-end" aria-hidden="true" />
            <div className="portrait-mat">
              <div className="portrait-image">
                <Photo name="portrait" sizes="(min-width: 1040px) 340px, (min-width: 760px) 32vw, 59vw" priority />
              </div>
            </div>
            <div className="hero-copy">
              <p className="eyebrow">Together with their families</p>
              <h1 id="couple-names">
                <span>{firstName}</span>{" "}
                <span><i>&amp;</i> {secondName}</span>
              </h1>
              <Ornament />
              <div className="hero-when">
                <p className="hero-date"><time dateTime={date.iso}>{date.label}</time></p>
                <p className="hero-location">{location}</p>
              </div>
              <a className="hero-rsvp text-link" href="#rsvp">Kindly RSVP</a>
            </div>
          </div>
        </section>

        <section id="invitation" className="letter section-pad" aria-labelledby="invitation-title" tabIndex={-1}>
          <Ornament />
          <h2 id="invitation-title">You’re <i>invited.</i></h2>
          <p>We’d love you to join us by the lake as we exchange our vows, share a long dinner, and dance into the evening with the people we love.</p>
          <p className="signature">With love, {firstName} &amp; {secondName}</p>
        </section>

        <section id="story" className="story section-pad" aria-labelledby="story-title" tabIndex={-1}>
          <div className="story-copy">
            <p className="eyebrow">Our story</p>
            <h2 id="story-title">A weekend that <i>never ended.</i></h2>
            <p>We met on a weekend by the lake. Coffee turned into a walk, the walk turned into dinner, and when it was time to go home, we were already making plans to come back.</p>
          </div>
          <figure className="story-photo">
            <Photo name="cover" sizes="(min-width: 900px) 36vw, 90vw" />
          </figure>
        </section>

        <section id="details" className="celebration section-pad" aria-labelledby="details-title" tabIndex={-1}>
          <figure className="garden-photo">
            <Photo name="garden" sizes="(min-width: 900px) 44vw, 90vw" />
          </figure>
          <div className="details-copy">
            <p className="eyebrow">Ceremony &amp; reception</p>
            <h2 id="details-title">{venue}</h2>
            <p>Join us for an outdoor ceremony in the garden, followed by drinks, dinner and dancing on the terrace.</p>
            <p className="venue-address">{address}</p>
            <a className="text-link" href={directions}>Get directions</a>
          </div>
        </section>

        <section id="schedule" className="day section-pad" aria-labelledby="schedule-title" tabIndex={-1}>
          <div className="day-header">
            <Ornament />
            <h2 id="schedule-title">Order of <i>the day</i></h2>
            <p><time dateTime={date.iso}>{date.label}</time></p>
          </div>
          <ol className="schedule" aria-label="Wedding schedule">
            {schedule.map((event) => (
              <li key={event.time}>
                <time dateTime={event.time}>{event.label}</time>
                <div><h3>{event.name}</h3><p>{event.detail}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section id="questions" className="questions section-pad" aria-labelledby="questions-title" tabIndex={-1}>
          <h2 id="questions-title">Guest <i>questions</i></h2>
          <div className="question-list">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="rsvp" className="rsvp section-pad" aria-labelledby="rsvp-title" tabIndex={-1}>
          <div className="rsvp-wrap">
            <div>
              <Ornament />
              <h2 id="rsvp-title">Will you <i>join us?</i></h2>
              <p>Please reply by <time dateTime={replyBy.iso}>{replyBy.label}</time>.</p>
            </div>
            <RsvpForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#top" aria-label="Back to top"><Monogram /></a>
        <p><time dateTime={date.iso}>{date.short}</time> <span aria-hidden="true">·</span> {location}</p>
      </footer>
    </>
  );
}
