# univerweb.dz

Code source du site d’[Univerweb](https://univerweb.dz/), agence web à Alger :
Nuxt 4, Vue 3 et TypeScript, contenu en YAML et Markdown via `@nuxt/content`,
en français, anglais et arabe. Le site est généré en statique et déployé par
GitHub Actions.

## Prérequis

- Node 26
- pnpm, seul gestionnaire de paquets du projet (ni npm, ni yarn)
- un fichier `.env` avec les variables lues dans `runtimeConfig.public` de
  `nuxt.config.ts` (`BASE_URL`…)

## Commandes

```bash
pnpm install       # dépendances
pnpm dev           # serveur de développement (http://localhost:3000)
pnpm generate      # build statique de production, dans .output/public
pnpm lint          # ESLint
pnpm lint:css      # Stylelint (SCSS)
pnpm format:check  # Prettier (SCSS)
pnpm test:a11y     # accessibilité (axe) sur le site généré
```

## Contribuer

Les conventions du projet (code, styles, contenu, traductions, versions et
déploiement) sont décrites dans [`CLAUDE.md`](CLAUDE.md). Chaque PR vers `main`
passe le contrôle « Vérifications » : lint, types, génération et accessibilité.
