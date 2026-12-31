"use client";

import { useEffect, useState } from "react";

export default function OfferSticky({ href, children }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const onScroll = () => setOn(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!on) return null;
  return (
    <div className="of-sticky">
      <a className="of-btn of-btn-gold of-btn-lg" href={href} target="_blank" rel="noopener noreferrer" aria-label="اطلب الباقة عبر واتساب">
        {children}
      </a>
    </div>
  );
}
