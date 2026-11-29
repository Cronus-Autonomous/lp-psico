
import { CHECKOUT_URL } from "@/data/vital";

export default function CtaButton({
  children,
  sub,
  className = "",
  trackingId = "cta",
  trackingSection = "unknown",
}) {
  function handleClick() {
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: "click_cta",
      button_name: trackingId,
      button_text:
        typeof children === "string" ? children.trim() : trackingId,
      section: trackingSection,
      destination: "checkout",
    });
  }

  return (
    <a
      className={`btn ${className}`.trim()}
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
    >
      {children}
      {sub ? <small>{sub}</small> : null}
    </a>
  );
}
