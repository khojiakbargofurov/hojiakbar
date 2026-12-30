import Image from "next/image";
import { profile, type Language } from "@/content";

function Orbit({ arc }: { arc: string }) {
  return (
    <g className="orbit" fill="none" stroke="currentColor">
      <path d={arc} opacity=".48" />
      <path
        className="orbit-dot"
        d={arc}
        pathLength="100"
        strokeDasharray="0 200"
        strokeLinecap="round"
        strokeWidth="8"
        opacity="0"
      />
    </g>
  );
}

export function Portrait({ lang }: { lang: Language }) {
  const fitted = profile.portrait === "/images/hojiakbar-studio.webp";
  return (
    <div className="portrait">
      <div className="gridlines" />
      <svg viewBox="0 0 700 700" className="diagram" aria-hidden="true">
        <defs>
          <clipPath id="portrait-outline" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.00079745)"
              d="M0 1254V1170Q36 1029 161 951L366 835 413 742 449 731 444 661 431 624Q374 640 351 505Q347 463 378 467Q320 300 414 211Q552 65 729 126Q900 214 869 431L854 474Q909 470 846 609Q840 635 815 635L776 711 770 773 836 860 1029 956Q1180 1033 1201 1254Z"
            />
          </clipPath>
        </defs>
        <g fill="none" stroke="currentColor">
          <circle cx="355" cy="337" r="269" opacity=".31" />
          <Orbit arc="M18 537A363 112 -23 0 1 686 253" />
          <circle
            cx="355"
            cy="337"
            r="284"
            strokeDasharray="1 8"
            opacity=".56"
            strokeWidth="2"
          />
          <circle cx="355" cy="337" r="214" opacity=".12" />
          <path d="M355 0V636M26 337H690" opacity=".17" strokeDasharray="4 7" />
          <path
            d="M91 127h16m-8-8v16M640 400h18m-9-9v18M541 57h12m-6-6v12M62 384h12m-6-6v12"
            opacity=".75"
            strokeWidth="1.4"
          />
        </g>
        <g fill="var(--accent)">
          <circle cx="142" cy="173" r="4" />
          <circle cx="612" cy="258" r="4" />
          <circle cx="95" cy="406" r="3" />
        </g>
      </svg>
      <div className={fitted ? "photo fitted" : "photo"}>
        <Image
          src={profile.portrait}
          alt={profile.portraitAlt[lang]}
          width={1254}
          height={1254}
          sizes="(max-width: 680px) 100vw, (max-width: 1340px) 50vw, 670px"
          preload
        />
      </div>
      <svg viewBox="0 0 700 700" className="diagram front" aria-hidden="true">
        <Orbit arc="M686 253A363 112 -23 0 1 18 537" />
        <circle
          className="orbit-stop"
          cx="686"
          cy="253"
          r="4"
          fill="currentColor"
        />
      </svg>
      <div className="signature" aria-hidden="true">
        {profile.signature}
        <span>.</span>
      </div>
    </div>
  );
}
