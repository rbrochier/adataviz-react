PROJET ADATAVIZ EN REACT 

Il s'agit de la transposition du projet ADATAVIZ de la semaine 8, en version React JS.


## Passage en React

### 1. Création du projet
- Création du projet avec Vite : `npm create vite@latest adataviz-react -- --template react`
- Installation des dépendances : `npm install`
- Lancement en local : `npm run dev` (http://localhost:5173)


### 2. Les tests
- Installation de Jest : `npm install -D jest`
- Script de test adapté aux modules : `node --experimental-vm-modules node_modules/jest/bin/jest.js`
- Tests des fonctions de `utils.js` dans `src/utils.test.js` (cas normal et cas vide)

### 3. Le thème

- Projet de site en React, regroupant les projets lauréats du budget participatif de la ville de Paris.
- Les projets sont classés par thématiques répertoriées.

### 4. Evolutions possibles

- Intégrer une map de la ville de Paris, qui recense les projets par localisation GPS (si disponible dans l'API Open Data)
- Faire évoluer la barre de recherche avec possibilités de filtre par arrondissement, par tranches de budget alloué.
- Ameliorer le CSS encore plus, donner un aspect moins amateur au design (chercher de l'inspiration?)






