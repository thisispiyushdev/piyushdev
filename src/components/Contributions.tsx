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
  const [year, setYear] = useState("last");
  const [current, setCurrent] = useState(
    new Date(saved[saved.length - 1].date).getUTCFullYear(),
  );
  const [data, setData] = useState<Record<string, Day[]>>({ last: saved });
  const [failed, setFailed] = useState(false);
  const days = data[year] || [];
  const [selected, select] = useState<Day | null>(null);
  const scroll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    let busy = false;
    async function update() {
      if (busy || document.hidden) return;
      busy = true;
      setCurrent(new Date().getUTCFullYear());
      for (const url of [
        "/api/github?year=" + year,
        "https://github-contributions-api.jogruber.de/v4/thisispiyushdev?y=" +
          year,
      ]) {
        try {
          const res = await fetch(url, {
            signal: AbortSignal.any([
              controller.signal,
              AbortSignal.timeout(10000),
            ]),
          });
          if (!res.ok) continue;
          const { contributions } = await res.json();
          if (!valid(contributions) || controller.signal.aborted) continue;
          setData((previous) => ({ ...previous, [year]: contributions }));
          setFailed(false);
          busy = false;
          return;
        } catch {
          if (controller.signal.aborted) return;
        }
      }
      setFailed(true);
      busy = false;
    }
    update();
    const timer = setInterval(update, 300000);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
      controller.abort();
    };
  }, [year]);
  useEffect(() => {
    if (scroll.current)
      scroll.current.scrollLeft =
        year === "last" ? scroll.current.scrollWidth : 0;
  }, [days.length, year]);

  const offset = days.length ? new Date(days[0].date).getUTCDay() : 0;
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
      <div className="activity-layout">
        <div className="activity-main">
          {days.length === 0 ? (
            <p role="status">
              {failed
                ? "Activity unavailable. View on GitHub."
                : "Loading contributions…"}
            </p>
          ) : (
            <>
              {" "}
              <p>
                <b>{total.toLocaleString("en")}</b> contributions in{" "}
                {year === "last" ? "the last year" : year}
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
                  style={{
                    gridTemplateColumns:
                      "32px repeat(" + weeks + ", minmax(0,1fr))",
                  }}
                  onMouseLeave={() => select(null)}
                >
                  {["Mon", "Wed", "Fri"].map((day, i) => (
                    <small
                      key={day}
                      style={{ gridColumn: 1, gridRow: 3 + i * 2 }}
                    >
                      {day}
                    </small>
                  ))}
                  {days.map((day, i) => {
                    const date = new Date(day.date);
                    const column = Math.floor((i + offset) / 7) + 1;
                    const row = date.getUTCDay() + 2;
                    return (
                      <div
                        key={day.date}
                        style={{ gridColumn: column + 1, gridRow: row }}
                      >
                        {(date.getUTCDate() === 1 ||
                          (i === 0 && date.getUTCDate() >= 15)) &&
                          column <= weeks - 2 && (
                            <span
                              style={{
                                bottom:
                                  "calc(" +
                                  (row - 1) * 100 +
                                  "% + " +
                                  ((row - 2) * 3 + 4) +
                                  "px)",
                              }}
                            >
                              {month.format(date)}
                            </span>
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
                    : (failed ? "Saved data through " : "Through ") +
                      full.format(new Date(last.date))}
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
            </>
          )}
        </div>
        <div
          className="activity-years"
          role="group"
          aria-label="Contribution year"
        >
          {Array.from({ length: current - 2023 }, (_, i) => {
            const id = i === 0 ? "last" : String(current - i);
            return (
              <button
                key={id}
                aria-pressed={year === id}
                onClick={() => {
                  setFailed(false);
                  select(null);
                  setYear(id);
                }}
              >
                {current - i}
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
