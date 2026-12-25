"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "rl_new_year_2027_dismissed";

export function NewYearPromoPopup() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const dismissed = sessionStorage.getItem(STORAGE_KEY);
      if (!dismissed) {
        setIsOpen(true);
      }
    } catch {
      setIsOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const handlePosterClick = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  const handleReopen = () => {
    setIsOpen(true);
  };

  if (!mounted) return null;

  return (
    <>
      {/* Fullscreen New Year 2027 Promotional Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="RoomLifter New Year 2027 Special Offer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={handleClose}
        >
          {/* Animated Fireworks in all 4 corners (staggered) BEHIND poster, ABOVE dark overlay */}
          <img
            src="/promo/firework-2.png"
            alt=""
            aria-hidden="true"
            style={{ animationDelay: "0s" }}
            className="animate-rl-firework-burst pointer-events-none absolute -left-10 -top-10 z-[101] h-72 w-72 select-none object-contain mix-blend-screen sm:-left-8 sm:-top-8 sm:h-96 sm:w-96 lg:-left-10 lg:-top-10 lg:h-[32rem] lg:w-[32rem]"
          />
          <img
            src="/promo/firework-2.png"
            alt=""
            aria-hidden="true"
            style={{ animationDelay: "0.8s" }}
            className="animate-rl-firework-burst pointer-events-none absolute -right-8 -top-4 z-[101] h-52 w-52 select-none object-contain mix-blend-screen sm:right-2 sm:top-2 sm:h-72 sm:w-72 lg:right-6 lg:top-2 lg:h-80 lg:w-80"
          />
          <img
            src="/promo/firework-2.png"
            alt=""
            aria-hidden="true"
            style={{ animationDelay: "1.6s" }}
            className="animate-rl-firework-burst pointer-events-none absolute -bottom-8 -left-8 z-[101] h-52 w-52 select-none object-contain mix-blend-screen sm:bottom-6 sm:left-2 sm:h-72 sm:w-72 lg:bottom-8 lg:left-6 lg:h-80 lg:w-80"
          />
          <img
            src="/promo/firework-2.png"
            alt=""
            aria-hidden="true"
            style={{ animationDelay: "2.4s" }}
            className="animate-rl-firework-burst pointer-events-none absolute -bottom-16 -right-4 z-[101] h-72 w-72 select-none object-contain mix-blend-screen sm:-bottom-16 sm:right-2 sm:h-96 sm:w-96 lg:-bottom-20 lg:right-2 lg:h-[30rem] lg:w-[30rem]"
          />

          {/* Centered Poster Container */}
          <div
            className="animate-rl-promo-in relative z-[102] w-full max-w-[920px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Glacial Crystal X Close Button (no circle background) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
              }}
              aria-label="Close promotional offer"
              className="absolute -right-3 -top-3 z-[103] flex h-11 w-11 items-center justify-center bg-transparent p-0 transition duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3B639] sm:-right-5 sm:-top-5 sm:h-12 sm:w-12"
            >
              <img
                src="/promo/close-crystal-x.png"
                alt="Close"
                className="h-full w-full object-contain drop-shadow-[0_2px_8px_rgba(56,189,248,0.65)]"
              />
            </button>

            {/* Clickable Poster -> Existing Pricing Page */}
            <Link
              href="/pricing"
              onClick={handlePosterClick}
              aria-label="Explore RoomLifter New Year 2027 Special Offer pricing"
              className="block overflow-hidden rounded-2xl shadow-[0_24px_70px_rgba(0,0,0,0.65)] ring-1 ring-[#F3B639]/30 transition duration-200 hover:ring-[#F3B639]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3B639]"
            >
              <img
                src="/promo/new-year-poster.jpg"
                alt="RoomLifter Happy New Year 2027 Special Offer — Up to 70% Off"
                className="block h-auto max-h-[85vh] w-full object-contain"
              />
            </Link>
          </div>
        </div>
      )}

      {/* Floating Bottom-Right Gift Sack Icon (shown after dismissal) */}
      {!isOpen && (
        <div className="fixed bottom-5 right-5 z-[90] sm:bottom-7 sm:right-7">
          <div className="group relative flex items-center justify-center">
            {/* Tooltip */}
            <span
              role="tooltip"
              className="pointer-events-none absolute -top-12 right-0 whitespace-nowrap rounded-lg bg-[#0E2D5E] px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-[#F3B639] dark:text-[#0E2D5E]"
            >
              New Year Special Offer
            </span>

            {/* Fireworks positioned OUTSIDE the gift bag */}
            <img
              src="/promo/firework-2.png"
              alt=""
              aria-hidden="true"
              style={{ animationDelay: "0s" }}
              className="animate-rl-firework-burst pointer-events-none absolute -left-14 -top-12 z-0 h-20 w-20 select-none object-contain dark:mix-blend-screen sm:-left-16 sm:-top-14 sm:h-24 sm:w-24"
            />
            <div className="pointer-events-none absolute -top-16 left-1/2 z-0 h-16 w-16 -translate-x-1/2 sm:-top-20 sm:h-20 sm:w-20">
              <img
                src="/promo/firework-2.png"
                alt=""
                aria-hidden="true"
                style={{ animationDelay: "0.6s" }}
                className="animate-rl-firework-burst h-full w-full select-none object-contain dark:mix-blend-screen"
              />
            </div>
            <img
              src="/promo/firework-2.png"
              alt=""
              aria-hidden="true"
              style={{ animationDelay: "1.2s" }}
              className="animate-rl-firework-burst pointer-events-none absolute -right-10 -top-14 z-0 h-16 w-16 select-none object-contain dark:mix-blend-screen sm:-right-10 sm:-top-16 sm:h-20 sm:w-20"
            />
            <img
              src="/promo/firework-2.png"
              alt=""
              aria-hidden="true"
              style={{ animationDelay: "2.1s" }}
              className="animate-rl-firework-burst pointer-events-none absolute -bottom-6 -left-14 z-0 h-16 w-16 select-none object-contain dark:mix-blend-screen sm:-left-16 sm:h-20 sm:w-20"
            />

            {/* Floating Gift Button */}
            <button
              type="button"
              onClick={handleReopen}
              aria-label="Open New Year Special Offer"
              title="New Year Special Offer"
              className="animate-rl-promo-float relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#0E2D5E]/15 p-1 shadow-[0_0_26px_rgba(243,182,57,0.7)] ring-2 ring-[#F3B639]/65 backdrop-blur-xs transition duration-200 hover:scale-105 hover:shadow-[0_0_34px_rgba(243,182,57,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3B639] sm:h-24 sm:w-24"
            >
              <img
                src="/promo/gift-sack.png"
                alt="New Year 2027 Special Offer"
                className="h-full w-full object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]"
              />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
