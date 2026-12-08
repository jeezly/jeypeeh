import { ASSETS } from "../../data/assets.js";

// Use the same original artwork as the header, switching with the active theme.
export default function BrandMark({ music = false, className = "", label = "Jeypeeh" }) {
  return (
    <span className={`jp-brand-mark ${music ? "jp-brand-mark-music" : ""} ${className}`} role="img" aria-label={label}>
      <img src={ASSETS.brandOnLight} alt="" className="theme-logo-light" loading="lazy" decoding="async" />
      <img src={ASSETS.brandOnDark} alt="" className="theme-logo-skull" loading="lazy" decoding="async" />
      {music && <svg className="jp-brand-note" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 5v8h3V5m3 0v8h3V5M9 13v6m6-6v6"/></svg>}
    </span>
  );
}
