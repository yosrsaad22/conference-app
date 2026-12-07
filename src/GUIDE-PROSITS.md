# Conference App — Prosits 1 à 4

## Prosit 1 — Pourquoi le routage ?
Les booléens showHome/showConference n'associent pas la vue à une URL, compliquent le retour, le partage, le rafraîchissement et la maintenance. Angular Router associe chaque écran à une route. RouterOutlet affiche la vue active, RouterLink change l'URL sans recharger la page entière. L'historique du navigateur fonctionne naturellement. En production, configurer le serveur pour renvoyer index.html sur les routes SPA.

## Prosit 2 — Architecture
app.routes.ts centralise les routes principales, app.config.ts active provideRouter. Navbar utilise RouterLink et RouterLinkActive. App contient le header, navbar, outlet et footer. Tester /, /home, /profile, /conferences, /conferences/2, /inscription/2/Angular%2021%20Conference, /contact, /inconnue. Tester précédent/suivant et actualisation sur /conferences/2.

## Prosit 3 — Navigation dynamique
conference-details.ts utilise inject(ActivatedRoute), toSignal(paramMap), computed() pour rechercher la conférence. inscription-conference.ts utilise input.required et withComponentInputBinding. Router.navigate redirige après confirmation simulée. Tester les liens de détail, les boutons verts, les IDs inconnus, la confirmation et /conferences/inscription/1/Ancienne%20Conference (child route, liste conservée).

## Prosit 4 — Lazy Loading
app.routes.ts utilise loadComponent pour profil, contact, intervenants, paiement; loadChildren pour admin/admin.routes.ts. Le composant Admin possède son propre RouterOutlet. Les routes admin utilisent loadComponent pour dashboard, users, statistics, conferences, speakers. Tester /admin, /admin/users, /admin/statistics, /admin/conferences, /admin/speakers. Ouvrir F12 > Network, désactiver le cache, recharger /home, puis cliquer Contact et Administration : observer les nouveaux chunks JS. ng build affiche les chunks initiaux et lazy. Les écrans de gestion et de paiement illustrent l'architecture, pas un backend ou des transactions réelles. Les données sont fictives et locales.
