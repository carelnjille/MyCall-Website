# Mission : construire le site web de MyCall

## 1. Contexte

**MyCall** est une agence qui automatise la gestion des appels des entreprises grâce à des **agents vocaux IA** : prise d'appels, réservation de rendez-vous, réponses aux questions, envoi d'e-mails (Gmail), qualification de leads, etc.

- **Cible** : petites entreprises de services au Québec (cliniques dentaires, plomberie, CVC, cabinets d'avocats, centres médico-esthétiques, gestion immobilière, cliniques vétérinaires).
- **Offre** : installation gratuite, essai gratuit d'un mois, abonnement mensuel.
- **Langue du site** : français (Québec, `fr-CA`). Tout le contenu est en français.
- **Objectif du site** : inspirer confiance et convertir le visiteur vers la **page Tarification** puis vers le **formulaire de contact / l'essai gratuit**.

Tu es un développeur front-end senior avec un très bon sens du design. Livre un site réel, propre, rapide et prêt à déployer, pas une maquette.

## 2. Règles de travail

1. **Prends les décisions toi-même.** Ne pose pas de questions. Quand un point est ambigu, choisis l'option la plus raisonnable et note-la dans `README.md` sous « Hypothèses ».
2. **Les captures jointes servent de référence de structure et de style**, pas de modèle à copier. Ne reprends ni les marques (LYNIQ, spacegoods, ChatGPT), ni les logos, ni les textes, ni les photos. Inspire-toi de la mise en page, des composants et du niveau de finition.
3. **Aucun faux chiffre ni faux témoignage en dur dans les composants.** Tout le contenu éditable (statistiques, avis, logos, équipe, tarifs) vit dans des fichiers de contenu (`/content/*.ts`) avec des valeurs d'exemple clairement marquées `// TODO: remplacer par des données réelles`.
4. Code propre, typé, composants réutilisables, aucune duplication de blocs (la FAQ, les tarifs et le formulaire apparaissent sur plusieurs pages : un seul composant chacun).

## 3. Stack technique

- **Next.js (App Router) + TypeScript**
- **Tailwind CSS** avec des design tokens (variables CSS)
- **Framer Motion** pour les animations
- **Embla Carousel** pour tous les carrousels
- **lucide-react** pour les icônes
- **react-hook-form + zod** pour les formulaires
- Envoi du formulaire de contact via une **route API** (`/api/contact`) utilisant **Resend** si la variable `RESEND_API_KEY` existe, sinon un simple `console.log` avec un message clair dans le README. Ajoute un champ anti-spam (honeypot).
- Déploiement prévu sur **Vercel**.

## 4. Direction artistique

Sensation : **premium, moderne, tech et rassurant**. Beaucoup d'espace, typographie forte, contrastes nets.

| Token | Valeur proposée |
|---|---|
| `--bg-dark` | `#0B0B0F` |
| `--bg-light` | `#FFFFFF` |
| `--text-muted` | `#6B7280` (gris des petits textes) |
| `--accent` | `#FF5A36` (orange-corail, utilisé pour les « + », liens-flèches, CTA secondaires) |
| Arrondis | cartes `24px`, boutons en pilule (`9999px`) |

- **Typographie** : une police sans-serif moderne via `next/font` (ex. *Inter* ou *Plus Jakarta Sans*). Titres très gras, serrés ; petits textes en gris.
- **Petites étiquettes de section** : texte en capitales avec un petit crochet orange `⌝` devant (ex. `⌝ CONTACTEZ-NOUS`).
- **Mobile-first** : les captures de référence sont des vues mobiles. Teste 360 px, 768 px, 1280 px et 1536 px.
- Respecte `prefers-reduced-motion` : désactive les animations de défilement et de rotation si demandé.

## 5. Correspondance captures → sections

Joins les 6 captures à la tâche. Les fichiers correspondent ainsi :

| Fichier | Ce qu'il montre | À utiliser pour |
|---|---|---|
| `Screenshot_20261024-193711.jpg` | Bannière d'un site e-commerce : image plein écran, logo centré, burger à gauche, titre en capitales, ligne de confiance (« Excellent ★★★★★ 4,5 sur 5 »), gros bouton blanc avec flèche | **Home : bannière (hero)** |
| `Screenshot_20261024-190606.jpg` | Téléphone style iPhone, écran flou et translucide, grosse heure, carte de notification blanche arrondie avec une 2e carte plus fine qui dépasse dessous | **Home : téléphone à notifications** |
| `Screenshot_20261024-193306.jpg` | Carrousel de cartes photo arrondies avec pastille translucide (emoji + libellé) en haut, phrase-promesse en bas sur l'image, début de la carte suivante visible à droite ; au-dessus : étiquette, titre, sous-titre gris | **Home : carrousel des services** et **page Services** |
| `Screenshot_20261024-202521.jpg` | Carte de tarif : prix en grand avec « / mois », bouton noir en pilule avec chevron, ligne « Tout dans X et : », liste à coches, mention « Des limites s'appliquent » | **Carrousel Tarification** (Home + page Tarification) |
| `Screenshot_20261024-191824.jpg` | FAQ en accordéon : questions séparées par des filets fins, icône « + » orange à droite, bouton orange en pilule « Poser une question » avec flèche | **FAQ** |
| `Screenshot_20261024-191943.jpg` | Fond sombre, étiquette à crochet orange, énorme titre blanc, paragraphe gris, avatar + nom + fonction d'un contact, formulaire à champs soulignés, lien-flèche « Entrer en contact » | **Formulaire de contact** (Home + page Contact) |

**Sections sans capture de référence** (conçois-les toi-même, dans le même style) : bande de logos défilants, statistiques, bloc de positionnement, avis clients, témoignages d'autorités, footer, pages About.

## 6. Architecture du site

Pages : `/` (Home), `/services`, `/a-propos`, `/tarification`, `/contact`.

Composants partagés : `Header` (logo + burger), `Footer`, `PricingCarousel`, `FAQ`, `ContactForm`, `SectionHeading`, `GradientHairline`.

### Header (toutes les pages)
- Ligne unique : **logo à gauche**, **menu burger à l'extrême droite**, y compris sur desktop.
- Le burger ouvre un menu plein écran animé (liens : Accueil, Services, À propos, Tarification, Contact) + bouton « Essai gratuit ».
- Header collant, fond translucide flou après un léger défilement.

## 7. Page Home (`/`) : dans cet ordre exact

### 7.1 Bannière (hero) — réf. `193711`
- Image de fond réaliste liée au **centre d'appels / service client** (utilise une image libre de droits depuis `/public/images/hero.jpg`, placeholder d'abord ; assombris-la avec un dégradé pour garantir la lisibilité du texte).
- Header au-dessus (logo gauche, burger droite).
- **Au centre** : la proposition de valeur / slogan / promesse, en grand (propose un slogan fort en français, ex. « Aucun appel manqué. Chaque appel devient une opportunité. »), un sous-titre court, un bouton principal blanc avec flèche (« Essai gratuit d'un mois » → `/tarification`).
- **Juste en dessous du slogan** : la **ligne de confiance (trust)** : note en étoiles + mention du type « Ils nous font confiance » (valeurs depuis `/content/trust.ts`).

### 7.2 Bandeau de logos défilants
- Directement sous la bannière : une ligne avec des logos qui **défilent en continu** (marquee infini, pause au survol) : médias, entreprises internationales, entreprises d'IA du domaine.
- Utilise des logos en niveaux de gris, de simples placeholders texte/SVG dans `/public/logos/` (`// TODO: remplacer par des logos réels et autorisés`).

### 7.3 Ligne fine dégradée
- Un filet horizontal très fin qui **se fond dans les bords** : transparent aux extrémités, visible seulement au milieu (`linear-gradient(90deg, transparent, couleur, transparent)`). Composant `GradientHairline`.

### 7.4 Texte de présentation + bouton
- Un paragraphe qui explique ce que fait MyCall, suivi d'un bouton menant vers **`/tarification`**.

### 7.5 Statistiques
- Une **colonne** de 4 statistiques : nombre d'entreprises qui utilisent le service, nombre d'appels / clients / opportunités gérés par jour, pourcentage de satisfaction, nombre de minutes d'appels par mois.
- Pour chaque statistique : **le chiffre suivi d'un « + »** (animation de compteur au défilement), l'**intitulé émotionnel en gras**, puis une **petite ligne explicative** en gris dessous.
- Données dans `/content/stats.ts`, marquées `TODO`.

### 7.6 Bloc de positionnement
- Le **nom MyCall et son positionnement** en très grands caractères (statement typographique pleine largeur).

### 7.7 Carrousel des services — réf. `193306`
- Carrousel de cartes avec la mise en page de la capture : photo arrondie en fond, **pastille translucide en haut avec un symbole/icône + nom du service**, puis une **promesse en titre** qui appuie sur une douleur du client, puis **en plus petit** l'explication de la fonctionnalité concrète qui y répond.
- Services à couvrir (les plus importants) : prise d'appels, réservation de rendez-vous, réponses aux questions, envoi d'e-mails Gmail, qualification de leads, et 1 ou 2 autres pertinents.
- Exemple de carte : pastille « 📞 Prise d'appels » / titre « Fini les appels perdus, même à 2 h du matin. » / texte « L'agent répond instantanément 24 h/24, 7 j/7 et transmet un résumé. »
- Défilement tactile, flèches sur desktop, la carte suivante dépasse toujours à droite.
- En-tête de section : étiquette + titre + sous-titre gris comme dans la capture.

### 7.8 Téléphone à notifications — réf. `190606`
- Un **téléphone style iPhone 15** (cadre noir, Dynamic Island) construit en CSS/SVG.
- **Écran transparent et flouté** (`backdrop-filter: blur`) laissant voir un fond en dégradé, avec une grande heure en haut.
- Dessus, des **cartes de notification blanches arrondies qui apparaissent à tour de rôle** : l'une entre, reste quelques secondes, puis laisse la place à la suivante (empilement, léger effet de rotation/profondeur, avec une carte plus fine visible derrière comme sur la capture). Boucle infinie.
- Notifications distinctes, en français (dans `/content/notifications.ts`), par exemple :
  - « Appel reçu — Un nouveau client vient d'appeler, résumé prêt. »
  - « Réservation faite — Rendez-vous confirmé jeudi à 14 h. »
  - « E-mail envoyé — Confirmation envoyée à votre client. »
  - « Lead qualifié — Demande de devis validée. »

### 7.9 Avis clients (carrousel épuré)
- Cartes sobres et professionnelles : **nombre d'étoiles en haut, témoignage au centre, nom puis fonction en bas**.
- Carrousel avec points de pagination.

### 7.10 Témoignages d'autorités
- Série de témoignages de personnes de référence, empilés verticalement. Pour chacun : **une photo**, **une carte avec le texte du commentaire**, et **sous cette carte une carte plus fine** avec uniquement **le nom et la fonction**.

### 7.11 Carrousel de tarification
- Composant `PricingCarousel` (voir §10).

### 7.12 FAQ — réf. `191824`
- Composant `FAQ` (voir §11), placé **sous** le carrousel de tarification.

### 7.13 Formulaire de contact — réf. `191943`
- Composant `ContactForm` (voir §12), placé sous la FAQ.

### 7.14 Footer
- Composant `Footer` (voir §13).

## 8. Page Services (`/services`)

Trois sections, chacune avec **le titre en haut et un petit texte gris dessous** :
1. **Nos meilleurs services**
2. **Nos fonctionnalités les plus utilisées**
3. **Nos services les plus utilisés**

Chaque section présente ses éléments en grille de cartes (icône, titre, courte description), en réutilisant le style des cartes du carrousel de services. Termine la page par un appel à l'action vers `/tarification`.

## 9. Page À propos (`/a-propos`)

1. **Histoire de l'agence** : texte + frise chronologique simple (contenu d'exemple à remplacer).
2. **Présentation des services** : version condensée des services avec lien vers `/services`.
3. **Présentation du personnel** : grille de cartes (photo, nom, fonction, courte bio), données dans `/content/team.ts`.

## 10. Page Tarification (`/tarification`) et composant `PricingCarousel` — réf. `202521`

- En haut : **un court texte d'introduction** (installation gratuite, essai gratuit d'un mois, sans engagement caché).
- Puis un **carrousel de cartes de tarifs** construites comme la capture :
  - en haut de chaque carte, un **logo noir sur blanc de style « bonhomme »** (pictogramme de personne stylisé qui évolue selon le forfait : 1 personne, 2 personnes, petite équipe) ;
  - nom du forfait ;
  - **prix en très grand** suivi de « / mois » en petit gris ;
  - **bouton noir en pilule** avec chevron (« Commencer » ou « Essai gratuit ») ;
  - ligne « Tout dans [forfait précédent] et : » puis **liste à coches** des fonctionnalités ;
  - petite mention en bas (« Des limites s'appliquent »).
- **3 forfaits d'exemple** : *Starter*, *Pro* (badge « Populaire », mis en avant), *Business*. Prix d'exemple dans `/content/pricing.ts` : 149 $, 299 $, 499 $ par mois, marqués `TODO: valider`.
- Carrousel en défilement horizontal sur mobile, 3 cartes côte à côte sur desktop.

## 11. Composant `FAQ` — réf. `191824`

- Accordéon accessible (clavier + ARIA).
- Chaque question sur une ligne séparée par un **filet fin**, avec un **« + » orange à droite** qui se transforme en « × » à l'ouverture.
- Au-dessus ou en dessous : bouton orange en pilule avec icône flèche coudée **« Poser une question »** (ouvre la section contact).
- 6 à 8 questions d'exemple pertinentes (comment fonctionne l'agent vocal, délai de mise en place, intégration avec l'agenda et les outils existants, sécurité des données, que se passe-t-il si l'IA ne sait pas répondre, langues supportées, tarifs et essai gratuit). Données dans `/content/faq.ts`.

## 12. Page Contact (`/contact`) et composant `ContactForm` — réf. `191943`

- Fond sombre, étiquette `⌝ CONTACTEZ-NOUS`, **grand titre blanc**, court paragraphe gris.
- Une personne-contact : avatar rond, nom, fonction (données d'exemple).
- **Formulaire** à champs soulignés, labels en gris : Nom *, E-mail *, Téléphone, Entreprise, Message *. Lien-bouton avec flèche coudée orange **« Entrer en contact »**.
- Validation en français, états de chargement / succès / erreur, accessible au clavier.
- Sur la page Contact : un **petit texte** puis le formulaire (rien d'autre n'est requis).

## 13. Footer

Fond sombre. Logo + phrase de positionnement, colonnes de liens (Pages, Services, Contact), coordonnées, réseaux sociaux, mentions légales / confidentialité (pages simples), © année MyCall.

## 14. Exigences non fonctionnelles

- **Performance** : score Lighthouse ≥ 90 (mobile) en performance, accessibilité, bonnes pratiques et SEO. Images via `next/image`, lazy-loading, polices optimisées.
- **Accessibilité** : contraste suffisant, focus visible, textes alternatifs, navigation clavier, `aria-label` sur le burger et les carrousels.
- **SEO** : balises `title` et `description` par page, Open Graph, `sitemap.xml`, `robots.txt`, données structurées `Organization`.
- **Animations** : fluides, discrètes, jamais bloquantes ; animations d'apparition au défilement.
- **Qualité** : ESLint + Prettier, pas d'erreurs TypeScript, build de production sans avertissement.

## 15. Livrables

1. Code complet dans le dépôt, qui se lance avec `npm install && npm run dev`.
2. `README.md` : installation, variables d'environnement (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`), comment modifier le contenu (`/content/*.ts`), liste des hypothèses.
3. Site déployé sur Vercel avec le lien de prévisualisation, et un court récapitulatif de ce qui reste à remplacer (images, logos, chiffres, avis, équipe, tarifs).

## 16. Critères d'acceptation

- [ ] Les 5 pages existent et respectent l'ordre des sections décrit ci-dessus.
- [ ] Le header affiche le logo à gauche et le burger à l'extrême droite sur toutes les tailles d'écran.
- [ ] La bannière, le téléphone à notifications, le carrousel de services, les cartes de tarifs, la FAQ et le formulaire reprennent clairement la structure des captures de référence, sans en copier la marque ni les textes.
- [ ] Les logos défilent, les statistiques s'animent, les notifications tournent en boucle.
- [ ] Le carrousel de tarification et la FAQ apparaissent sur Home et le bouton de Home mène bien à `/tarification`.
- [ ] Le formulaire valide, envoie et affiche un retour à l'utilisateur.
- [ ] Aucune donnée fictive n'est présentée comme réelle sans marqueur `TODO` dans le code.
- [ ] Le site est entièrement utilisable sur mobile.
