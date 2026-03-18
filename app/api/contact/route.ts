import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { name, business, email, message, source } = await req.json();

    if (!email || !name) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Email TO YOU — notification with full lead details
    await resend.emails.send({
      from: 'WebCraft HR <noreply@webcraft.hr>',
      to: process.env.NOTIFY_EMAIL!,
      reply_to: email,
      subject: `🆕 Novi upit: ${business || name} (${source === 'exit-intent' ? 'Exit popup' : 'Kontakt forma'})`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body { font-family: 'DM Sans', Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 0; }
            .wrapper { max-width: 560px; margin: 40px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
            .header { background: linear-gradient(135deg, #ee6b1a, #b93c10); padding: 32px; text-align: center; }
            .header h1 { color: white; margin: 0; font-size: 22px; font-weight: 700; }
            .header p { color: rgba(255,255,255,0.8); margin: 6px 0 0; font-size: 14px; }
            .body { padding: 32px; }
            .field { margin-bottom: 20px; }
            .field label { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #999; margin-bottom: 4px; }
            .field p { margin: 0; font-size: 16px; color: #111; font-weight: 500; }
            .message-box { background: #f9f9f9; border-left: 3px solid #ee6b1a; padding: 12px 16px; border-radius: 4px; }
            .message-box p { font-size: 15px; color: #444; line-height: 1.6; }
            .cta { text-align: center; margin-top: 28px; }
            .cta a { display: inline-block; background: #ee6b1a; color: white; padding: 12px 28px; border-radius: 999px; font-weight: 700; font-size: 14px; text-decoration: none; }
            .footer { background: #f9f9f9; padding: 20px 32px; text-align: center; font-size: 12px; color: #bbb; border-top: 1px solid #eee; }
          </style>
        </head>
        <body>
          <div class="wrapper">
            <div class="header">
              <h1>🆕 Novi upit s web stranice</h1>
              <p>${new Date().toLocaleString('hr-HR', { timeZone: 'Europe/Zagreb' })}</p>
            </div>
            <div class="body">
              <div class="field">
                <label>Ime</label>
                <p>${name}</p>
              </div>
              <div class="field">
                <label>Naziv biznisa</label>
                <p>${business || '—'}</p>
              </div>
              <div class="field">
                <label>Email</label>
                <p><a href="mailto:${email}" style="color:#ee6b1a;">${email}</a></p>
              </div>
              ${message && message !== 'Exit intent popup' ? `
              <div class="field">
                <label>Poruka</label>
                <div class="message-box"><p>${message.replace(/\n/g, '<br/>')}</p></div>
              </div>
              ` : ''}
              <div class="field">
                <label>Izvor</label>
                <p>${source === 'exit-intent' ? 'Exit intent popup' : 'Kontakt forma'}</p>
              </div>
              <div class="cta">
                <a href="mailto:${email}?subject=Re: Vaš upit za web stranicu">Odgovori odmah →</a>
              </div>
            </div>
            <div class="footer">
              WebCraft HR · webcraft.hr
            </div>
          </div>
        </body>
        </html>
      `,
    });

    // Auto-reply TO THE CLIENT — confirms you received their inquiry
    await resend.emails.send({
      from: 'WebCraft HR <noreply@webcraft.hr>',
      to: email,
      subject: source === 'exit-intent'
        ? 'Vaš zahtjev za besplatni pregled je primljen! 🎉'
        : 'Primili smo vaš upit — javljamo se u roku 24h 🎉',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body { font-family: Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 0; }
            .wrapper { max-width: 560px; margin: 40px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
            .header { background: linear-gradient(135deg, #ee6b1a, #b93c10); padding: 40px 32px; text-align: center; }
            .header h1 { color: white; margin: 0; font-size: 26px; font-weight: 700; }
            .body { padding: 32px; color: #333; line-height: 1.6; }
            .body h2 { font-size: 18px; color: #111; }
            .step { display: flex; gap: 12px; margin-bottom: 16px; align-items: flex-start; }
            .step-num { background: #ee6b1a; color: white; border-radius: 50%; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; flex-shrink: 0; margin-top: 2px; }
            .step-text strong { display: block; font-size: 15px; color: #111; }
            .step-text span { font-size: 13px; color: #888; }
            .whatsapp { background: #f0fdf4; border: 1px solid #86efac; border-radius: 12px; padding: 16px 20px; margin-top: 24px; text-align: center; }
            .whatsapp a { color: #16a34a; font-weight: 700; text-decoration: none; }
            .footer { background: #f9f9f9; padding: 20px 32px; text-align: center; font-size: 12px; color: #bbb; border-top: 1px solid #eee; }
          </style>
        </head>
        <body>
          <div class="wrapper">
            <div class="header">
              <h1>Hvala, ${name.split(' ')[0]}! 🙌</h1>
            </div>
            <div class="body">
              <h2>Primili smo vaš upit za web stranicu.</h2>
              <p>Evo što se događa dalje:</p>

              <div class="step">
                <div class="step-num">1</div>
                <div class="step-text">
                  <strong>Pregledavamo vaš upit</strong>
                  <span>Naš tim je već obaviješten</span>
                </div>
              </div>
              <div class="step">
                <div class="step-num">2</div>
                <div class="step-text">
                  <strong>Izrađujemo besplatni pregled</strong>
                  <span>Pokazujemo kako bi vaša stranica mogla izgledati</span>
                </div>
              </div>
              <div class="step">
                <div class="step-num">3</div>
                <div class="step-text">
                  <strong>Javljamo se u roku 24 sata</strong>
                  <span>Na ovaj email ili WhatsApp — kako vama odgovara</span>
                </div>
              </div>

              <div class="whatsapp">
                Želite brži odgovor? Pišite nam na
                <a href="https://wa.me/385XXXXXXXXX">WhatsApp →</a>
              </div>
            </div>
            <div class="footer">
              WebCraft HR · webcraft.hr · info@webcraft.hr
            </div>
          </div>
        </body>
        </html>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Resend error:', error);
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 });
  }
}
