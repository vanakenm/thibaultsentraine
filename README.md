# Thibault s'entraine

Exercices scolaires, en React. Pas de backend : tout est enregistré dans le `localStorage` du navigateur.

- `npm install` puis `npm run dev` pour lancer l'application
- `npm run build` pour la version de production

## Ajouter un exercice

1. Créer les questions et la page dans `src/exercises/<nom>/`, à partir de `ExercisePage`
   (vérification, score et sauvegarde sont déjà inclus)
2. L'ajouter à la liste `exercises` dans `src/App.tsx`

## Mise en ligne

Chaque push sur `main` est déployé par Vercel sur https://thibaultsentraine.vercel.app.
Les autres branches ont leur propre adresse de prévisualisation. Si le lint ou le build
échoue, la version en ligne ne change pas.
