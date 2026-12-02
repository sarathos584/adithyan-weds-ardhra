import { b as useEffect, o as jsx, x as useRef } from "./runtime/react.BgZEIVeh.mjs";

const sectionId = "wedding-countdown";
const initialMarkup = globalThis.document?.getElementById(sectionId)?.innerHTML ?? "";

export function timeRemaining(target, now) {
  const total = Math.max(0, Math.ceil((target - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  };
}

export function WeddingCountdown() {
  const section = useRef(null);

  useEffect(() => {
    const container = section.current;
    const target = Date.parse(container.querySelector("time")?.dateTime ?? "");
    if (!Number.isFinite(target)) return;

    const units = container.querySelectorAll("[data-countdown-unit]");
    const completion = container.querySelector("[data-countdown-complete]");
    let timeout;

    function update() {
      const now = Date.now();
      const remaining = timeRemaining(target, now);
      for (const unit of units) {
        const value = String(remaining[unit.dataset.countdownUnit]).padStart(2, "0");
        if (unit.textContent !== value) unit.textContent = value;
      }

      if (now >= target) {
        completion.hidden = false;
        return;
      }

      timeout = setTimeout(update, (target - now) % 1000 || 1000);
    }

    update();
    return () => clearTimeout(timeout);
  }, []);

  return jsx("section", {
    ref: section,
    id: sectionId,
    className: "wedding-countdown",
    "aria-labelledby": "wedding-countdown-title",
    dangerouslySetInnerHTML: { __html: initialMarkup },
  });
}
