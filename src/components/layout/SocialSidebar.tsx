"use client";

import React from "react";

interface SocialItem {
  id: string;
  name: string;
  label: string;
  /**
   * Replace each empty string with the official RoomLifter profile URL.
   * When populated, links open safely in a new tab.
   */
  url: string;
  icon: React.ReactNode;
}

const SOCIAL_ITEMS: SocialItem[] = [
  {
    id: "facebook",
    name: "Facebook",
    label: "FACEBOOK",
    url: "", // TODO: Add official RoomLifter Facebook URL
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M13.5 21v-8.1h2.7l.4-3.1h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.6V3.5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.6v3.1h2.7V21h3.2z" />
      </svg>
    ),
  },
  {
    id: "youtube",
    name: "YouTube",
    label: "YOUTUBE",
    url: "", // TODO: Add official RoomLifter YouTube URL
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
      </svg>
    ),
  },
  {
    id: "google",
    name: "Google",
    label: "GOOGLE",
    url: "", // TODO: Add official RoomLifter Google Business URL
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.21-.92 2.24-1.96 2.93v2.43h3.17c1.86-1.71 2.93-4.23 2.93-7.24 0-.37-.03-.74-.1-1.1h-.13zm-9.18 9.35c2.65 0 4.87-.88 6.49-2.38l-3.17-2.43c-.88.59-2.01.94-3.32.94-2.55 0-4.71-1.72-5.48-4.03H3.42v2.53a9.8 9.8 0 0 0 8.75 5.37zm-5.48-7.9a5.88 5.88 0 0 1 0-3.75V6.27H3.42a9.8 9.8 0 0 0 0 8.81l3.27-2.53zm5.48-5.13c1.44 0 2.73.5 3.75 1.47l2.81-2.81C17.03 4.5 14.81 3.55 12.17 3.55a9.8 9.8 0 0 0-8.75 5.37l3.27 2.53c.77-2.31 2.93-4.03 5.48-4.03z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    name: "Instagram",
    label: "INSTAGRAM",
    url: "", // TODO: Add official RoomLifter Instagram URL
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1zm0 1.8c-3.1 0-3.5 0-4.7.1-.9 0-1.4.2-1.8.3-.5.2-.8.4-1.1.7-.3.3-.6.7-.7 1.1-.1.3-.3.9-.3 1.8-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c0 .9.2 1.4.3 1.8.2.5.4.8.7 1.1.3.3.7.6 1.1.7.3.1.9.3 1.8.3 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c.9 0 1.4-.2 1.8-.3.5-.2.8-.4 1.1-.7.3-.3.6-.7.7-1.1.1-.3.3-.9.3-1.8.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c0-.9-.2-1.4-.3-1.8-.2-.5-.4-.8-.7-1.1-.3-.3-.7-.6-1.1-.7-.3-.1-.9-.3-1.8-.3-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm6.4-2a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    label: "CONNECT",
    url: "", // TODO: Add official RoomLifter LinkedIn URL
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M6.9 8.6v11H3.4v-11h3.5zM5.2 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm15.4 9.7v6.4h-3.5v-5.9c0-1.5-.5-2.5-1.9-2.5-1 0-1.6.7-1.9 1.4-.1.2-.1.6-.1.9v6.1H9.7v-11h3.4v1.5c.5-.7 1.3-1.7 3.2-1.7 2.4 0 4.3 1.5 4.3 4.8z" />
      </svg>
    ),
  },
];

export function SocialSidebar() {
  return (
    <aside
      aria-label="RoomLifter Social Media Links"
      className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-1.5 sm:flex"
    >
      {SOCIAL_ITEMS.map((item) => {
        const hasUrl = Boolean(item.url);

        const content = (
          <>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105 group-focus-visible:scale-105">
              {item.icon}
            </span>
            <span className="whitespace-nowrap pr-4 text-[11px] font-bold tracking-[0.14em] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              {item.label}
            </span>
          </>
        );

        const sharedClassName =
          "group flex h-11 w-11 items-center overflow-hidden rounded-l-full border border-r-0 border-[#0E2D5E]/15 bg-[#12558B] text-white shadow-md transition-all duration-300 ease-out hover:w-36 hover:bg-[#0E2D5E] focus-visible:w-36 focus-visible:bg-[#0E2D5E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3B639] dark:border-white/15 dark:bg-[#0E2D5E] dark:text-[#F3B639] dark:hover:bg-[#12558B] dark:hover:text-white dark:focus-visible:bg-[#12558B] dark:focus-visible:text-white";

        if (hasUrl) {
          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.name} — ${item.label}`}
              title={`${item.name}`}
              className={sharedClassName}
            >
              {content}
            </a>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            aria-label={`${item.name} (Profile URL pending configuration)`}
            title={`${item.name} — add official profile URL in SocialSidebar.tsx`}
            className={`${sharedClassName} cursor-default`}
          >
            {content}
          </button>
        );
      })}
    </aside>
  );
}
