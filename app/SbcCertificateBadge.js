"use client";

import { useEffect, useId, useState } from "react";
import {
  SBC_AUTH_NUMBER,
  SBC_CERT_IMAGE,
  SBC_CERT_PDF,
  SBC_EXPIRES,
  SBC_FREELANCE_DOC,
  SBC_ISSUED,
  sbcCopy,
  sbcVerifyHref,
} from "@/lib/sbc-certificate";

export default function SbcCertificateBadge({ lang, compact = false, variant = "hero" }) {
  const t = sbcCopy(lang);
  const verifyHref = sbcVerifyHref(lang);
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const className = [
    "sbc-hero-badge",
    compact ? "sbc-badge-compact" : "",
    variant === "page" ? "sbc-badge-page" : "",
  ].filter(Boolean).join(" ");

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className={className}>
        <button type="button" className="sbc-hero-thumb" onClick={() => setOpen(true)} aria-label={t.view}>
          <img src={SBC_CERT_IMAGE} alt="" width="2200" height="1640" />
        </button>
        <div className="sbc-hero-copy">
          <p className="sbc-hero-kicker">
            <span className="sbc-hero-check" aria-hidden="true">✓</span>
            {t.kicker}
          </p>
          <p className="sbc-hero-meta">
            {compact ? (
              <>
                {t.numberLabel}{" "}
                <b dir="ltr">{SBC_AUTH_NUMBER}</b>
              </>
            ) : (
              <>
                {t.type} {t.numberLabel}{" "}
                <b dir="ltr">{SBC_AUTH_NUMBER}</b>
                <span className="sbc-hero-dot" aria-hidden="true">·</span>
                <span>{t.status}</span>
              </>
            )}
          </p>
          <p className="sbc-hero-links">
            <a href={verifyHref} target="_blank" rel="noopener noreferrer">
              {t.verify}
            </a>
            <button type="button" onClick={() => setOpen(true)}>
              {t.view}
            </button>
          </p>
        </div>
      </div>

      {open && (
        <div className="sbc-lightbox" role="dialog" aria-modal="true" aria-labelledby={titleId} onClick={() => setOpen(false)}>
          <div className="sbc-lightbox-in" onClick={(e) => e.stopPropagation()}>
            <div className="sbc-lightbox-bar">
              <div>
                <h2 id={titleId}>{t.type}</h2>
                <p>
                  {t.numberLabel} <b dir="ltr">{SBC_AUTH_NUMBER}</b>
                  <span className="sbc-hero-dot" aria-hidden="true">·</span>
                  {t.issued} {SBC_ISSUED}
                  <span className="sbc-hero-dot" aria-hidden="true">·</span>
                  {t.expires} {SBC_EXPIRES}
                  <span className="sbc-hero-dot" aria-hidden="true">·</span>
                  {t.basedOn} <b dir="ltr">{SBC_FREELANCE_DOC}</b>
                </p>
              </div>
              <div className="sbc-lightbox-actions">
                <a href={verifyHref} target="_blank" rel="noopener noreferrer">{t.verify}</a>
                <a href={SBC_CERT_PDF} target="_blank" rel="noopener noreferrer" download>{t.download}</a>
                <button type="button" className="sbc-lightbox-close" onClick={() => setOpen(false)}>
                  {t.close}
                </button>
              </div>
            </div>
            <div className="sbc-lightbox-img">
              <img src={SBC_CERT_IMAGE} alt={t.alt} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
