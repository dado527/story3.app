import type { NextApiRequest, NextApiResponse } from 'next';

type Movie = { title: string; year: string };

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { q } = req.query;
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    return res.status(200).json({ movies: [], note: 'TMDB_API_KEY not set: movie search disabled.' });
  }
  if (!q || typeof q !== 'string' || q.length < 3) {
    return res.status(200).json({ movies: [] });
  }
  try {
    const url = new URL('https://api.themoviedb.org/3/search/movie');
    url.searchParams.set('api_key', apiKey);
    url.searchParams.set('query', q);
    url.searchParams.set('language', 'en-US');
    url.searchParams.set('include_adult', 'false');
    const r = await fetch(url.toString(), { headers: { 'Accept': 'application/json' } });
    const data = await r.json();
    const movies: Movie[] = (data?.results || []).slice(0, 5).map((m: any) => ({
      title: m.title,
      year: (m.release_date || '').split('-')[0] || ''
    }));
    return res.status(200).json({ movies });
  } catch (e: any) {
    return res.status(200).json({ movies: [], error: e?.message || 'search failed' });
  }
}
