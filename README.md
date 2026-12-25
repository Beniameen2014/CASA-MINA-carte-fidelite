Carte de Fidélité PRO - Version Supabase

Système complet de fidélité: PWA client + scanner employé + tableau de bord + SMS automatiques.


Pourquoi Supabase?


PostgreSQL réel (données 100% à vous, exportables à tout moment)

Temps réel intégré (WebSocket)

Edge Functions en TypeScript (SMS Twilio)

Plans gratuits généreux


Installation (15 minutes)

Étape 1: Préparer la base de données


Dashboard Supabase → SQL Editor → New query

Collez tout le contenu de schema.sql → Run

Vérifiez: Table Editor → vous devez voir customers, visits, sms_log ✅


Étape 2: Récupérer les clés


Settings → API

Copiez:
Project URL → dans supabase-config.js (SUPABASE_URL)
anon public key → dans supabase-config.js (SUPABASE_ANON_KEY)


Étape 3: Créer les comptes employés


Authentication → Users → Add user → Create new user

Créez un compte par employé (email + mot de passe fort)

Activez "Auto Confirm User" ou confirmez l'email


Étape 4: Déployer le site

Netlify Drop (recommandé):



https://app.netlify.com/drop

Glissez les fichiers (sans le dossier supabase/)

HTTPS inclus → caméra QR OK ✅


Étape 5: SMS Twilio (optionnel)


Compte Twilio + numéro français (~1€/mois)

Installez la CLI: npm install -g supabase

supabase login puis supabase link --project-ref VOTRE_REF (la ref = les lettres avant .supabase.co dans votre URL)

supabase functions deploy on-visit

supabase secrets set TWILIO_SID=ACxxxxx TWILIO_TOKEN=xxxxx TWILIO_PHONE="+33xxxxxxxxx" RESTAURANT_NAME="Votre Restaurant"

Database → Webhooks → Create new:
Table: visits | Events: INSERT
Type: Supabase Edge Functions → Function: on-visit
Enable → Create


Structure

├── index.html              → Espace client (PWA + temps réel)
├── scan.html               → Scanner employé (connexion requise)
├── admin.html              → Tableau de bord (connexion requise)
├── supabase-config.js      → VOS clés Supabase
├── schema.sql              → Base de données + fonctions + sécurité
├── manifest.json + sw.js   → PWA (écran d'accueil + offline)
├── icons/                  → Icônes de l'app
└── supabase/functions/on-visit/ → SMS automatiques (Edge Function)

Fonctionnalités clés


Temps réel: la carte du client se met à jour instantanément après le scan

Anti-fraude serveur: la fonction increment_visit (PostgreSQL) vérifie 1 scan/jour et bloque les doubles scans simultanés (verrou de ligne)

Atomicité: visite + compteur incrémentés dans la même transaction

Sécurité RLS: seuls les employés connectés modifient les données

SMS: envoyés uniquement aux visites 8, 9 et 10 (coût maîtrisé)


Coûts mensuels

Élément	Coût
Supabase (plan gratuit)	0€ (jusqu'à ~5000 clients actifs)
Netlify	0€
Twilio numéro + SMS	~6€/mois
Total	~6€/mois

Modifier les paramètres


supabase-config.js → LOYALTY_CONFIG (visites, montant)

schema.sql → v_total dans la fonction increment_visit (doit correspondre)


Support

Pour toute question sur le déploiement, contactez le développeur.

