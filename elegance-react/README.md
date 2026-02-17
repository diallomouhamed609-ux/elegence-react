# Élégance - Site E-commerce React

Une réplique moderne et élégante d'un site e-commerce de luxe, développée avec React.js.

## 🌟 Fonctionnalités

- ✅ Navigation multi-pages avec React Router
- ✅ Page d'accueil avec hero section et produits phares
- ✅ Page de présentation avec statistiques
- ✅ Page des services avec grille de cartes
- ✅ Page de contact avec formulaire fonctionnel
- ✅ Pages d'authentification (Connexion & Inscription)
- ✅ Design responsive et moderne
- ✅ Composants réutilisables (Header, Footer)

## 📁 Structure du projet

```
elegance-react/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── styles/
│   │       └── App.css
│   ├── components/
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Presentation.jsx
│   │   ├── Services.jsx
│   │   ├── Contact.jsx
│   │   ├── Connexion.jsx
│   │   └── Inscription.jsx
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## 🚀 Installation et lancement

### Prérequis
- Node.js (version 14 ou supérieure)
- npm ou yarn

### Étapes d'installation

1. **Extraire l'archive ZIP**
   ```bash
   unzip elegance-react.zip
   cd elegance-react
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer l'application en mode développement**
   ```bash
   npm start
   ```

4. **Accéder à l'application**
   Ouvrez votre navigateur à l'adresse : `http://localhost:3000`

## 🎨 Pages disponibles

- **/** - Page d'accueil
- **/presentation** - À propos & statistiques
- **/services** - Nos services
- **/contact** - Formulaire de contact
- **/connexion** - Page de connexion
- **/inscription** - Page d'inscription

## 🛠️ Technologies utilisées

- **React** 18.2.0 - Bibliothèque UI
- **React Router DOM** 6.20.0 - Navigation
- **CSS3** - Styling personnalisé
- **Google Fonts** - Playfair Display

## 📦 Build de production

Pour créer une version optimisée pour la production :

```bash
npm run build
```

Les fichiers seront générés dans le dossier `build/`.

## 🎯 Personnalisation

### Modifier les couleurs
Les variables CSS sont définies dans `src/assets/styles/App.css` :

```css
:root {
  --navy: #1a2332;
  --gold: #d4a574;
  --light-bg: #f8f6f4;
  --white: #ffffff;
}
```

### Ajouter de nouvelles pages
1. Créer un nouveau fichier dans `src/pages/`
2. Ajouter la route dans `src/App.js`
3. Ajouter le lien dans `src/components/Header.jsx`

## 📝 Notes de développement

- Le projet utilise des hooks React (useState) pour la gestion des formulaires
- Les styles sont centralisés dans un seul fichier CSS
- Les composants sont organisés de manière modulaire
- Design responsive adapté aux mobiles et tablettes

## 🌐 Déploiement

Le projet peut être déployé sur :
- **Netlify** : Glisser-déposer le dossier `build/`
- **Vercel** : Connexion au repository Git
- **GitHub Pages** : Utiliser `gh-pages` package

## 📄 Licence

Projet créé à des fins éducatives et de démonstration.

---

Développé avec ❤️ et React.js
