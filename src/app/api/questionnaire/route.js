const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const json = (body, status) => Response.json(body, { status });

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  const { name, email, projectType, answers = {} } = body || {};

  if (!name || !email || !projectType) {
    return json({ error: 'Missing required fields' }, 400);
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  if (!RESEND_API_KEY) {
    return json({ error: 'Email service not configured' }, 500);
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeType = escapeHtml(projectType);

  const answersHtml = Object.entries(answers)
    .filter(([, v]) => v)
    .map(
      ([q, a]) => `
      <div style="margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid #eee;">
        <p style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#999;margin:0 0 6px;">${escapeHtml(q)}</p>
        <p style="font-size:15px;color:#1a1a1a;margin:0;line-height:1.6;">${escapeHtml(a)}</p>
      </div>`,
    )
    .join('');

  const wrap = (content) => `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:600px;margin:0 auto;padding:40px 32px;color:#1a1a1a;">
      ${content}
    </div>`;

  const ownerHtml = wrap(`
    <h2 style="font-size:22px;font-weight:700;margin:0 0 4px;">New brief: ${safeType}</h2>
    <p style="color:#888;margin:0 0 28px;font-size:14px;">Submitted via olusworks.xyz/client</p>
    <div style="background:#f5f5f5;border-radius:10px;padding:16px 20px;margin-bottom:32px;">
      <p style="margin:0 0 8px;font-size:14px;"><strong>Name:</strong> ${safeName}</p>
      <p style="margin:0 0 8px;font-size:14px;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color:#1a1a1a;">${safeEmail}</a></p>
      <p style="margin:0;font-size:14px;"><strong>Project:</strong> ${safeType}</p>
    </div>
    ${answersHtml}
  `);

  const clientHtml = wrap(`
    <h2 style="font-size:22px;font-weight:700;margin:0 0 12px;">Got it, ${safeName}.</h2>
    <p style="color:#555;margin:0 0 28px;font-size:15px;line-height:1.7;">Thanks for filling out the brief. Here's a copy of your answers for reference. I'll review everything and be in touch within 1–2 business days.</p>
    <div style="background:#f5f5f5;border-radius:10px;padding:14px 20px;margin-bottom:32px;">
      <p style="margin:0;font-size:14px;"><strong>Project type:</strong> ${safeType}</p>
    </div>
    ${answersHtml}
    <p style="color:#aaa;font-size:13px;margin-top:40px;border-top:1px solid #eee;padding-top:24px;">
      Oluwanifemi Osunsanya<br>
      <a href="https://olusworks.xyz" style="color:#aaa;">olusworks.xyz</a>
    </p>
  `);

  const send = async (to, subject, html) => {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from: 'Oluwanifemi <olu@olusworks.xyz>', to, subject, html }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  };

  try {
    await Promise.all([
      send('Olu@olusworks.xyz', `New ${projectType} brief from ${name}`, ownerHtml),
      send(email, `Your brief is in. I'll be in touch`, clientHtml),
    ]);
    return json({ success: true }, 200);
  } catch (err) {
    console.error(err);
    return json({ error: 'Failed to send' }, 500);
  }
}
