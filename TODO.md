# TODO — Lé gro mon bébé

> En ligne : **https://le-gro-mon-bebe.vercel.app/** — redéploiement automatique à chaque push sur `main`.
>
> Ce fichier ne liste que ce qui reste à faire. Le fonctionnement et les décisions produit sont décrits dans [`README.md`](README.md).

- [ ] **Modifier les données et les images sans redéployer.** Stockage retenu : Vercel Blob, pour les JSON (environ 70 Ko, trop pour Global Config) comme pour les images, dont l'URL change à chaque remplacement, ce qui dispense de changer la version du cache du service worker. Le serveur lit les données et les intègre à la page : l'appli reste utilisable hors ligne. L'audit (`scripts/audit-data.mjs`) doit bloquer toute publication. **Reste à trancher** : publier depuis le repo par un script local (le repo reste la référence), ou par une page d'admin protégée, utilisable depuis le téléphone (Blob devient la référence).
