# Objection Killer 🎯

Application web autonome (HTML/CSS/JS, sans dépendance ni backend) destinée aux commerciaux IT pour surmonter les objections clients et vendre plus efficacement des prestations MSP, RGPD, cybersécurité, cloud, sauvegarde/PRA, etc.

## Fonctionnalités

- **Base de plus de 25 objections** classées par domaine : Infogérance/MSP, RGPD/Conformité, Cybersécurité, Cloud/Migration, Sauvegarde/PRA, et objections générales de vente (prix, timing, confiance...).
- Pour chaque objection : le **contexte psychologique**, **2 à 3 réponses argumentées** et la **technique commerciale** associée (reformulation, preuve sociale, chiffrage du risque, etc.).
- **Recherche** en temps réel et **filtres par catégorie**.
- **Mode entraînement** : les objections défilent aléatoirement pour s'exercer à répondre avant de révéler la solution — idéal pour préparer un rendez-vous ou onboarder un nouveau commercial.
- **Objections personnalisées** : ajoutez vos propres objections/réponses, stockées uniquement dans le navigateur (`localStorage`), aucune donnée envoyée à un serveur.
- Bouton **copier** pour coller rapidement une réponse dans un email ou un script d'appel.
- Interface responsive, thème clair/sombre automatique.

## Utilisation

Aucune installation requise : ouvrez simplement `index.html` dans un navigateur, ou servez le dossier avec n'importe quel serveur statique :

```bash
cd it-sales-objections-app
python3 -m http.server 8080
# puis ouvrir http://localhost:8080
```

## Structure

- `index.html` — structure de la page
- `style.css` — thème et mise en page
- `data.js` — base de connaissances des objections (facile à enrichir)
- `app.js` — logique (recherche, filtres, mode entraînement, objections perso)

## Enrichir la base d'objections

Ajoutez un objet dans le tableau `items` de la catégorie souhaitée dans `data.js` :

```js
{
  id: "msp-6",
  objection: "...",
  contexte: "...",
  reponses: ["...", "..."],
  technique: "..."
}
```
