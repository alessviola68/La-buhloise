# 🏆 La Buhloise — Tournoi International de Football Jeunes

Site web officiel du tournoi international de football jeunes **La Buhloise**, organisé à Buhl (Haut-Rhin, France) par le **FC Buhl**.

## 📋 Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Lancer le projet en local](#lancer-le-projet-en-local)
- [Configurer Supabase](#configurer-supabase)
- [Créer le compte admin](#créer-le-compte-admin)
- [Déployer sur Vercel](#déployer-sur-vercel)
- [Guide d'utilisation admin](#guide-dutilisation-admin)

---

## ✨ Fonctionnalités

### Site public
- **Page d'accueil** : Hero premium avec drapeaux des pays participants
- **Le Tournoi** : Présentation du format, des règles, des objectifs
- **Équipes** : 8 équipes de 4 pays, affichées par poule
- **Calendrier** : Programme complet des matchs avec heures et terrains
- **Résultats** : Scores en direct (après refresh), matchs en cours/terminés/à venir
- **Classements** : Calcul automatique des classements de poules
- **Phase finale** : Demi-finales, finale, matchs de classement, classement final
- **Activités** : Animations sur les terrains annexes
- **Infos pratiques** : Lieu, horaires, accès, parking, restauration, contact

### Administration
- **Connexion sécurisée** via Supabase Auth (email/mot de passe)
- **Dashboard** avec statistiques
- **Gestion des équipes** : ajouter, modifier, supprimer, changer de poule/pays/statut
- **Gestion des matchs** : saisie rapide des scores, changement de statut
- **Paramètres** : modifier les informations générales du tournoi

### Technique
- Classement automatique calculé à partir des matchs terminés (pas de table SQL)
- Pas de cache sur les pages dynamiques : refresh = données à jour
- Design responsive mobile-first
- Dark mode avec accents dorés

---

## 🛠 Stack technique

| Technologie | Usage |
|---|---|
| **Next.js 14** | Framework React (App Router) |
| **TypeScript** | Typage statique |
| **Tailwind CSS** | Styles utilitaires |
| **Supabase** | Base de données PostgreSQL + Auth |
| **Vercel** | Déploiement |

---

## 🚀 Lancer le projet en local

### Prérequis
- [Node.js](https://nodejs.org/) v18+ (v22 recommandé)
- Un projet [Supabase](https://supabase.com/) (gratuit)

### Installation

```bash
# 1. Cloner le projet
git clone <url-du-repo>
cd la-buhloise

# 2. Installer les dépendances
npm install

# 3. Copier le fichier d'environnement
cp .env.example .env.local

# 4. Configurer les variables (voir section suivante)
# Éditer .env.local avec vos clés Supabase

# 5. Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000).

---

## 🗄 Configurer Supabase

### 1. Créer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com/) et créez un compte gratuit.
2. Créez un nouveau projet.
3. Notez l'**URL du projet** et la **clé anon** (Project Settings > API).

### 2. Configurer les variables d'environnement

Éditez `.env.local` :

```env
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre-clé-anon-publique
```

> ⚠️ Ne mettez jamais la clé `service_role` dans le code. Seule la clé `anon` (publique) est nécessaire.

### 3. Créer les tables

1. Dans le dashboard Supabase, allez dans **SQL Editor**.
2. Copiez-collez le contenu de `supabase/schema.sql` et exécutez-le.
3. Ensuite, copiez-collez `supabase/seed.sql` et exécutez-le pour les données de démonstration.

### 4. Vérification

Après l'exécution du seed, vous devriez voir :
- 8 équipes dans la table `teams`
- 18 matchs dans la table `matches` (12 poules + 6 finales)
- 1 ligne dans `tournament_settings`

---

## 🔐 Créer le compte admin

Le tournoi utilise un **compte admin partagé** (plusieurs organisateurs peuvent utiliser le même identifiant).

### Création du compte

1. Dans Supabase, allez dans **Authentication** > **Users**.
2. Cliquez sur **Add user** > **Create new user**.
3. Entrez :
   - **Email** : `admin@labuhloise.fr` (ou tout autre email)
   - **Password** : un mot de passe sécurisé
   - Cochez **Auto Confirm User**
4. Cliquez sur **Create user**.

### Connexion

- Accédez à `/admin/login` sur le site.
- Entrez l'email et le mot de passe créés.
- Vous serez redirigé vers le dashboard admin.

> 💡 Partagez ces identifiants avec les autres organisateurs pour qu'ils puissent aussi gérer le tournoi.

---

## 🌐 Déployer sur Vercel

### 1. Connecter le dépôt

1. Poussez votre code sur GitHub.
2. Allez sur [vercel.com](https://vercel.com/) et importez le projet.

### 2. Variables d'environnement

Dans les settings Vercel du projet, ajoutez :
- `NEXT_PUBLIC_SUPABASE_URL` → votre URL Supabase
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` → votre clé anon

### 3. Déployer

Cliquez sur **Deploy**. Vercel construira et déploiera automatiquement le site.

Chaque push sur la branche principale déclenchera un redéploiement automatique.

---

## 📖 Guide d'utilisation admin

### Modifier les équipes

1. Connectez-vous à `/admin/login`.
2. Allez dans **Équipes** (`/admin/equipes`).
3. Pour ajouter une équipe : cliquez **Ajouter**, remplissez le formulaire.
4. Pour modifier : cliquez l'icône crayon ✏️.
5. Pour supprimer : cliquez l'icône poubelle 🗑️ (confirmation demandée).

### Saisir les scores

1. Allez dans **Matchs** (`/admin/matchs`).
2. Dépliez la phase concernée (poules, demi-finales, etc.).
3. Pour chaque match :
   - Entrez le score dans les champs numériques.
   - Changez le statut : **À venir** → **En cours** → **Terminé**.
   - Cliquez **Sauvegarder**.
4. Le classement se met à jour automatiquement.

> 📱 L'interface est optimisée pour une saisie rapide sur mobile.

### Configurer les matchs de phase finale

Après la fin des matchs de poule :
1. Consultez les classements (`/classements`) pour connaître les positions.
2. Dans **Matchs**, éditez les matchs de phase finale pour assigner les équipes.
3. L'assignation se fait via les listes déroulantes dans le formulaire d'ajout/modification.

### Modifier les informations du tournoi

1. Allez dans **Paramètres** (`/admin/parametres`).
2. Modifiez les champs souhaités (nom, lieu, date, contact…).
3. Cliquez **Sauvegarder**.

---

## 📁 Structure du projet

```
la-buhloise/
├── src/
│   ├── app/                    # Pages (App Router)
│   │   ├── page.tsx            # Accueil
│   │   ├── layout.tsx          # Layout racine
│   │   ├── globals.css         # Design system
│   │   ├── tournoi/            # Page tournoi
│   │   ├── equipes/            # Page équipes
│   │   ├── calendrier/         # Page calendrier
│   │   ├── resultats/          # Page résultats
│   │   ├── classements/        # Page classements
│   │   ├── phase-finale/       # Page phase finale
│   │   ├── activites/          # Page activités
│   │   ├── infos/              # Page infos pratiques
│   │   └── admin/              # Pages admin
│   │       ├── login/          # Connexion
│   │       ├── equipes/        # Gestion équipes
│   │       ├── matchs/         # Gestion matchs + scores
│   │       └── parametres/     # Paramètres tournoi
│   ├── components/             # Composants réutilisables
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── MatchCard.tsx
│   │   ├── TeamCard.tsx
│   │   ├── StandingsTable.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── CountryFlag.tsx
│   │   └── AdminLayout.tsx
│   ├── lib/                    # Utilitaires
│   │   ├── types.ts            # Types TypeScript
│   │   ├── standings.ts        # Moteur de classement
│   │   ├── supabase-client.ts  # Client Supabase (browser)
│   │   ├── supabase-server.ts  # Client Supabase (server)
│   │   └── supabase.ts         # Réexport de compatibilité
│   └── middleware.ts           # Protection routes admin
├── supabase/
│   ├── schema.sql              # Schéma de la base de données
│   └── seed.sql                # Données de démonstration
├── .env.example                # Variables d'environnement (template)
├── tailwind.config.ts          # Configuration Tailwind
└── package.json
```

---

## 🏅 Format du tournoi

- **8 équipes** de 4 pays (France, Allemagne, Suisse, Autriche)
- **2 poules** de 4 équipes
- **Phase de poules** : chaque équipe joue 3 matchs
- **Phase finale** :
  - Match 7e/8e : 4e A vs 4e B
  - Match 5e/6e : 3e A vs 3e B
  - Demi-finale 1 : 1er A vs 2e B
  - Demi-finale 2 : 1er B vs 2e A
  - Petite finale : perdants des demi-finales
  - Finale : gagnants des demi-finales

---

## 📄 Licence

Projet développé pour le FC Buhl — La Buhloise 2026.
