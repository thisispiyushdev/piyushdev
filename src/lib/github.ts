export async function githubCalendar(request: Request) {
  const year = new URL(request.url).searchParams.get("year") || "last";
  if (
    year !== "last" &&
    (!/^20\d{2}$/.test(year) ||
      +year < 2024 ||
      +year >= new Date().getUTCFullYear())
  ) {
    return new Response(null, { status: 400 });
  }
  const period =
    year === "last" ? "" : "?from=" + year + "-01-01&to=" + year + "-12-31";
  try {
    const res = await fetch(
      "https://github.com/users/thisispiyushdev/contributions" + period,
      {
        headers: { "User-Agent": "piyushdev.space", "Accept-Language": "en" },
        signal: AbortSignal.timeout(7000),
        cf: { cacheEverything: true, cacheTtl: 300 },
      } as RequestInit,
    );
    if (!res.ok) throw Error();
    const html = await res.text();
    const counts = new Map<string, number>();
    for (const [, id, value] of html.matchAll(
      /<tool-tip[^>]* for="(contribution-day-component-[\d-]+)"[^>]*>\s*(No|[\d,]+) contributions? on /g,
    )) {
      counts.set(id, value === "No" ? 0 : Number(value.replaceAll(",", "")));
    }
    const contributions = Array.from(
      html.matchAll(
        /<td[^>]*data-date="([\d-]+)"[^>]*id="(contribution-day-component-[\d-]+)"[^>]*data-level="([0-4])"/g,
      ),
      ([, date, id, level]) => ({
        date,
        level: Number(level),
        count: counts.get(id),
      }),
    ).sort((a, b) => a.date.localeCompare(b.date));
    if (
      contributions.length < 365 ||
      contributions.some((day) => day.count === undefined)
    )
      throw Error();
    return Response.json(
      { contributions },
      { headers: { "Cache-Control": "public, max-age=60" } },
    );
  } catch {
    return new Response(null, { status: 502 });
  }
}
