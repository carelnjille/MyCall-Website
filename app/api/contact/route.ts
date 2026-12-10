import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Veuillez entrer votre nom.'),
  email: z.string().trim().email('Veuillez entrer une adresse e-mail valide.'),
  phone: z.string().trim().optional().default(''),
  company: z.string().trim().optional().default(''),
  message: z.string().trim().min(10, 'Veuillez décrire votre besoin (10 caractères minimum).'),
  website: z.string().optional().default(''), // champ anti-spam honeypot
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Données invalides.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, phone, company, message, website } = parsed.data;

    // Si le honeypot est rempli, on ignore silencieusement comme succès pour tromper les bots
    if (website && website.trim().length > 0) {
      return NextResponse.json({ ok: true, filtered: true }, { status: 200 });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'mycall.supports@gmail.com';
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'MyCall <onboarding@resend.dev>';

    if (resendApiKey) {
      const resend = new Resend(resendApiKey);
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject: `Nouveau message MyCall : ${name}${company ? ` (${company})` : ''}`,
        text: [
          `Nom : ${name}`,
          `E-mail : ${email}`,
          `Téléphone : ${phone || 'Non renseigné'}`,
          `Entreprise : ${company || 'Non renseignée'}`,
          '',
          'Message :',
          message,
        ].join('\n'),
      });

      if (error) {
        console.error('[MyCall /api/contact] Erreur Resend :', error);
        return NextResponse.json(
          { ok: false, error: "Impossible d'envoyer votre message pour le moment." },
          { status: 500 }
        );
      }

      return NextResponse.json({ ok: true, mode: 'resend' }, { status: 200 });
    }

    // Fallback sans clé Resend : journalisation claire côté serveur
    console.log('[MyCall /api/contact] RESEND_API_KEY absente, soumission reçue :', {
      name,
      email,
      phone,
      company,
      message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true, mode: 'console' }, { status: 200 });
  } catch (error) {
    console.error('[MyCall /api/contact] Erreur inattendue :', error);
    return NextResponse.json(
      { ok: false, error: 'Une erreur serveur est survenue.' },
      { status: 500 }
    );
  }
}
