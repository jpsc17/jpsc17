import type { IncomingMessage, ServerResponse } from 'node:http';

interface ApiRequest extends IncomingMessage {
  method?: string;
}

interface SpotifyImage {
  url: string;
}

interface SpotifyArtist {
  name: string;
}

interface SpotifyTrack {
  name: string;
  artists: SpotifyArtist[];
  album: {
    name: string;
    images: SpotifyImage[];
  };
  external_urls: {
    spotify: string;
  };
}

const DEFAULT_ORIGINS = [
  'https://jpgomes.vercel.app',
  'https://jpsc17.vercel.app',
  'https://jpsc17.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
];

function applyCors(req: ApiRequest, res: ServerResponse, methods: string) {
  const origin = req.headers.origin;
  const configured = process.env.ALLOWED_ORIGINS?.split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  if (configured && configured.length > 0) {
    if (origin && configured.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
    }
  } else if (
    origin &&
    (DEFAULT_ORIGINS.includes(origin) || origin.endsWith('.vercel.app'))
  ) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  } else {
    res.setHeader('Access-Control-Allow-Origin', '*');
  }

  res.setHeader('Access-Control-Allow-Methods', methods);
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(payload));
}

async function getAccessToken(
  clientId: string,
  clientSecret: string,
  refreshToken: string,
): Promise<string> {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    }),
  });

  if (!response.ok) {
    throw new Error(`Spotify token refresh failed: ${response.status}`);
  }

  const data = (await response.json()) as { access_token?: string };
  if (!data.access_token) {
    throw new Error('Missing access_token in Spotify response');
  }
  return data.access_token;
}

function serializeTrack(track: SpotifyTrack, isPlaying: boolean) {
  return {
    isPlaying,
    title: track.name,
    artist: track.artists.map((artist) => artist.name).join(', '),
    album: track.album?.name ?? '',
    albumImageUrl: track.album?.images?.[0]?.url ?? '',
    songUrl: track.external_urls?.spotify ?? '',
  };
}

export default async function handler(req: ApiRequest, res: ServerResponse) {
  applyCors(req, res, 'GET, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim();
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET?.trim();
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN?.trim();

  if (!clientId || !clientSecret || !refreshToken) {
    sendJson(res, 503, { error: 'Spotify credentials not configured' });
    return;
  }

  try {
    const accessToken = await getAccessToken(clientId, clientSecret, refreshToken);
    const authHeader = { Authorization: `Bearer ${accessToken}` };

    const currentRes = await fetch('https://api.spotify.com/v1/me/player/currently-playing', {
      headers: authHeader,
    });

    if (currentRes.status === 200) {
      const currentData = (await currentRes.json()) as {
        is_playing?: boolean;
        item?: SpotifyTrack | null;
      };

      if (currentData?.item) {
        res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=30');
        sendJson(res, 200, serializeTrack(currentData.item, Boolean(currentData.is_playing)));
        return;
      }
    }

    const recentRes = await fetch(
      'https://api.spotify.com/v1/me/player/recently-played?limit=1',
      { headers: authHeader },
    );

    if (!recentRes.ok) {
      sendJson(res, 502, { error: 'Failed to fetch recently played track' });
      return;
    }

    const recentData = (await recentRes.json()) as {
      items?: Array<{ track?: SpotifyTrack }>;
    };
    const lastTrack = recentData?.items?.[0]?.track;

    if (!lastTrack) {
      sendJson(res, 204, null);
      return;
    }

    res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=30');
    sendJson(res, 200, serializeTrack(lastTrack, false));
  } catch {
    sendJson(res, 500, { error: 'Internal error fetching Spotify telemetry' });
  }
}
