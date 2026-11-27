# MyCall — Site web officiel

Site vitrine et tunnel de conversion pour **MyCall**, agence québécoise spécialisée dans l'automatisation des appels d'entreprises par agents vocaux IA (prise d'appels 24/7, réservation de rendez-vous, réponses aux questions, envoi d'e-mails Gmail, qualification de leads).

## Stack technique

- **Next.js (App Router) + TypeScript**
- **Tailwind CSS v4** (tokens CSS dans `app/globals.css`)
- **Framer Motion** (menu plein écran, accordéon FAQ, notifications iPhone, compteurs de statistiques, respect de `prefers-reduced-motion`)
- **Embla Carousel** (carrousels services, avis clients et tarification mobile)
- **lucide-react** (icônes)
- **react-hook-form + zod** (validation du formulaire de contact en français)
- **Resend** via la route API `/api/contact` (avec champ anti-spam honeypot et repli `console.log` si `RESEND_API_KEY` est absente)

## Installation et lancement en local

```bash
npm install
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000).

### Vérifications qualité

```bash
npm run typecheck
npm run lint
npm run build
```

## Variables d'environnement

Copiez `.env.example` vers `.env.local` pour configurer l'envoi d'e-mails en production :

| Variable | Obligatoire | Description |
|---|---|---|
| `RESEND_API_KEY` | Non (recommandé en prod) | Clé API Resend. Si absente, `/api/contact` journalise simplement la soumission dans la console serveur (`mode: 'console'`). |
| `CONTACT_TO_EMAIL` | Non | Adresse e-mail de destination recevant les demandes du formulaire (par défaut `bonjour@mycall.ca`). |
| `CONTACT_FROM_EMAIL` | Non | Adresse expéditeur vérifiée sur Resend (par défaut `MyCall <onboarding@resend.dev>`). |
| `NEXT_PUBLIC_SITE_URL` | Non | URL canonique utilisée pour les métadonnées Open Graph, `sitemap.xml` et `robots.txt` (par défaut `https://mycall.ca`). |

## Modifier le contenu (`/content/*.ts`)

Tout le contenu éditable est centralisé dans le dossier `/content/` et marqué `TODO` pour les données d'exemple à remplacer :

- `content/site.ts` : marque, slogans, navigation, coordonnées, texte du hero et du positionnement.
- `content/trust.ts` : note en étoiles et mention de confiance sous le slogan du hero.
- `content/logos.ts` : logos du bandeau défilant (`/public/logos/*.svg`).
- `content/stats.ts` : les 4 statistiques animées sur la page d'accueil.
- `content/services.ts` : cartes du carrousel de services et des 3 sections de `/services`.
- `content/notifications.ts` : notifications animées du téléphone iPhone sur la page d'accueil.
- `content/reviews.ts` : avis clients du carrousel et témoignages d'autorités empilés.
- `content/pricing.ts` : texte d'introduction et forfaits (`Starter`, `Pro`, `Business`).
- `content/faq.ts` : questions fréquentes et réponses de l'accordéon.
- `content/about.ts` & `content/team.ts` : histoire de l'agence, frise chronologique et équipe.
- `content/contact.ts` : textes et personne-contact affichée à côté du formulaire.

## Hypothèses retenues (revue du prompt)

1. **Header identique sur mobile et desktop** : conformément à la section 6 de `MyCall_prompt_Devin.md` (prioritaire sur la capture e-commerce), le header affiche uniquement le logo à gauche et le bouton burger à l'extrême droite sur toutes les largeurs d'écran.
2. **Position de la ligne de confiance dans le Hero** : conformément à la section 7.1 (« Juste en dessous du slogan »), la barre d'étoiles et la mention de confiance sont placées directement sous le titre principal `h1` du Hero.
3. **Suffixe des statistiques** : les 3 statistiques volumétriques affichent `+` après le nombre, et le taux de satisfaction affiche `%` (`98%`) afin de rester cohérent avec l'intitulé « pourcentage de satisfaction ».
4. **Visuels et photos d'exemple** : des visuels vectoriels locaux (`/public/images/hero.svg`, `/public/images/services/*.svg`, `/public/images/avatars/*.svg`, `/public/logos/*.svg`) ont été créés afin que `next/image` fonctionne sans dépendance réseau externe ; `dangerouslyAllowSVG: true` est activé dans `next.config.ts`. À remplacer par de vraies photographies (`/public/images/hero.jpg`, portraits, logos autorisés).
5. **Pages légales** : deux pages `/mentions-legales` et `/confidentialite` (inspirée de la Loi 25 au Québec) ont été ajoutées pour les liens du footer.

## Éléments restant à remplacer avant la mise en ligne

- Photographie principale du Hero (`/public/images/hero.jpg`) et visuels des services (`/public/images/services/*`).
- Logos autorisés dans `/public/logos/` et `content/logos.ts`.
- Chiffres réels dans `content/trust.ts` et `content/stats.ts`.
- Avis clients et témoignages d'autorités dans `content/reviews.ts` (ainsi que leurs portraits).
- Membres de l'équipe, interlocuteur contact et frise chronologique dans `content/team.ts`, `content/about.ts` et `content/contact.ts`.
- Tarifs définitifs et limites des forfaits dans `content/pricing.ts`.
- Coordonnées officielles et textes juridiques dans `content/site.ts`, `app/mentions-legales/page.tsx` et `app/confidentialite/page.tsx`.
