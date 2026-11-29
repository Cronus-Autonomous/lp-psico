
import { useEffect } from "react";

export default function SectionTracker() {
  useEffect(() => {
    const trackedSections = document.querySelectorAll(
      "[data-track-section]"
    );

    if (!trackedSections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionName = entry.target.dataset.trackSection;

            window.dataLayer = window.dataLayer || [];

            window.dataLayer.push({
              event: "section_view",
              section_name: sectionName,
              page_location: window.location.href,
            });

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    trackedSections.forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
