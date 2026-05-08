export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ valid: false });

  const { licenseKey, domain } = req.body || {};
  if (!licenseKey || !domain) return res.status(400).json({ valid: false });

  const master = process.env.LICENSE_MASTER;
  if (!master) return res.status(500).json({ valid: false });

  const ok = licenseKey === master;
  return res.status(200).json({ valid: ok });
}

