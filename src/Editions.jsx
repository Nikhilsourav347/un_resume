import React from "react";
import { story as s } from "./content";
import { HumanArt, Star, MaskArt, MovieArt, PhotoCredits } from "./Art";
import { ChoiceQuote } from "./Typography";

function EditionBar({ label = s.edition }) {
  return (
    <div className="edition-bar">
      <span>BEYOND THE RESUME</span>
      <span>{label}</span>
      <span>{s.volume}</span>
    </div>
  );
}
function Name() {
  return (
    <h1>
      {s.name.split(" ").slice(0, -1).join(" ")}
      <br />
      <span>{s.name.split(" ").at(-1)}.</span>
    </h1>
  );
}
function IdentityPoster() {
  return (
    <article id="edition-identity" className="edition identity-poster">
      <div className="ip-cover blue">
        <EditionBar />
        <Name />
        <HumanArt />
        <p>
          A curious mind. A creative soul.
          <br />
          An unfinished story.
        </p>
        <span className="hand">100% human. Still becoming.</span>
      </div>
      <div className="ip-turning red">
        <span className="eyebrow">THE TURNING POINT</span>
        <blockquote>“{s.turningQuote}”</blockquote>
      </div>
      <div className="ip-collection">
        <p className="ip-intro">{s.introduction[0]}</p>
        <div className="ip-columns">
          <div>
            <h2>THE STORIES.</h2>
            {s.movies.map((m, i) => (
              <p key={m.title}>
                <span>0{i + 1}</span>
                {m.title} <small>({m.year})</small>
              </p>
            ))}
          </div>
          <div>
            <h2>THE SOUNDS.</h2>
            {s.artists.map((a) => (
              <p key={a.name}>{a.name}</p>
            ))}
            <h3>ON REPEAT</h3>
            <p className="ip-songs">
              {s.tracks
                .filter((track) => !track.kind)
                .map((track) => track.title)
                .join(" · ")}
              <br />
              {s.tracks
                .filter((track) => track.kind)
                .map((track) => track.title)
                .join(" & ")}{" "}
              — favorite soundtracks
            </p>
          </div>
        </div>
      </div>
      <div className="ip-philosophy navy">
        <h2>BEYOND THE MASK.</h2>
        <p>
          {s.maskReflection[0]} {s.maskReflection[5]}
        </p>
        <div>
          <blockquote>
            “{s.responsibilityQuote}”
            <cite>— {s.responsibilityAttribution}</cite>
          </blockquote>
          <blockquote>
            “{s.choiceQuote}”<cite>— {s.choiceAttribution}</cite>
            <p>{s.philosophy.join(". ").toUpperCase()}.</p>
          </blockquote>
        </div>
      </div>
      <div className="ip-closing blue">
        <p>“{s.closing}”</p>
        <h2>
          STILL CURIOUS.
          <br />
          STILL BECOMING.
        </h2>
        <div>
          <span className="hand">{s.signature}</span>
          <span>TO BE CONTINUED...</span>
          <Star />
        </div>
      </div>
    </article>
  );
}
function SocialEdition({ square = false }) {
  return (
    <article
      id={`edition-${square ? "square" : "portrait"}`}
      className={`edition social-edition blue ${square ? "social-square" : ""}`}
    >
      <EditionBar />
      <p className="social-kicker">WHO I AM, BEYOND WHAT I DO.</p>
      <Name />
      <HumanArt />
      <div className="social-side">
        <p>
          MORE THAN A NAME.
          <br />
          MORE THAN A PROFESSION.
          <br />
          MORE THAN A RESUME.
        </p>
        <span className="hand">Not quite ordinary.</span>
      </div>
      <div className="social-bottom">
        <Star />
        <p>
          {square
            ? "A mind full of questions. A heart full of music. A life still being written."
            : s.closing}
        </p>
        <h2>STILL BECOMING.</h2>
        <span>G NIKHIL SOURAV / AN UNFINISHED STORY.</span>
      </div>
    </article>
  );
}
function QuoteEdition({ type }) {
  const quote =
    type === "turning"
      ? s.turningQuote
      : type === "responsibility"
        ? s.responsibilityQuote
        : s.choiceQuote;
  return (
    <article
      id={`edition-${type}`}
      className={`edition quote-edition qe-${type} ${type === "turning" ? "red" : type === "choice" ? "yellow" : "navy"}`}
    >
      <EditionBar
        label={
          type === "turning"
            ? "THE TURNING POINT"
            : type === "choice"
              ? "THE POWER OF CHOICE"
              : "THE WEIGHT OF RESPONSIBILITY"
        }
      />
      <Star />
      <blockquote>
        {type === "choice" ? (
          <ChoiceQuote text={s.choiceQuote} poster />
        ) : (
          quote
        )}
      </blockquote>
      {type !== "turning" && (
        <cite>
          —{" "}
          {type === "choice"
            ? s.choiceAttribution
            : s.responsibilityAttribution}
        </cite>
      )}
      <div className="qe-bottom">
        <p>
          {type === "turning"
            ? "DIFFERENT CHOICES. DIFFERENT PERSPECTIVES. DIFFERENT POSSIBILITIES."
            : type === "choice"
              ? s.choiceReflection
              : s.responsibilityReflection}
        </p>
        <span className="hand">
          {type === "turning" ? "Change begins with a choice." : s.signature}
        </span>
      </div>
    </article>
  );
}

function MagazinePage({ index, className = "", children }) {
  return (
    <article
      className={`edition magazine-page ${className}`}
      data-magazine-page={index}
    >
      <EditionBar />
      <div className="magazine-body">{children}</div>
      <div className="magazine-folio">
        <span>G NIKHIL SOURAV / BEYOND THE RESUME</span>
        <span>0{index} / 08</span>
      </div>
    </article>
  );
}
export function ExportShelf() {
  return (
    <div className="export-shelf" aria-hidden="true" inert>
      <IdentityPoster />
      <SocialEdition />
      <SocialEdition square />
      {["turning", "responsibility", "choice"].map((type) => (
        <QuoteEdition type={type} key={type} />
      ))}
      <div id="magazine-pages">
        <MagazinePage index={1} className="mag-cover blue">
          <p className="eyebrow">WHO I AM, BEYOND WHAT I DO.</p>
          <Name />
          <HumanArt />
          <p className="mag-cover-tagline">
            A curious mind.
            <br />A creative soul.
            <br />
            <em>An unfinished story.</em>
          </p>
          <h2>THE HUMAN EDITION.</h2>
          <span className="hand">100% human. Still becoming.</span>
        </MagazinePage>
        <MagazinePage index={2} className="mag-identity cream">
          <p className="eyebrow">01 / WHO AM I?</p>
          <h2>
            THE HUMAN
            <br />
            BEHIND <em>the name.</em>
          </h2>
          <div className="mag-copy">
            {s.introduction.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mag-values">
            {s.values.map(([v, line]) => (
              <div key={v}>
                <strong>{v}.</strong>
                <p>{line}</p>
              </div>
            ))}
          </div>
        </MagazinePage>
        <MagazinePage index={3} className="mag-cinema navy">
          <p className="eyebrow">03 / MY CINEMATIC UNIVERSE</p>
          <h2>
            THE STORIES
            <br />
            THAT <em>stay with me.</em>
          </h2>
          <p className="mag-reflection">{s.cinemaReflection}</p>
          <div className="mag-films">
            {s.movies.map((m, i) => (
              <div key={m.title}>
                <MovieArt movie={m} index={i} />
                <span>
                  0{i + 1} / {m.title} ({m.year})
                </span>
              </div>
            ))}
          </div>
          <p className="mag-endquote">
            Some films end when the credits roll.
            <br />
            Others stay with you.
          </p>
          <span className="mag-art-note">
            Poster artwork © respective rights holders / sources:
            artwork-credits.html
          </span>
        </MagazinePage>
        <MagazinePage index={4} className="mag-music lavender">
          <p className="eyebrow">04 / THE SOUNDTRACK OF MY LIFE</p>
          <h2>
            LIFE SOUNDS
            <br />
            BETTER <em>with music.</em>
          </h2>
          <div className="mag-reflection">
            {s.musicReflection.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mag-artists">
            {s.artists.map((a, i) => (
              <div key={a.name}>
                <img
                  src={a.image}
                  alt={`${a.name} photograph`}
                  style={{ objectPosition: a.photoPosition }}
                />
                <span>0{i + 1}</span>
                <strong>{a.name}</strong>
                <small>{a.mood}</small>
              </div>
            ))}
          </div>
          <PhotoCredits magazine />
          <h3>CURRENTLY ON REPEAT.</h3>
          <div className="mag-tracks">
            {s.tracks.map((t) => (
              <div key={t.title}>
                <strong>{t.title}</strong>
                <span>
                  {t.credit}
                  {t.kind ? " / " + t.kind : ""}
                </span>
              </div>
            ))}
          </div>
          <p className="mag-endquote">
            Some memories have photographs.
            <br />
            Some memories have melodies.
          </p>
        </MagazinePage>
        <MagazinePage index={5} className="mag-mask blue">
          <p className="eyebrow">
            05 / MORE THAN A SUPERHERO. A PHILOSOPHY OF LIFE.
          </p>
          <h2>
            BEYOND <em>the mask.</em>
          </h2>
          <div className="mag-mask-top">
            <MaskArt />
            <div>
              {s.maskReflection.slice(0, 3).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="mag-copy">
            {s.maskReflection.slice(3).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mag-endquote">{s.maskQuotes[0]}</p>
          <div className="mag-mask-words">{s.philosophy.join(". ")}.</div>
          <p className="hand">
            {s.maskQuotes[1]} {s.maskQuotes[2]}
          </p>
        </MagazinePage>
        <MagazinePage index={6} className="mag-quotes yellow">
          <p className="eyebrow">
            THE WEIGHT OF RESPONSIBILITY / THE POWER OF CHOICE
          </p>
          <h2>
            WHAT WE
            <br />
            <em>choose matters.</em>
          </h2>
          <blockquote>“{s.responsibilityQuote}”</blockquote>
          <cite>— {s.responsibilityAttribution}</cite>
          <p>{s.responsibilityReflection}</p>
          <div className="mag-choice green">
            <blockquote>“{s.choiceQuote}”</blockquote>
            <cite>— {s.choiceAttribution}</cite>
            <p>{s.choiceReflection}</p>
          </div>
          <p className="hand">The next page is yours.</p>
        </MagazinePage>
        <MagazinePage index={7} className="mag-thoughts cream">
          <p className="eyebrow">06 / THOUGHTS WORTH KEEPING</p>
          <h2>
            WORDS I <em>live by.</em>
          </h2>
          <blockquote className="mag-turning red">
            “{s.turningQuote}”
          </blockquote>
          <div className="mag-thought-grid">
            {s.thoughts.map((q, i) => (
              <p key={q}>
                <span>0{i + 1}</span>
                {q}
              </p>
            ))}
          </div>
        </MagazinePage>
        <MagazinePage index={8} className="mag-closing green">
          <p className="eyebrow">
            07–08 / MY PERSONAL MANIFESTO. STILL BECOMING.
          </p>
          <h2>I CHOOSE TO...</h2>
          <div className="mag-manifesto">
            {s.manifesto.map((line) => (
              <p key={line}>I choose {line}</p>
            ))}
          </div>
          <p className="mag-closing-copy">
            {s.becoming[1]} {s.becoming[2]}
          </p>
          <blockquote>“{s.closing}”</blockquote>
          <h3>
            STILL CURIOUS.
            <br />
            STILL LEARNING.
            <br />
            STILL BECOMING.
          </h3>
          <span className="hand">{s.signature}</span>
          <p className="eyebrow">TO BE CONTINUED...</p>
        </MagazinePage>
      </div>
    </div>
  );
}
