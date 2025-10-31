# CoParent - Planning Partagé pour Familles Recomposées

Application Next.js 15 pour gérer les emplois du temps partagés des enfants en garde alternée.

## 🚀 Technologies

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Supabase** (Auth + Database + Realtime)
- **Shadcn UI** + Radix UI
- **@next/mdx**

## 📋 Fonctionnalités

### Authentification

- ✅ Inscription par email/mot de passe
- ✅ Connexion sécurisée
- ✅ Protection des routes privées
- ✅ Gestion de session

### Dashboard

- ✅ Vue d'ensemble des événements
- ✅ Statistiques familiales
- ✅ Actions rapides

### Gestion des Enfants

- ✅ Ajout/Modification/Suppression d'enfants
- ✅ Attribution de couleurs
- ✅ Date de naissance

### Calendrier Partagé

- ✅ Vue mensuelle interactive
- ✅ Création d'événements
- ✅ Modification/Suppression d'événements
- ✅ Filtres par enfant
- ✅ Synchronisation temps réel
- ✅ Code couleur par enfant

### Invitations Coparent

- ✅ Invitation par email
- ✅ Acceptation/Refus d'invitations
- ✅ Partage du planning

## 🛠️ Installation

1. **Cloner le projet**
   \`\`\`bash
   cd /Users/ushu/WIP/commevousvoulez
   \`\`\`

2. **Installer les dépendances**
   \`\`\`bash
   npm install
   \`\`\`

3. **Configurer Supabase**

Créez un fichier \`.env.local\` à la racine :
\`\`\`
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
\`\`\`

4. **Créer la base de données**

Exécutez le script SQL dans \`supabase/schema.sql\` dans votre dashboard Supabase.

5. **Lancer le serveur de développement**
   \`\`\`bash
   npm run dev
   \`\`\`

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📊 Structure du Projet

\`\`\`
commevousvoulez/
├── app/
│ ├── (auth)/ # Pages d'authentification
│ │ ├── login/
│ │ └── signup/
│ ├── (private)/ # Pages privées
│ │ ├── dashboard/
│ │ ├── calendar/
│ │ ├── children/
│ │ └── settings/
│ ├── layout.tsx # Layout racine
│ ├── page.tsx # Landing page
│ └── globals.css # Styles globaux
├── components/
│ ├── landing/ # Composants landing page
│ └── ui/ # Composants UI Shadcn
├── lib/
│ ├── supabase/ # Configuration Supabase
│ └── utils.ts # Utilitaires
├── hooks/
│ └── use-auth.ts # Hook d'authentification
├── types/
│ └── database.ts # Types TypeScript DB
├── supabase/
│ └── schema.sql # Schéma de base de données
└── middleware.ts # Protection des routes
\`\`\`

## 🗄️ Base de Données

### Tables

- **users** - Profils parents
- **children** - Informations enfants
- **family_relationships** - Relations parent-enfant
- **invitations** - Invitations coparent
- **events** - Événements du calendrier

### Sécurité

- Row Level Security (RLS) activé sur toutes les tables
- Policies adaptées pour chaque rôle
- Triggers automatiques pour updated_at

## 🎨 Design

- **Desktop-first** avec support mobile responsive
- **Thème violet/purple** avec gradients
- **Interface moderne** et intuitive
- **Composants Shadcn UI** personnalisés

## 🚀 Déploiement

1. **Vercel** (recommandé pour Next.js)
   \`\`\`bash
   vercel
   \`\`\`

2. Configurez les variables d'environnement dans le dashboard Vercel

3. Le projet est déployé automatiquement à chaque push

## 📝 License

© 2025 CoParent. Tous droits réservés.
