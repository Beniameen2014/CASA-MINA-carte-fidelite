Système de Carte de Fidélité - Restaurant

Installation


Téléchargez les 3 fichiers HTML

Hébergez-les sur n'importe quel serveur web (Netlify, Vercel, GitHub Pages, ou votre propre serveur)

Partagez le lien index.html avec vos clients


Fichiers


index.html : Espace client (inscription + carte de fidélité)

scan.html : Scanner pour les employés

admin.html : Tableau de bord administrateur


Fonctionnalités

Côté Client


Inscription avec nom et téléphone

Carte digitale avec QR code unique

Suivi des visites en temps réel

Notification de récompense


Côté Employé


Scan du QR client (ou saisie manuelle de l'ID)

Validation des visites

Anti-fraude : 1 scan par jour maximum

Historique des scans récents


Côté Admin


Statistiques en temps réel

Liste des clients

Alertes de récompenses en attente

Export CSV des données

Réinitialisation des cartes


Récompense


10 visites = 20€ de crédit d'achat


Personnalisation

Pour modifier les couleurs, changez les codes couleur dans les fichiers CSS :



Couleur principale : #667eea

Couleur secondaire : #764ba2


Base de données (Version production)

Cette version utilise localStorage pour la démo. Pour la production, il faut :



Remplacer localStorage par Firebase ou Supabase

Ajouter un vrai scanner QR (bibliothèque : html5-qrcode)

Ajouter l'envoi de SMS automatiques


Support

Pour toute question, contactez le développeur.

