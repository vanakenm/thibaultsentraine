# Thibault s'entraine

Exercices scolaires, en React. Pas de backend : tout est enregistré dans le `localStorage` du navigateur.

- `npm install` puis `npm run dev` pour lancer l'application
- `npm run build` pour la version de production

## Ajouter un exercice

1. Créer les questions et la page dans `src/exercises/<nom>/`, à partir de `ExercisePage`
   (vérification, score et sauvegarde sont déjà inclus)
2. L'ajouter à la liste `exercises` dans `src/App.tsx`
