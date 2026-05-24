# ✈️ Skywings Airways — Plateforme d'Évasion Civilisée & IA de Voyage

Bienvenue sur le dépôt de **Skywings**, une plateforme web moderne, fluide et hautement immersive dédiée à la planification de trajets aériens et à la génération de carnets de voyages personnalisés par l'intelligence artificielle.

Conçu sous les standards esthétiques les plus prestigieux de l'aviation civile, ce projet full-stack combine une expérience de réservation de vols directs, un plan de cabine interactif, une gestion complète des bagages et billets, et un assistant de voyage propulsé par les modèles **Gemini AI**.

---

## 🎨 Identité Visuelle & Design

<p align="center">
  <img src="src/assets/images/skywings_logo_new_1779612465647.png" alt="Logo Skywings Premium" width="180" style="border-radius: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.05);" />
</p>

Le logo représente l'élégance aérienne : des ailes stylisées en bleu profond et lignes dorées, évoquant la sécurité, la technologie et le confort des hautes altitudes.

<p align="center">
  <img src="src/assets/images/skywings_hero_plane_1779610699690.png" alt="Aperçu Skywings Hero" width="100%" style="border-radius: 32px;" />
</p>

---

## ✨ Fonctionnalités Majeures

Skywings se distingue par une architecture à **4 espaces thématiques majeurs** accessibles directement depuis une barre de navigation fluide :

### 1. 🏠 Portail d'Accueil & Moteur de Recherche Directe
*   **Moteur Express** : Recherche intelligente de vols selon le type de voyage (Aller simple / Aller-Retour).
*   **Comparateur de Vol** : Grilles de tarifs interactives classées et optimisées par horaires de vol directs.
*   **Offres Spéciales** : Code promotionnel `SKYWINGS20` accordant **20% de réduction immédiate** sur les séjours d'exception (Santorin, Tokyo, Rome, etc.).

### 2. 🗺️ Planificateur IA Intégral (Gemini Inside)
*   **Carnet Sur-Mesure** : Générez des plannings d'activités uniques selon votre destination, la durée du séjour (jusqu'à 14 jours) et vos thématiques (historique, farniente, gastronomie).
*   **Expert Logistique** : Recommandation automatique des meilleures saisons de vol tarifaires et des essentiels de bagagerie à emporter.
*   **Persistance Locale** : Indexation et mémorisation automatique de vos carnets préférés sous forme de favoris.

### 3. 🎫 Espace Passager (Mes Réservations & Billets)
*   **Cartes d'Embarquement Virtuelles** : Vos billets détaillés avec code-barres personnalisés générés de manière dynamique.
*   **Outil de Modification** : Changez instantanément de numéro de siège en direct en cas d'imprévu.
*   **Annulation Flexible** : Remboursement direct simulé et mise à jour de votre statut de vol en un clic.

### 4. 💬 Service Client Intelligent (Skycare Companion)
*   **Foire Aux Questions (FAQ)** : Accordéons interactifs filtrables par catégorie (Bagages, Remboursement, Enregistrement).
*   **Agent de Chat Bot** : Assistance automatique interactive capable de donner des consignes de poids-bagages, d'enregistrement VIP ou de diriger vers une ligne téléphonique humaine.

---

## 🛠️ Stack Technique

*   **Frontend** : [React 18](https://react.dev/) + [Vite](https://vitejs.dev/) + [TypeScript](https://www.typescriptlang.org/)
*   **Styles & Animations** : [Tailwind CSS](https://tailwindcss.com/) (thème ultra-épuré) + Transitions de mouvements CSS
*   **Logique d'icônes** : [Lucide React](https://lucide.dev/)
*   **IA Générative** : SDK [@google/genai](https://www.npmjs.com/package/@google/genai) avec intégration de Gemini-2.5-Flash

---

## 🚀 Lancement Rapide & Déploiement

Pour exécuter ce projet sur votre environnement local, suivez ces lignes simples de commande :

### 1. Installation des dépendances
```bash
npm install
```

### 2. Configuration des variables d'environnement (`.env`)
Créez un fichier `.env` à la racine et renseignez votre clé API Gemini secrète :
```env
GEMINI_API_KEY=votre_cle_api_gemini_securisee
```

### 3. Lancer le serveur de développement
```bash
npm run dev
```
*Le portail est accessible en local sur : http://localhost:3000*

### 4. Compilation de production
```bash
npm run build
```
La compilation génère un serveur Node optimisé dans `/dist/server.cjs` et les assets statiques côté client.

---

## 📂 Organisation des Fichiers

```
skywings/
├── src/
│   ├── assets/
│   │   └── images/            # Logo officiel et visuels premium
│   ├── components/            # Composants et pages (Navbar, Footer, SupportPage, AiPlanner, etc.)
│   ├── types.ts               # Types TypeScript stricts
│   ├── data.ts                # Base de données mockup
│   ├── main.tsx               # Point d'entrée de l'application
│   └── App.tsx                # Routeur dynamique principal
├── .env.example               # Modèle d'environnement
├── metadata.json              # Méta-données de l'applet d'AI Studio
├── vite.config.ts             # Config de build Vite
└── README.md                  # Documentation de référence
```
