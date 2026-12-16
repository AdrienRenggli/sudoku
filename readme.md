# 📓 Cahier de Sudoku

Un jeu de Sudoku en **HTML, CSS et JavaScript pur** (aucune dépendance), conçu pour ressembler à un carnet de puzzles posé sur un bureau : papier crème, marge rouge, écriture manuscrite au stylo bleu et boutons dessinés au crayon.

## ✨ Fonctionnalités

- **4 niveaux de difficulté** — facile, moyen, difficile, expert (grilles à solution unique, nombre de cases pré-remplies contrôlé)
- **Générateur complet** — grille générée aléatoirement puis vidée avec garantie d'unicité de la solution
- **Mode notes** — écrire des candidats « au crayon » (petits chiffres) dans une case, pratique pour la réflexion
- **Retour en arrière** — annulation illimitée coup par coup
- **Recommencer** la grille courante à zéro
- **Afficher la solution** en cas de blocage
- **Nouvelle grille** à tout moment
- **Timer** de jeu et détection des erreurs (doublons en rouge, valeurs incorrectes en rouge)
- **Clavier** : chiffres 1–9, `0`/`Suppr` pour effacer, flèches pour naviguer
- **Design responsive** — la grille s'adapte aux petits écrans

## 🗂 Structure

```
sudoku/
├── index.html
├── css/
│   └── style.css
└── js/
    ├── main.js        # Point d'entrée, assemblage des modules
    ├── generator.js   # Génération de grilles avec solution unique
    ├── solver.js      # Résolveur (backtracking + comptage des solutions)
    ├── board.js       # État du jeu, historique (undo), règles
    ├── ui.js          # Rendu de la grille, interactions, style
    └── timer.js       # Chronomètre
```

## 🚀 Lancer le jeu

Les modules JavaScript ES doivent être servis via HTTP (pas d'ouverture directe du fichier `index.html`) :

```bash
cd sudoku
python -m http.server 8000
```

Puis ouvrir <http://localhost:8000>. N'importe quel serveur statique fait l'affaire (`npx serve`, etc.).

## 🎨 Choix de design

- Polices manuscrites [Kalam](https://fonts.google.com/specimen/Kalam) et [Caveat](https://fonts.google.com/specimen/Caveat) (Google Fonts)
- Chiffres des indices : encre foncée · chiffres du joueur : stylo bleu · notes : crayon gris pâle
- Bordures de boutons irrégulières, titre incliné et difficulté entourée « à la main » au stylo rouge

## 🤖 Remerciements — utilisation de l'IA

Ce projet a été développé **avec l'assistance d'une IA générative** (assistant de codage). La structure modulaire, le générateur/résolveur de grilles et l'intégralité du code ont été rédigés en collaboration avec l'IA. Le code est fourni tel quel, sans garantie ; il est librement réutilisable et modifiable.

## 📄 Licence

Utilisation libre — attribuez le crédit comme bon vous semble.