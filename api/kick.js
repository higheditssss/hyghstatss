// Using a CORS proxy to bypass Cloudflare protection
const PROXY = 'https://corsproxy.io/?';

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Content-Type', 'application/json');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { user } = req.query;

  if (!user) {
    return res.status(400).json({ error: 'missing user' });
  }

  const slug = user.toLowerCase().replace(/[^a-z0-9_\-]/g, '');

  // Try multiple API versions
  const endpoints = [
    `https://kick.com/api/v2/channels/${slug}`,
    `https://kick.com/api/v1/channels/${slug}`
  ];

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(PROXY + encodeURIComponent(endpoint), {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });

      if (response.ok) {
        const data = await response.json();
        res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate');
        return res.status(200).json(data);
      }

      // Try next endpoint
      if (response.status === 404) {
        continue;
      }

    } catch (e) {
      console.error(`Error with ${endpoint}:`, e.message);
      continue;
    }
  }

  // All endpoints failed
  return res.status(404).json({ 
    error: 'user_not_found',
    message: `Could not load ${slug}. Check the username and try again.`
  });
}
