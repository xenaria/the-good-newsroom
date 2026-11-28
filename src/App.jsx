import { useEffect, useState } from "react";

import {
  publication,
  introduction,
  images,
  days,
  weeks
} from "./content";

const introParagraphs = introduction
  .split("\n\n")
  .map(paragraph => paragraph.trim())
  .filter(Boolean);

function RichText({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }

    return part;
  });
}

const REFLECTION_STORAGE_PREFIX = "good-newsroom:reflection:";

function MyReflection({ day }) {
  const storageKey = `${REFLECTION_STORAGE_PREFIX}${day.id}`;
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(storageKey) ?? "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // Storage can be unavailable in private or restricted browsing modes.
    }
  }, [storageKey, value]);

  return (
    <section className="journal">
      <h3 className="subhead">MY REFLECTION</h3>

      <textarea
        aria-label={`My reflection for ${day.day}`}
        value={value}
        onChange={event => setValue(event.target.value)}
        placeholder="What is God saying to you today? Who will you pray for?"
        rows={6}
      />

      <p className="journal-note">Saved on this device only.</p>
    </section>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [expandedWeeks, setExpandedWeeks] = useState([1]);

  const selectedIndex = days.findIndex(day => day.id === activeTab);
  const selectedDay = selectedIndex >= 0 ? days[selectedIndex] : null;
  const prevDay = selectedIndex > 0 ? days[selectedIndex - 1] : null;
  const nextDay =
    selectedIndex >= 0 && selectedIndex < days.length - 1
      ? days[selectedIndex + 1]
      : null;

  function toggleWeek(id) {
    setExpandedWeeks(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  }

  function navigate(id) {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="paper">

      <Masthead />

      <div className="site-header">
        <figure className="hero-figure">
          <img src={images.hero} alt={images.heroAlt} />
        </figure>

        <p className="cover-tagline">
          “{publication.headline}!”
        </p>

        <DayTabs activeTab={activeTab} onNavigate={navigate} />
      </div>

      {selectedDay ? (
        <ReadingPage
          day={selectedDay}
          prevDay={prevDay}
          nextDay={nextDay}
          onNavigate={navigate}
        />
      ) : (
        <FrontPage
          expandedWeeks={expandedWeeks}
          onToggleWeek={toggleWeek}
          onOpenDay={navigate}
        />
      )}

      <footer className="site-footer">
        <div className="footer-mark">{publication.title}</div>
        <p>May these pages make a little room for you to meet with God.</p>
        <small>{publication.tagline} · READ · REFLECT · RESPOND</small>
      </footer>

    </div>
  );
}

function Masthead() {
  return (
    <header className="masthead">
      <span className="masthead-meta">{publication.edition}</span>
      <h1 className="masthead-title">{publication.title}</h1>
      <span className="masthead-meta masthead-date">{publication.date}</span>
    </header>
  );
}

function DayTabs({ activeTab, onNavigate }) {
  return (
    <nav className="day-tabs" aria-label="Readings">
      <button
        type="button"
        className={
          activeTab === "home"
            ? "day-tab day-tab-start is-active"
            : "day-tab day-tab-start"
        }
        aria-current={activeTab === "home" ? "page" : undefined}
        onClick={() => onNavigate("home")}
      >
        <span className="day-tab-label">START</span>
      </button>

      {days.map(day => {
        const isActive = activeTab === day.id;

        return (
          <button
            key={day.id}
            type="button"
            className={isActive ? "day-tab is-active" : "day-tab"}
            aria-current={isActive ? "page" : undefined}
            onClick={() => onNavigate(day.id)}
          >
            <span className="day-tab-label">DAY {day.number}</span>
            <span className="day-tab-date">{day.date}</span>
          </button>
        );
      })}
    </nav>
  );
}

function FrontPage({ expandedWeeks, onToggleWeek, onOpenDay }) {
  return (
    <main className="front-page">

      {/* Welcome / introduction */}

      <section className="welcome">
        <p className="welcome-kicker">WELCOME · 10 DAYS</p>
        <h2 className="welcome-title">Prayer &amp; Fasting Guide</h2>

        <div className="intro-columns">
          {introParagraphs.map((paragraph, index) => (
            <p key={index}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>

        <div className="fast-pray">
          <h3 className="fast-pray-title">FAST &amp; PRAY</h3>

          <div className="fast-pray-grid">
            <div className="fast-pray-item">
              <span className="fast-pray-label">Fast</span>
              <p className="fast-pray-value">Lunch</p>
            </div>

            <div className="fast-pray-item">
              <span className="fast-pray-label">Pray for</span>
              <p className="fast-pray-value">
                People who may be experiencing the different situations and
                feelings highlighted in each day&apos;s devotional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly readings */}

      <section className="weekly-readings">
        <div className="section-banner">WEEKLY READINGS</div>

        <div className="week-panels">
          {weeks.map(week => {
            const isOpen = expandedWeeks.includes(week.id);

            return (
              <article className="week-panel" key={week.id}>
                <button
                  type="button"
                  className="week-toggle"
                  aria-expanded={isOpen}
                  onClick={() => onToggleWeek(week.id)}
                >
                  <span className="week-toggle-title">
                    WEEK {week.id}
                  </span>

                  <span className="week-toggle-meta">
                    <span className="week-toggle-count">
                      {week.days.length} READINGS
                    </span>

                    <span className="week-toggle-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </span>
                </button>

                {isOpen && (
                  <ul className="week-readings">
                    {week.days.map(day => (
                      <li key={day.id}>
                        <button
                          type="button"
                          className="week-reading"
                          onClick={() => onOpenDay(day.id)}
                        >
                          <span className="week-reading-number">
                            {String(day.number).padStart(2, "0")}
                          </span>

                          <span className="week-reading-title">
                            {day.title}
                          </span>

                          <span
                            className="week-reading-arrow"
                            aria-hidden="true"
                          >
                            ↗
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </section>

    </main>
  );
}

function ReadingPage({ day, prevDay, nextDay, onNavigate }) {
  const reflectionParagraphs = day.reflection
    .split("\n\n")
    .map(paragraph => paragraph.trim())
    .filter(Boolean);

  return (
    <main className="daily-page">

      {/* Day heading */}

      <section className="daily-head">
        <p className="daily-eyebrow">
          DAY {day.number} · {day.date}
        </p>

        <h2 className="daily-headline">{day.title}</h2>
      </section>

      {/* The word */}

      <section className="daily-verse">
        <h3 className="black-bar">THE WORD</h3>

        <div className="verse-card">
          <span className="verse-reference">{day.reference}</span>

          <blockquote>
            <span className="quote-mark">“</span>
            <RichText text={day.verse} />
          </blockquote>

          <a
            className="verse-read"
            href={day.passageLink}
            target="_blank"
            rel="noreferrer"
          >
            <span className="verse-read-label">READ</span>
            <span className="verse-read-ref">{day.passage} ↗</span>
          </a>
        </div>
      </section>

      {/* Reflection and response */}

      <div className="daily-grid">
        <section className="daily-block">
          <h3 className="subhead">REFLECT</h3>

          <div className="reflection-text">
            {reflectionParagraphs.map((paragraph, index) => (
              <p key={index}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
        </section>

        <section className="daily-block">
          <h3 className="subhead">RESPOND</h3>

          <ol className="questions">
            {day.questions.map((question, index) => (
              <li key={index}>
                <RichText text={question} />
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Personal reflection */}

      <MyReflection key={day.id} day={day} />

      {/* Worship */}

      <section className="song">
        <h3 className="black-bar">WORSHIP</h3>

        <div className="song-body">
          <div>
            <p className="song-title">{day.song}</p>
            <p className="song-note">
              Let this song be the prayer you carry into the rest of your day.
            </p>
          </div>

          {day.songLink && (
            <a
              className="song-link"
              href={day.songLink}
              target="_blank"
              rel="noreferrer"
            >
              LISTEN ↗
            </a>
          )}
        </div>
      </section>

      <div className="daily-end">
        <p>Take what stood out to you into the rest of your day.</p>
      </div>

      {/* Previous / next reading */}

      <nav className="day-nav" aria-label="Reading navigation">
        {prevDay ? (
          <button type="button" onClick={() => onNavigate(prevDay.id)}>
            <span className="day-nav-label">PREVIOUS</span>
            <span className="day-nav-title">
              {prevDay.date} · {prevDay.title}
            </span>
          </button>
        ) : (
          <span />
        )}

        {nextDay && (
          <button
            type="button"
            className="day-nav-next"
            onClick={() => onNavigate(nextDay.id)}
          >
            <span className="day-nav-label">NEXT</span>
            <span className="day-nav-title">
              {nextDay.date} · {nextDay.title}
            </span>
          </button>
        )}
      </nav>

    </main>
  );
}
