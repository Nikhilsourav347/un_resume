import React from "react";

export function Star({ className = "", ...props }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="m50 0 9 33L85 15 67 41l33 9-33 9 18 26-26-18-9 33-9-33-26 18 18-26L0 50l33-9L15 15l26 18Z" />
    </svg>
  );
}
export function HumanArt({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 560 570"
      role="img"
      aria-label="Original abstract human collage in yellow, lavender, red and blue"
    >
      <defs>
        <pattern
          id="artdots"
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.2" fill="#161616" />
        </pattern>
        <pattern
          id="artgrid"
          width="29"
          height="29"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M29 0H0V29"
            fill="none"
            stroke="#2541E8"
            strokeWidth=".8"
            opacity=".3"
          />
        </pattern>
      </defs>
      <path fill="#F5F0E6" d="M40 28 500 13 528 521 67 544Z" />
      <path fill="url(#artgrid)" d="M40 28 500 13 528 521 67 544Z" />
      <circle cx="380" cy="170" r="115" fill="#F04438" />
      <circle cx="375" cy="171" r="83" fill="url(#artdots)" />
      <path
        d="M136 512V247C136 151 200 89 283 89s138 66 138 158v265Z"
        fill="#B9A7F5"
        stroke="#161616"
        strokeWidth="3"
      />
      <path d="M136 317V244c0-94 62-155 147-155v228Z" fill="#F9E27D" />
      <path
        d="M283 88v229l-39 28 39 14"
        fill="#F04438"
        stroke="#161616"
        strokeWidth="3"
      />
      <path
        d="M180 249q49-57 98 0-49 55-98 0"
        fill="#FFFCF5"
        stroke="#161616"
        strokeWidth="3"
      />
      <circle cx="231" cy="247" r="23" fill="#2541E8" />
      <circle cx="233" cy="246" r="10" fill="#161616" />
      <path
        d="M310 247q32-46 70 0"
        fill="none"
        stroke="#161616"
        strokeWidth="7"
      />
      <path d="M210 391q75 92 145-5Z" fill="#151B35" />
      <path d="m220 393 126-5-12 22-97 4Z" fill="#FFFCF5" />
      <path d="M136 460h285v51H136Z" fill="url(#artdots)" />
      <path
        d="m96 101 14 33 36 3-28 23 9 35-31-19-30 19 9-35-28-23 36-3Z"
        fill="#2541E8"
      />
      <path
        d="m405 375 45-19 46 51-37 43Z"
        fill="#F9E27D"
        stroke="#161616"
        strokeWidth="2"
      />
      <path
        d="m434 391 18 25 22-23"
        fill="none"
        stroke="#161616"
        strokeWidth="3"
      />
      <path
        d="M25 405h64m-32-32v64M460 49h50m-25-25v50"
        stroke="#161616"
        strokeWidth="2"
      />
      <text
        x="75"
        y="533"
        fontFamily="monospace"
        fontSize="10"
        fill="#161616"
        transform="rotate(-2 75 533)"
      >
        FIG. 01 — A HUMAN, IN MANY PIECES.
      </text>
    </svg>
  );
}
export function EyeArt() {
  return (
    <svg
      viewBox="0 0 480 430"
      role="img"
      aria-label="An abstract eye looking at the world differently"
    >
      <path d="M70 320 140 60l210 260Z" fill="#F04438" />
      <circle cx="275" cy="200" r="142" fill="#B9A7F5" />
      <path
        d="M77 225q180-180 341 0-170 173-341 0"
        fill="#FFFCF5"
        stroke="#161616"
        strokeWidth="3"
      />
      <circle cx="250" cy="223" r="79" fill="#2541E8" />
      <circle cx="250" cy="223" r="35" fill="#161616" />
      <circle cx="268" cy="205" r="11" fill="#FFFCF5" />
      <path
        d="m105 139-19-30m66 8-9-36m50 18V64m-43 252-9 31m68-20v38m55-37 11 33"
        stroke="#161616"
        strokeWidth="3"
      />
      <path
        d="m370 317 9 23 25-3-18 18 9 23-23-12-18 18 3-25-23-12 25-3Z"
        fill="#184D47"
      />
    </svg>
  );
}
export function MaskArt({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 500 570"
      role="img"
      aria-label="Original spider-inspired mask and geometric web illustration"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1" opacity=".5">
        {[100, 150, 200, 250].map((r) => (
          <ellipse key={r} cx="250" cy="280" rx={r * 0.8} ry={r} />
        ))}
        <path d="M250 0v570M0 280h500M40 10l420 540M460 10 40 550M0 130l500 300M0 430 500 130" />
      </g>
      <path
        d="M250 61c-104 0-158 72-158 190 0 145 78 253 158 253s158-108 158-253c0-118-54-190-158-190Z"
        fill="#F04438"
        stroke="#151B35"
        strokeWidth="6"
      />
      <g fill="none" stroke="#151B35" strokeWidth="2.5">
        <path d="M250 61v443M95 218l155 62 154-62M102 326l148-46 148 46M147 112l103 168 103-168M137 420l113-140 113 140" />
        <path d="M160 95q90 55 180 0M112 153q137 88 276 0M95 208q155 110 309 0M94 312q155 75 311 0M108 373q140 73 285 0M139 431q111 60 222 0" />
      </g>
      <path
        d="m125 205 103 76c-45 75-91 43-103-76Zm250 0-103 76c45 75 91 43 103-76Z"
        fill="#FFFCF5"
        stroke="#151B35"
        strokeWidth="10"
      />
    </svg>
  );
}
export function Vinyl({ className = "" }) {
  return (
    <div className={`vinyl ${className}`} aria-hidden="true">
      <div className="vinyl-label">
        <Star />
        <span>
          SIDE A<br />
          THE FEELING
        </span>
      </div>
    </div>
  );
}
export function MovieArt({ movie, index }) {
  return movie.artwork ? (
    <img
      src={movie.artwork}
      alt={`${movie.title} poster`}
      crossOrigin="anonymous"
    />
  ) : (
    <div
      className={`movie-art ${movie.style}`}
      role="img"
      aria-label={`Original abstract placeholder for ${movie.title}; not official film artwork`}
    >
      <span className="poster-edition">
        THE PERSONAL CINEMA COLLECTION / 0{index + 1}
      </span>
      <div className="poster-graphic" aria-hidden="true">
        {movie.style === "fight" ? (
          <>
            <i />
            <i />
            <i />
          </>
        ) : movie.style === "gone" ? (
          <>
            <span />
            <span />
          </>
        ) : movie.style === "baththa" ? (
          <Star />
        ) : movie.style === "spiderverse" ? (
          <>
            <Star />
            <div className="portal" />
          </>
        ) : (
          <>
            <i />
            <i />
            <i />
            <i />
          </>
        )}
      </div>
      <strong>{movie.title}</strong>
      <span className="poster-year">
        {movie.year} <span>AN ABSTRACT STUDY</span>
      </span>
    </div>
  );
}
export function ArtistArt({ artist, index }) {
  return (
    <div className={`artist-art ${artist.image ? "has-photo" : ""}`}>
      {artist.image ? (
        <img
          src={artist.image}
          alt={`${artist.name} photograph`}
          width="600"
          height="600"
          style={{ objectPosition: artist.photoPosition }}
        />
      ) : (
        <Star />
      )}
      <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      <small aria-hidden="true">
        {
          ["SOFT / LOUD", "AFTER / DARK", "NEW / FREQUENCIES", "SOUL / NOTES"][
            index
          ]
        }
      </small>
    </div>
  );
}
export function PhotoCredits({ magazine = false }) {
  return (
    <p className={magazine ? "mag-photo-credits" : "photo-credits"}>
      Photos: Raph_PH — CC BY 4.0; Brian Ziff &amp; Labuwiki — CC BY-SA 4.0. Sai
      Abhyankkar: All About Music.{" "}
      <a href="./artwork-credits.html" target="_blank" rel="noreferrer">
        Sources &amp; image credits ↗
      </a>
    </p>
  );
}
