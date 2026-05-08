export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ valid: false });

  const { licenseKey, domain } = req.body || {};
  if (!licenseKey || !domain) return res.status(400).json({ valid: false });

  const raw = process.env.LICENSES_JSON;
  if (!raw) return res.status(500).json({ valid: false });

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return res.status(500).json({ valid: false });
  }

  const licenses = Array.isArray(data.licenses) ? data.licenses : [];
  const lic = licenses.find(x => x && x.key === licenseKey);

  if (!lic || lic.disabled) return res.status(200).json({ valid: false });

  const allowedDomains = Array.isArray(lic.domains) ? lic.domains : [];
  if (allowedDomains.length && !allowedDomains.includes(domain)) {
    return res.status(200).json({ valid: false });
  }

  const exp = lic.expiresAt ? Date.parse(lic.expiresAt) : null;
  if (exp && Number.isFinite(exp) && Date.now() > exp) {
    return res.status(200).json({ valid: false, reason: "expired" });
  }

  return res.status(200).json({ valid: true });
}
