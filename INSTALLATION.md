# Guide d'Installation CoParent

## ✅ Prérequis

1. **Node.js** version 18 ou supérieure
2. **Compte Supabase** (gratuit sur [supabase.com](https://supabase.com))
3. **npm** ou **yarn**

## 📝 Étapes d'Installation

### 1. Configuration Supabase

#### Créer un projet Supabase
1. Allez sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet nommé "commevousvoulez"
3. Attendez que le projet soit initialisé

#### Exécuter le schéma SQL
1. Dans votre dashboard Supabase, allez dans **SQL Editor**
2. Copiez tout le contenu de \`supabase/schema.sql\`
3. Collez-le dans l'éditeur SQL
4. Cliquez sur **Run** pour exécuter

Le schéma créera automatiquement :
- ✅ Toutes les tables nécessaires
- ✅ Les politiques de sécurité (RLS)
- ✅ Les triggers et fonctions
- ✅ Les index pour les performances

#### Récupérer les credentials
1. Allez dans **Settings** > **API**
2. Copiez :
   - **Project URL** (NEXT_PUBLIC_SUPABASE_URL)
   - **anon/public key** (NEXT_PUBLIC_SUPABASE_ANON_KEY)

### 2. Configuration des Variables d'Environnement

Créez un fichier \`.env.local\` à la racine du projet :

\`\`\`bash
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_anon_key_ici
\`\`\`

⚠️ **Important** : Ne committez JAMAIS ce fichier !

### 3. Installation des Dépendances

\`\`\`bash
npm install
\`\`\`

### 4. Lancer le Serveur de Développement

\`\`\`bash
npm run dev
\`\`\`

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

### 5. Premier Utilisateur

1. Visitez [http://localhost:3000](http://localhost:3000)
2. Cliquez sur **Commencer** ou **S'inscrire**
3. Créez votre compte avec :
   - Nom complet
   - Email
   - Mot de passe (min 6 caractères)
4. Vous serez redirigé vers le dashboard

### 6. Configuration de Base

1. **Ajoutez vos enfants** :
   - Allez dans **Enfants**
   - Cliquez sur **Ajouter un enfant**
   - Remplissez le formulaire (nom, date de naissance, couleur)

2. **Créez des événements** :
   - Allez dans **Calendrier**
   - Cliquez sur une date ou sur **Ajouter un événement**
   - Remplissez les détails

3. **Invitez un coparent** :
   - Allez dans **Paramètres**
   - Section **Inviter un coparent**
   - Entrez l'email du coparent
   - L'invitation sera envoyée

## 🚀 Build de Production

Pour créer une version optimisée :

\`\`\`bash
npm run build
npm start
\`\`\`

## 🐛 Dépannage

### Le build échoue avec "Supabase client error"
✅ Vérifiez que votre fichier \`.env.local\` contient les bonnes valeurs

### Erreur "Cannot apply unknown utility class"
✅ Vérifiez que Tailwind CSS v4 est bien installé
✅ Relancez \`npm install\`

### Les événements ne se synchronisent pas
✅ Vérifiez que Realtime est activé dans Supabase
✅ Allez dans **Database** > **Replication** et activez la table \`events\`

### Impossible de se connecter
✅ Vérifiez que l'utilisateur existe dans **Authentication** > **Users**
✅ Vérifiez les policies RLS dans la base de données

## 📚 Structure des Données

### Tables Principales

**users**
- id (uuid, PK)
- email (text)
- full_name (text)

**children**
- id (uuid, PK)
- name (text)
- birth_date (date)
- color (text)

**events**
- id (uuid, PK)
- title (text)
- start_date (timestamp)
- end_date (timestamp)
- child_id (uuid, FK)
- created_by (uuid, FK)

**family_relationships**
- parent_id (uuid, FK)
- child_id (uuid, FK)
- role (text)

**invitations**
- inviter_id (uuid, FK)
- invitee_email (text)
- child_id (uuid, FK)
- status (text)

## 🎯 Prochaines Étapes

Une fois l'application installée et configurée :

1. ✅ Créez votre profil
2. ✅ Ajoutez vos enfants
3. ✅ Invitez l'autre parent
4. ✅ Commencez à planifier !

## 🆘 Support

Pour toute question ou problème :
- Vérifiez la [documentation Supabase](https://supabase.com/docs)
- Vérifiez la [documentation Next.js](https://nextjs.org/docs)

