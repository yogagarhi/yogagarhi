import { NextResponse } from 'next/server';

// IndexNow submitter, run daily by Vercel Cron (see vercel.json).
// GET /api/indexnow          -> submit sitemap URLs whose <lastmod> is within the last 48h
// GET /api/indexnow?all=1    -> submit every sitemap URL
// GET /api/indexnow?dry=1    -> parse and list URLs, but do not POST to IndexNow
// Requires header "Authorization: Bearer <CRON_SECRET>".
// If INDEXNOW_KEY is not set, the route runs as a dry run.

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const HOST = 'www.yogagarhi.com';
const ORIGIN = `https://${HOST}`;
const SITEMAP_URL = `${ORIGIN}/sitemap.xml`;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS_PER_REQUEST = 10_000;
const RECENT_WINDOW_MS = 48 * 60 * 60 * 1000;

type SitemapEntry = { loc: string; lastmod: Date | null };

function decodeXml(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .trim();
}

function parseSitemap(xml: string): SitemapEntry[] {
  const entries: SitemapEntry[] = [];
  const urlBlocks = xml.match(/<url>[\s\S]*?<\/url>/g) || [];
  for (const block of urlBlocks) {
    const locMatch = block.match(/<loc>([\s\S]*?)<\/loc>/);
    if (!locMatch) continue;
    const lastmodMatch = block.match(/<lastmod>([\s\S]*?)<\/lastmod>/);
    let lastmod: Date | null = null;
    if (lastmodMatch) {
      const d = new Date(decodeXml(lastmodMatch[1]));
      lastmod = Number.isNaN(d.getTime()) ? null : d;
    }
    entries.push({ loc: decodeXml(locMatch[1]), lastmod });
  }
  return entries;
}

function isOwnUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && u.host === HOST;
  } catch {
    return false;
  }
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get('authorization');
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const submitAll = searchParams.get('all') === '1';
    const key = process.env.INDEXNOW_KEY?.trim();
    const dryRun = searchParams.get('dry') === '1' || !key;

    // INDEXNOW_SITEMAP_URL is only for local testing; production uses the live sitemap.
    const sitemapUrl = process.env.INDEXNOW_SITEMAP_URL || SITEMAP_URL;
    let sitemapRes: Response;
    try {
      sitemapRes = await fetch(sitemapUrl, { cache: 'no-store' });
    } catch (err) {
      console.error('[indexnow] Sitemap fetch error:', err);
      return NextResponse.json({ ok: false, error: `Sitemap fetch error: ${String(err)}` }, { status: 502 });
    }
    if (!sitemapRes.ok) {
      console.error(`[indexnow] Sitemap fetch failed: ${sitemapRes.status}`);
      return NextResponse.json(
        { ok: false, error: `Sitemap fetch failed with status ${sitemapRes.status}` },
        { status: 502 },
      );
    }
    const entries = parseSitemap(await sitemapRes.text());

    const now = Date.now();
    const skipped: string[] = [];
    const selected = new Set<string>();
    for (const entry of entries) {
      if (!isOwnUrl(entry.loc)) {
        skipped.push(entry.loc);
        continue;
      }
      if (submitAll) {
        selected.add(entry.loc);
      } else if (entry.lastmod && now - entry.lastmod.getTime() <= RECENT_WINDOW_MS) {
        selected.add(entry.loc);
      }
    }
    const urlList = [...selected];

    const base = {
      mode: submitAll ? 'all' : 'last-48h',
      sitemapUrls: entries.length,
      selected: urlList.length,
      skippedOtherHost: skipped.length,
    };

    if (urlList.length === 0) {
      return NextResponse.json({ ok: true, ...base, submitted: 0, message: 'No URLs to submit' });
    }

    if (dryRun) {
      return NextResponse.json({
        ok: true,
        ...base,
        dryRun: true,
        reason: key ? 'dry=1' : 'INDEXNOW_KEY not set',
        submitted: 0,
        urls: urlList,
      });
    }

    const results: { batch: number; urls: number; status: number; ok: boolean; body?: string }[] = [];
    let submitted = 0;
    for (let i = 0; i < urlList.length; i += MAX_URLS_PER_REQUEST) {
      const chunk = urlList.slice(i, i + MAX_URLS_PER_REQUEST);
      const batch = i / MAX_URLS_PER_REQUEST + 1;
      try {
        const res = await fetch(INDEXNOW_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: JSON.stringify({
            host: HOST,
            key,
            keyLocation: `${ORIGIN}/${key}.txt`,
            urlList: chunk,
          }),
        });
        const ok = res.status === 200 || res.status === 202;
        const body = ok ? undefined : (await res.text().catch(() => '')).slice(0, 500);
        if (ok) submitted += chunk.length;
        else console.error(`[indexnow] Batch ${batch} failed: ${res.status} ${body}`);
        results.push({ batch, urls: chunk.length, status: res.status, ok, ...(body ? { body } : {}) });
      } catch (err) {
        console.error(`[indexnow] Batch ${batch} request error:`, err);
        results.push({ batch, urls: chunk.length, status: 0, ok: false, body: String(err) });
      }
    }

    const allOk = results.every((r) => r.ok);
    return NextResponse.json({ ok: allOk, ...base, submitted, results }, { status: allOk ? 200 : 502 });
  } catch (err) {
    console.error('[indexnow] Unexpected error:', err);
    return NextResponse.json({ ok: false, error: 'Unexpected error' }, { status: 500 });
  }
}
