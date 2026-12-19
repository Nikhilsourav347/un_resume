import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Plus,
  X,
  Download,
  Copy,
  Check,
  Share2,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";
import { story as s, chapters } from "./content";
import {
  Star,
  HumanArt,
  EyeArt,
  MaskArt,
  Vinyl,
  MovieArt,
  ArtistArt,
  PhotoCredits,
} from "./Art";
import { ExportShelf } from "./Editions";
import {
  TurningQuote,
  ChoiceQuote,
  ResponsibilityQuote,
  ClosingQuote,
} from "./Typography";

const num = (i) => String(i + 1).padStart(2, "0");
function ChapterLabel({ number, children }) {
  return (
    <div className="chapter-label">
      <span>CHAPTER {number}</span>
      <span>{children}</span>
      <span>↗</span>
    </div>
  );
}
function Section({ id, className = "", children }) {
  return (
    <section
      id={id}
      className={`chapter ${className}`}
      data-export-section={id}
    >
      {children}
    </section>
  );
}
function Intro() {
  const [show, setShow] = useState(
    () =>
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !sessionStorage.getItem("btr-opened"),
  );
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("btr-opened", "yes");
    }, 1750);
    return () => clearTimeout(t);
  }, [show]);
  return (
    show && (
      <div className="intro" aria-label="Opening sequence">
        <p className="intro-one">
          EVERYONE HAS
          <br />A STORY.
        </p>
        <p className="intro-two">
          NOT EVERY STORY
          <br />
          FITS INTO A RESUME.
        </p>
        <p className="intro-three">THIS IS MINE.</p>
        <button
          onClick={() => {
            setShow(false);
            sessionStorage.setItem("btr-opened", "yes");
          }}
        >
          SKIP INTRO <ArrowRight size={16} />
        </button>
      </div>
    )
  );
}

function Dialog({ title, onClose, children, className = "" }) {
  const ref = useRef();
  useEffect(() => {
    const before = document.activeElement;
    ref.current.showModal();
    const bodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = bodyOverflow;
      before?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-label={title}
    >
      <div className="dialog-head">
        <span>BEYOND THE RESUME / VOL. 01</span>
        <button
          className="icon-button"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}

function DownloadDialog({ onClose }) {
  const [busy, setBusy] = useState("");
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);
  const options = [
    ["identity", "The personal identity poster", "1440 × 2560 / PNG"],
    ["portrait", "The social portrait", "1080 × 1350 / PNG"],
    ["square", "The social square", "1080 × 1080 / PNG"],
    ["magazine", "The digital magazine", "8 DESIGNED PAGES / PDF"],
    ["full", "The complete story", "HIGH-RES PNG OR CHAPTER ZIP"],
    ["turning", "A different choice", "QUOTE POSTER / PNG"],
    ["responsibility", "The weight of responsibility", "QUOTE POSTER / PNG"],
    ["choice", "The power of choice", "QUOTE POSTER / PNG"],
  ];
  async function download(type) {
    setBusy(type);
    setStatus("Preparing your edition…");
    try {
      const { downloadEdition } = await import("./export");
      await downloadEdition(type, (message) => setStatus(message));
      setStatus("Your edition is ready. Download started.");
    } catch (error) {
      console.error(error);
      setStatus(
        `The export could not finish. ${error.message} Please try a smaller edition.`,
      );
    } finally {
      setBusy("");
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
      setStatus("Story link copied.");
    } catch {
      setStatus("Copy this link: " + location.href);
    }
  }
  async function share() {
    try {
      await navigator.share({
        title: `${s.name} — Beyond the Resume`,
        text: "Who I am, beyond what I do.",
        url: location.href,
      });
    } catch (e) {
      if (e.name !== "AbortError") copy();
    }
  }
  return (
    <Dialog title="Take my story with you" onClose={onClose}>
      <div className="download-heading">
        <Star />
        <p className="eyebrow">A LITTLE SOMETHING TO KEEP</p>
        <h2>
          TAKE MY STORY
          <br />
          <em>with you.</em>
        </h2>
        <p>Different formats. The same unfinished human.</p>
      </div>
      <div className="download-options">
        {options.map(([type, title, description]) => (
          <button
            key={type}
            disabled={!!busy}
            onClick={() => download(type)}
            data-download={type}
          >
            <span>
              <strong>{title}</strong>
              <small>{description}</small>
            </span>
            {busy === type ? (
              <LoaderCircle className="spinning" size={20} />
            ) : (
              <Download size={20} />
            )}
          </button>
        ))}
      </div>
      <div className="share-row">
        <button onClick={copy}>
          {copied ? <Check size={17} /> : <Copy size={17} />}{" "}
          {copied ? "LINK COPIED" : "COPY STORY LINK"}
        </button>
        {!!navigator.share && (
          <button onClick={share}>
            <Share2 size={17} /> SHARE
          </button>
        )}
      </div>
      <p className="export-status" role="status" aria-live="polite">
        {status || "Made to be saved, printed, and passed along."}
      </p>
    </Dialog>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [downloads, setDownloads] = useState(false);
  const progressRef = useRef(null);
  const [motionPaused, setMotionPaused] = useState(false);
  const [active, setActive] = useState("cover");
  useEffect(() => {
    document.documentElement.classList.toggle("motion-paused", motionPaused);
  }, [motionPaused]);
  useEffect(() => {
    Object.entries(s.colors).forEach(([key, val]) =>
      document.documentElement.style.setProperty(`--${key}`, val),
    );
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const progress =
          window.scrollY /
          Math.max(1, document.documentElement.scrollHeight - innerHeight);
        if (progressRef.current)
          progressRef.current.style.transform = `scaleX(${progress})`;
        document.documentElement.style.setProperty(
          "--cover-drift",
          `${Math.min(window.scrollY, 1000) * 0.035}px`,
        );
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            if (entry.target.id) setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-10% 0px -30% 0px", threshold: 0.05 },
    );
    document
      .querySelectorAll(".chapter,.reveal")
      .forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#identity">
        Skip to the story
      </a>
      <Intro />
      <header className="header">
        <a
          href="#cover"
          className="wordmark"
          aria-label="Beyond the Resume home"
        >
          <Star />
          BEYOND THE RESUME<span>01</span>
        </a>
        <span className="header-note">
          A PERSONAL JOURNAL. AN UNFINISHED STORY.
        </span>
        <div className="header-actions">
          <button onClick={() => setMenu(true)}>
            CHAPTERS <Plus size={14} />
          </button>
          <button
            className="header-download"
            onClick={() => setDownloads(true)}
          >
            TAKE MY STORY <ArrowUpRight size={17} />
          </button>
        </div>
        <div
          className="reading-progress"
          ref={progressRef}
          style={{ transform: "scaleX(0)" }}
        />
      </header>
      <main id="portfolio">
        <Section id="cover" className="hero blue">
          <div className="hero-top">
            <span>THE HUMAN EDITION</span>
            <span>WHO I AM, BEYOND WHAT I DO.</span>
            <span>VOL. 01 — 2026</span>
          </div>
          <div className="hero-main">
            <div className="hero-type">
              <p className="hero-intro">A CURIOUS MIND. A CREATIVE SOUL.</p>
              <h1>
                {s.name.split(" ").slice(0, -1).join(" ")}
                <br />
                <span>
                  {s.name.split(" ").at(-1)}
                  <span className="period">.</span>
                </span>
              </h1>
              <span className="hand hero-hand">
                Not quite ordinary. <span>↗</span>
              </span>
            </div>
            <div className="hero-art">
              <span className="art-cross">+</span>
              {s.photo ? <img src={s.photo} alt={s.name} /> : <HumanArt />}
              <span className="hand art-note">a work in progress.</span>
              <div className="human-badge">
                <span>100% HUMAN</span>
                <Star />
                <span>STILL BECOMING</span>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <p>
              MORE THAN A NAME.
              <br />
              MORE THAN A PROFESSION.
              <br />
              <strong>MORE THAN A RESUME.</strong>
            </p>
            <p className="hero-description">
              A collection of the stories, sounds,
              <br />
              and small things that make me, <em>me.</em>
            </p>
            <a href="#identity" className="scroll-cue">
              <span>
                THERE'S MORE
                <br />
                TO THE STORY
              </span>
              <ArrowDown size={27} />
            </a>
          </div>
          <div className="hero-folio">
            <span>01 / AN INTRODUCTION</span>
            <span>AN UNFINISHED STORY.</span>
            <span>ALWAYS CURIOUS.</span>
          </div>
        </Section>
        <div className="ticker" aria-hidden="true">
          <div>
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>
                CURIOUS MIND <Star /> CREATIVE SOUL <Star /> STILL BECOMING{" "}
                <Star />
              </span>
            ))}
          </div>
        </div>
        <nav className="chapter-strip" aria-label="Explore chapters">
          <span>
            INSIDE
            <br />
            THIS EDITION <ArrowDown size={16} />
          </span>
          {chapters.slice(0, 5).map(([id, n, title]) => (
            <a key={id} href={`#${id}`}>
              <small>{n}</small>
              {title}
              <ArrowUpRight size={14} />
            </a>
          ))}
          <button
            onClick={() => setMenu(true)}
            aria-label="View all eight chapters"
          >
            <Plus size={20} />
          </button>
        </nav>
        <Section id="identity" className="identity cream">
          <ChapterLabel number="01">WHO AM I?</ChapterLabel>
          <div className="identity-heading">
            <h2>
              THE HUMAN
              <br />
              BEHIND <em>the name.</em>
            </h2>
            <span className="hand">
              Hello, I'm Nikhil. <span>↙</span>
            </span>
          </div>
          <div className="identity-grid">
            <div className="identity-art">
              <EyeArt />
              <span className="eyebrow">LOOK A LITTLE DIFFERENTLY.</span>
              <div className="identity-tags">
                <span>CURIOUS.</span>
                <span>CREATIVE.</span>
                <span>IMPERFECT.</span>
                <span>EVOLVING.</span>
              </div>
            </div>
            <div className="identity-copy">
              <p className="large-copy">{s.introduction[0]}</p>
              <div className="copy-columns">
                {s.introduction.slice(1, 5).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="serif-note">{s.introduction[5]}</p>
            </div>
          </div>
          <div className="section-foot">
            <span>A PERSON, BEFORE ANYTHING ELSE.</span>
            <span>THE HUMAN EDITION / 02</span>
          </div>
        </Section>
        <Section id="perspective" className="perspective yellow">
          <ChapterLabel number="02">THE WAY I SEE THE WORLD</ChapterLabel>
          <div className="perspective-top">
            <h2>
              A DIFFERENT
              <br />
              <span>PERSPECTIVE.</span>
            </h2>
            <div className="perspective-sticker">
              THERE'S ALWAYS
              <br />
              ANOTHER WAY
              <br />
              <ArrowUpRight />
            </div>
          </div>
          <div className="values">
            {s.values.map(([word, line], i) => (
              <div className={`value value-${i}`} key={word}>
                <span className="value-num">({num(i)})</span>
                <h3>
                  {word}
                  <span>.</span>
                </h3>
                <p>{line}</p>
                <span className="value-mark" aria-hidden="true">
                  {["?", "✳", "↗", "↑", "*"][i]}
                </span>
              </div>
            ))}
          </div>
          <p className="hand perspective-note">
            A few things I choose to believe.
          </p>
        </Section>
        <Section id="cinema" className="cinema navy">
          <ChapterLabel number="03">MY CINEMATIC UNIVERSE</ChapterLabel>
          <div className="cinema-heading">
            <h2>
              THE STORIES
              <br />
              THAT <em>stay with me.</em>
            </h2>
            <div>
              <span className="cinema-star">✷</span>
              <p>
                Five films.
                <br />
                Five different worlds.
              </p>
            </div>
          </div>
          <p className="cinema-reflection">“{s.cinemaReflection}”</p>
          <div className="film-gallery">
            {s.movies.map((movie, i) => (
              <a
                className={`film film-${i}`}
                href={movie.source}
                target="_blank"
                rel="noreferrer"
                key={movie.title}
                aria-label={`${num(i)}. ${movie.title}, ${movie.year}. Film information (opens new tab)`}
              >
                <div className="film-poster">
                  <MovieArt movie={movie} index={i} />
                  <span className="film-hover">
                    EXPLORE THE FILM <ArrowUpRight />
                  </span>
                </div>
                <div className="film-caption">
                  <span>{num(i)}</span>
                  <div>
                    <h3>{movie.title}</h3>
                    <small>{movie.year}</small>
                  </div>
                  <ArrowUpRight size={16} />
                </div>
              </a>
            ))}
          </div>
          <div className="cinema-closing">
            <span className="eyebrow">
              A PERSONAL SELECTION, NOT A RANKING OF THE WORLD.
            </span>
            <p className="serif-note">
              Some films end when the credits roll.
              <br />
              <em>Others stay with you.</em>
            </p>
            <span className="artwork-note">
              Poster artwork © respective rights holders.{" "}
              <a href="./artwork-credits.html" target="_blank" rel="noreferrer">
                Image sources &amp; credits ↗
              </a>
            </span>
          </div>
        </Section>
        <Section id="music" className="music lavender">
          <ChapterLabel number="04">THE SOUNDTRACK OF MY LIFE</ChapterLabel>
          <div className="music-opening">
            <div>
              <h2>
                LIFE SOUNDS
                <br />
                BETTER <em>with music.</em>
              </h2>
              <p className="music-subtitle">
                Some feelings are better understood through music.
              </p>
              <div className="music-reflection">
                {s.musicReflection.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div className="record-composition">
              <div className="record-sleeve">
                <Star />
                <span>
                  THE
                  <br />
                  FEELING
                  <br />
                  COLLECTION.
                </span>
                <small>A PERSONAL SOUNDTRACK / VOL. 01</small>
              </div>
              <Vinyl />
              <span className="hand">For all the in-between moments.</span>
            </div>
          </div>
          <div className="subheading">
            <h3>THE VOICES I KEEP COMING BACK TO.</h3>
            <span>04 ARTISTS / COUNTLESS FEELINGS</span>
          </div>
          <div className="artists">
            {s.artists.map((artist, i) => (
              <div className={`artist ${artist.style}`} key={artist.name}>
                <ArtistArt artist={artist} index={i} />
                <h4>{artist.name}</h4>
                <p>{artist.mood}</p>
                {artist.note && <span className="hand">{artist.note}</span>}
              </div>
            ))}
          </div>
          <PhotoCredits />
          <div className="track-layout">
            <div>
              <p className="eyebrow">THE NEEDLE FINDS ITS WAY BACK.</p>
              <h3>
                CURRENTLY
                <br />
                <em>on repeat.</em>
              </h3>
              <div className="waveform" aria-hidden="true">
                {Array.from({ length: 32 }, (_, i) => (
                  <i
                    key={i}
                    style={{
                      height: `${12 + ((i * 17) % 51)}px`,
                      animationDelay: `${i * -0.11}s`,
                    }}
                  />
                ))}
              </div>
              <p className="hand">No skips. Just feelings.</p>
            </div>
            <div className="track-list">
              {s.tracks.map((track, i) => (
                <a
                  key={track.title}
                  href={track.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{num(i)}</span>
                  <div>
                    <strong>{track.title}</strong>
                    <small>
                      {track.credit}
                      {track.note ? ` · ${track.note}` : ""}
                    </small>
                  </div>
                  {track.kind && <em>{track.kind}</em>}
                  <ArrowUpRight size={19} />
                </a>
              ))}
              <span className="streaming-note">
                OPEN A TRACK OR SOUNDTRACK IN APPLE MUSIC ↗
              </span>
            </div>
          </div>
          <p className="music-closing">
            Some memories have photographs.
            <br />
            <em>Some memories have melodies.</em>
          </p>
        </Section>
        <Section id="turning" className="turning red">
          <div className="interlude-label">
            <span>INTERLUDE / THE TURNING POINT</span>
            <span>A NOTE TO MYSELF ↗</span>
          </div>
          <blockquote>
            <TurningQuote text={s.turningQuote} />
          </blockquote>
          <Star className="turning-star" />
          <div className="turning-bottom">
            <p>
              DIFFERENT CHOICES.
              <br />
              DIFFERENT PERSPECTIVES.
              <br />
              DIFFERENT POSSIBILITIES.
            </p>
            <span className="hand">Change begins with a choice.</span>
            <button
              className="download-quote"
              onClick={() => setDownloads(true)}
              aria-label="Download turning point quote"
            >
              <Download size={19} />
            </button>
          </div>
        </Section>
        <Section id="mask" className="mask blue">
          <ChapterLabel number="05">
            MORE THAN A SUPERHERO. A PHILOSOPHY OF LIFE.
          </ChapterLabel>
          <div className="mask-layout">
            <div className="mask-visual">
              <span className="hand">{s.maskQuotes[1]}</span>
              <MaskArt />
              <span className="mask-small">
                ORDINARY HUMANITY.
                <br />
                EXTRAORDINARY CHOICES.
              </span>
            </div>
            <div className="mask-copy">
              <h2>
                BEYOND
                <br />
                <em>the mask.</em>
              </h2>
              <p className="mask-intro">
                Spider-Man is my favorite superhero.
                <br />
                Not one version. The idea behind them all.
              </p>
              {s.maskReflection.map((p, i) => (
                <p className={i === 0 ? "large-copy" : ""} key={p}>
                  {p}
                </p>
              ))}
              <blockquote>
                “<em>{s.maskQuotes[0]}</em>”
              </blockquote>
            </div>
          </div>
          <div className="philosophy-words">
            {s.philosophy.map((word) => (
              <span key={word}>{word}.</span>
            ))}
          </div>
          <p className="hand leap-note">{s.maskQuotes[2]} ↗</p>
        </Section>
        <Section id="responsibility" className="responsibility navy">
          <div className="interlude-label">
            <span>THE WEIGHT OF RESPONSIBILITY</span>
            <span>AN ORDINARY HUMAN. AN EXTRAORDINARY CHOICE.</span>
          </div>
          <div className="responsibility-layout">
            <div>
              <p className="quote-cue">
                WHEN YOU CAN.
                <br />
                BUT YOU DON'T.
              </p>
              <blockquote>
                <ResponsibilityQuote text={s.responsibilityQuote} />
              </blockquote>
              <cite>— {s.responsibilityAttribution}</cite>
            </div>
            <div className="responsibility-art">
              <MaskArt />
              <span>
                CHOICES HAVE
                <br />A RIPPLE EFFECT.
              </span>
            </div>
          </div>
          <div className="quote-reflection">
            <span>↳</span>
            <p>{s.responsibilityReflection}</p>
            <button
              className="download-quote"
              onClick={() => setDownloads(true)}
              aria-label="Download responsibility quote"
            >
              <Download size={19} />
            </button>
          </div>
        </Section>
        <Section id="choice" className="choice yellow">
          <div className="interlude-label">
            <span>THE POWER OF CHOICE</span>
            <span>IDENTITY IS A VERB. ↗</span>
          </div>
          <div className="choice-main">
            <blockquote>
              <ChoiceQuote text={s.choiceQuote} />
            </blockquote>
            <div className="choice-arrows" aria-hidden="true">
              ↗<span>↖</span>↗
            </div>
          </div>
          <cite>— {s.choiceAttribution}</cite>
          <div className="choice-bottom">
            <p>{s.choiceReflection}</p>
            <span className="hand">The next page is yours.</span>
            <button
              className="download-quote"
              onClick={() => setDownloads(true)}
              aria-label="Download choice quote"
            >
              <Download size={19} />
            </button>
          </div>
        </Section>
        <Section id="thoughts" className="thoughts cream">
          <ChapterLabel number="06">THOUGHTS WORTH KEEPING</ChapterLabel>
          <div className="thoughts-heading">
            <h2>
              WORDS I <em>live by.</em>
            </h2>
            <span className="hand">Collected, not perfected.</span>
          </div>
          <div className="quote-wall">
            {s.thoughts.map((quote, i) => (
              <figure key={quote} className={`thought thought-${i}`}>
                <span>NOTE / {num(i)}</span>
                <blockquote>{quote}</blockquote>
                {[0, 2, 6, 8].includes(i) && <Star />}
                <figcaption>THE HUMAN EDITION</figcaption>
              </figure>
            ))}
          </div>
        </Section>
        <Section id="manifesto" className="manifesto green">
          <ChapterLabel number="07">MY PERSONAL MANIFESTO</ChapterLabel>
          <div className="manifesto-title">
            <h2>
              I CHOOSE TO<span>...</span>
            </h2>
            <Star />
          </div>
          <div className="manifesto-lines">
            {s.manifesto.map((line, i) => (
              <p key={line} className="reveal">
                <span>{num(i)}</span>
                <span>
                  <small>I choose </small>
                  {line}
                </span>
                <ArrowUpRight />
              </p>
            ))}
          </div>
          <p className="manifesto-closing">“{s.manifestoClosing}”</p>
          <a href="#choice">
            BACK TO THE POWER OF CHOICE <ArrowUp size={15} />
          </a>
        </Section>
        <Section id="becoming" className="becoming cream">
          <ChapterLabel number="08">STILL BECOMING</ChapterLabel>
          <div className="becoming-layout">
            <div>
              <p className="hand">No neat endings here.</p>
              <h2>
                THE UNFINISHED
                <br />
                <em>version of me.</em>
              </h2>
              <div className="sketch" aria-hidden="true">
                <div />
                <Star />
                <span>↗</span>
              </div>
              <div className="wip-stamp">
                WORK IN PROGRESS
                <br />
                <span>NO FINAL VERSION</span>
              </div>
            </div>
            <div className="becoming-copy">
              {s.becoming.map((p, i) => (
                <p className={i === 4 ? "serif-note" : ""} key={p}>
                  {p}
                </p>
              ))}
              <span className="hand">
                And that's okay. <span>✳</span>
              </span>
            </div>
          </div>
          <div className="section-foot">
            <span>LEAVE A LITTLE ROOM FOR POSSIBILITY.</span>
            <span>TO BE CONTINUED →</span>
          </div>
        </Section>
        <Section id="epilogue" className="epilogue blue">
          <div className="interlude-label">
            <span>EPILOGUE / THE STORY ISN'T OVER</span>
            <span>{s.name}.</span>
          </div>
          <div className="epilogue-intro">
            <div>
              {s.closingLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <blockquote>
              “<ClosingQuote text={s.closing} />”
            </blockquote>
            <span className="hand signature">{s.signature}</span>
          </div>
          <h2>
            STILL CURIOUS.
            <br />
            STILL LEARNING.
            <br />
            <span>STILL BECOMING.</span>
            <Star />
          </h2>
          <div className="epilogue-bottom">
            <span>TO BE CONTINUED...</span>
            <button onClick={() => setDownloads(true)}>
              TAKE MY STORY WITH YOU <ArrowUpRight size={20} />
            </button>
            <a href="#cover" aria-label="Back to top">
              <ArrowUp size={21} />
            </a>
          </div>
        </Section>
      </main>
      <footer>
        <a className="wordmark" href="#cover">
          <Star />
          BEYOND THE RESUME
        </a>
        <span>THE HUMAN EDITION — VOL. 01 / 2026</span>
        <span>100% HUMAN. ALWAYS IN PROGRESS.</span>
        <button
          className="motion-toggle"
          aria-pressed={motionPaused}
          onClick={() => setMotionPaused((value) => !value)}
        >
          {motionPaused ? "RESUME MOTION" : "PAUSE MOTION"}
        </button>
      </footer>
      <nav className="page-dots" aria-label="Chapter progress">
        {chapters.map(([id, n, title]) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "active" : ""}
            aria-label={`${n}: ${title}`}
            aria-current={active === id ? "location" : undefined}
          >
            <span>{title}</span>
          </a>
        ))}
      </nav>
      {menu && (
        <Dialog
          title="Inside this edition"
          onClose={() => setMenu(false)}
          className="contents-dialog"
        >
          <p className="eyebrow">EIGHT CHAPTERS. ONE UNFINISHED HUMAN.</p>
          <h2>
            INSIDE <em>the edition.</em>
          </h2>
          <nav>
            {chapters.map(([id, n, title, subtitle]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
                <span>{n}</span>
                <strong>{title}</strong>
                <small>{subtitle}</small>
                <ArrowUpRight />
              </a>
            ))}
          </nav>
          <p className="hand">Start anywhere. Stay a little.</p>
        </Dialog>
      )}
      {downloads && <DownloadDialog onClose={() => setDownloads(false)} />}
      <ExportShelf />
    </>
  );
}
