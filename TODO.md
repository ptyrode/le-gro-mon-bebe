# TODO — Lé gro mon bébé

> En ligne : **https://le-gro-mon-bebe.vercel.app/** — redéploiement automatique à chaque push sur `main`.
>
> Ce fichier ne liste que ce qui reste à faire. Le fonctionnement et les décisions produit sont décrits dans [`README.md`](README.md).

- [ ] **Modifier les données et les images sans redéployer, via un back-office Payload.** Sert aussi de test pour le deuxième projet (album photo), où la saisie se fera par quelqu'un qui n'est pas développeur.
    - **Pourquoi Payload et pas Strapi** : Strapi est un serveur à part, qui ne tourne pas sur Vercel (à héberger ailleurs, deuxième déploiement). Payload s'installe dans l'appli Next.js (`/admin`, même déploiement), avec de vrais comptes utilisateurs et des contrôles avant enregistrement.
    - **Stockage** : Postgres Neon (marketplace Vercel) pour les données, Vercel Blob pour les images (`@payloadcms/storage-vercel-blob`). L'URL d'une image change à chaque remplacement : plus besoin de changer la version du cache du service worker.
    - **Prérequis** : Payload 3.94 exige **Next ≥ 16.4.5**, le projet est en 16.2.9.
    - **Conséquence** : la base devient la référence. Les JSON de `src/data/` et les images de `public/images/` ne servent plus qu'à remplir la base une fois.
    - **Étapes** :
        1. Monter Next en 16.4.x, seul, et vérifier que tout fonctionne (commit à part).
        2. Installer Neon et un store Blob par la marketplace Vercel, puis Payload.
        3. Décrire les collections (catégories, items, croissance, blagues de poids) ; écrire le script qui remplit la base depuis les JSON et envoie les images sur Blob.
        4. Brancher l'appli sur Payload au lieu des JSON : le serveur intègre les données à la page, l'appli doit rester utilisable hors ligne et les notifications calculées sur le téléphone.
        5. Porter les règles de `scripts/audit-data.mjs` dans les contrôles d'enregistrement (aucun item hors tolérance, bébé ne rétrécit jamais), avec un message clair à la saisie. Créer le compte de la compagne de Pierrick.
