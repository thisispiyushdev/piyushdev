"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import snapshot from "../data/githubActivity.json";

type Day = { date: string; count: number; level: number };
const dayMs = 86400000;
const saved = snapshot.counts.map((count, i) => ({
  date: new Date(Date.parse(snapshot.start) + i * dayMs)
    .toISOString()
    .slice(0, 10),
  count,
  level: snapshot.levels[i],
}));
const month = new Intl.DateTimeFormat("en", {
  month: "short",
  timeZone: "UTC",
});
const full = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

function valid(days: Day[]) {
  return (
    Array.isArray(days) &&
    days.length >= 365 &&
    days.length <= 373 &&
    days.every(
      (day, i) =>
        Number.isInteger(day.count) &&
        day.count >= 0 &&
        Number.isInteger(day.level) &&
        day.level >= 0 &&
        day.level <= 4 &&
        Date.parse(day.date) === Date.parse(days[0].date) + i * dayMs,
    )
  );
}

export default function Contributions() {
  const [days, setDays] = useState<Day[]>(saved);
  const [selected, select] = useState<Day | null>(null);
  const scroll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch(
      "https://github-contributions-api.jogruber.de/v4/thisispiyushdev?y=last",
      {
        signal: controller.signal,
      },
    )
      .then(async (response) => {
        if (!response.ok) return;
        const { contributions } = await response.json();
        if (
          valid(contributions) &&
          contributions.at(-1).date >= saved[saved.length - 1].date
        ) {
          setDays(contributions);
          select(null);
        }
      })
      .catch(() => {
        /* Keep the dated snapshot if offline. */
      });
    return () => controller.abort();
  }, []);
  useEffect(() => {
    if (scroll.current) scroll.current.scrollLeft = scroll.current.scrollWidth;
  }, [days.length]);

  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((days.length + offset) / 7);
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const last = days[days.length - 1];
  const label = (day: Day) =>
    day.count +
    (day.count === 1 ? " contribution on " : " contributions on ") +
    full.format(new Date(day.date));

  return (
    <article className="activity" aria-label="GitHub activity">
      <a
        href="https://github.com/thisispiyushdev"
        target="_blank"
        rel="noreferrer"
      >
        <Github size={20} /> GitHub contributions <ArrowUpRight size={16} />
      </a>
      <p>
        <b>{total.toLocaleString("en")}</b> contributions in the last year
      </p>
      <div
        className="calendar-scroll"
        ref={scroll}
        tabIndex={0}
        role="region"
        aria-label="Contribution calendar. Scroll to see earlier dates."
      >
        <div
          className="calendar"
          style={{ gridTemplateColumns: "repeat(" + weeks + ", 1fr)" }}
          onMouseLeave={() => select(null)}
        >
          {days.map((day, i) => {
            const date = new Date(day.date);
            const column = Math.floor((i + offset) / 7) + 1;
            const row = date.getUTCDay() + 2;
            return (
              <div key={day.date} style={{ gridColumn: column, gridRow: row }}>
                {row === 2 && date.getUTCDate() <= 7 && column <= weeks - 2 && (
                  <span>{month.format(date)}</span>
                )}
                <div
                  className="heat"
                  data-level={day.level}
                  title={label(day)}
                  onMouseEnter={() => select(day)}
                  onClick={() => select(day)}
                />
              </div>
            );
          })}
        </div>
      </div>
      <div className="activity-caption">
        <span>
          {selected
            ? label(selected)
            : "Through " + full.format(new Date(last.date))}
        </span>
        <span className="legend">
          Less
          {[0, 1, 2, 3, 4].map((n) => (
            <i key={n} className="heat" data-level={n} />
          ))}
          More
        </span>
      </div>
      <details>
        <summary>Monthly totals</summary>
        {Object.entries(
          days.reduce<Record<string, number>>((s, d) => {
            const key = d.date.slice(0, 7);
            s[key] = (s[key] || 0) + d.count;
            return s;
          }, {}),
        ).map(([key, count]) => (
          <div key={key}>
            {key} · {count}
          </div>
        ))}
      </details>
    </article>
  );
}
