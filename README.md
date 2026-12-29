# GPSEM MCP

Serveur [MCP](https://modelcontextprotocol.io) de [GPSEM](https://app.gpsem.io) : il donne à un assistant IA (Claude, ChatGPT, Cursor, Windsurf…) l'accès à votre compte GPSEM.

- **Pages, catégories, archives (CPT)** : lister, lire la fiche complète d'une page (SEO, indexation, scores, historique, problèmes de crawl), créer, modifier.
- **Historique des modifications** : lire et ajouter des événements (site, page, catégorie, archive), dont chaque lien interne avec sa page source et sa date, pour mesurer l’effet de chaque changement sur le crawl, l’indexation et le trafic.
- **Indexation** : état des tests d'indexation du site (bilan, file d'attente, erreurs, lancements), test immédiat de pages précises ou par lot, demandes d'indexation à Google (API Indexing, quota de 200 par jour et par clé) et leur historique.
- **Search Console, GA4, Bing Webmaster, Merchant Center, YouTube** : interrogés en direct avec les connexions déjà faites dans GPSEM, sans rien reconnecter. Search Console et GA4 acceptent des requêtes libres (dimensions, métriques, filtres, périodes).
- **Audit SEO** (serveur dédié **gpsem-audit**) : sections collectées à la demande ; types de rapports préréglés (express, résultats, visibilité, trafic, concurrence, indexation, contenus, maillage, performance, historique, cadrage, technique, complet, Knowledge Graph), en aperçu, PDF et PowerPoint ; scores, plan d’action priorisé avec gain estimé, suivi des actions.
- **Rapports mis en page** : rapports prêts à l'emploi (mensuel, direction, hebdomadaire, visibilité Google, audience, indexation, technique, contenus, e-commerce, IA, bilan annuel) calculés pour la période voulue, avec comparaison ; chiffres lisibles par l'assistant, composition d'un rapport sur mesure à partir d'une centaine de modules, et lien public (aperçu + PDF, sans connexion, période figée, révocable) à insérer dans un e-mail.
- **Outils GPSEM** : 57 tableaux et croisements (opportunités, concurrence Semrush, saisonnalité, motifs des non indexées, activité de Google, liens internes datés…) des écrans et de la boîte à outils, groupés par thème (indexation, contenus et pruning, mots-clés et Search Console, maillage, netlinking, analytics et conversions, planning éditorial).
- **Tableaux croisés e-commerce** : une cinquantaine de tableaux par fiche produit qui croisent catalogue, Search Console, Google Analytics 4, Merchant Center, crawl et tests d'indexation (position × ventes, ruptures qui coûtent, requêtes d'achat, fiches jumelles, liens internes × demande, qualité du flux, prix du marché, saisonnalité…). Modules `ecommerce_*` de `listReportModules`, lus avec `getReportData` (`modules=…`, et `settings` pour choisir la vue et le nombre de lignes) ; chaque ligne porte l'adresse de la page.
- **Recherche de différences** : pour quelques adresses (du site ou d'un concurrent), ce que la Wayback Machine en a gardé sur plusieurs périodes est lu et comparé — contenu refait, balise titre et meta description réécrites, fichiers CSS et JS, CMS, thème et outils installés ou retirés — avec la date des gros changements, cherchée en coupant la période en deux, et sa place par rapport aux mises à jour Google (pendant un déploiement, avant ou après, avec l'écart en jours). Les mises à jour Google seules : `listGoogleUpdates`.
- **Audit du tracking** (serveur dédié **gpsem-tracking**) : ce que les tags du site envoient vraiment, mesuré dans un navigateur — une visite en refusant dans le bandeau de cookies, une en acceptant. Outils partis avant le choix ou après un refus, Consent Mode v2 décodé (gcs, gcd), TCF, conteneur Google Tag Manager publié (tags, déclencheurs, consentement exigé, code masqué) et réglages GA4 publiés (événements clés, mesure améliorée), événements GA4 / Google Ads / Meta / autres pixels, e-commerce, cookies, poids des tags, actions de conversion du compte Google Ads introuvables, anomalies notées sur 100, plan de marquage et conteneur GTM à importer, parcours d'achat simulé (fiche → panier → début de commande, jamais jusqu'au paiement) avec contrôle des événements à chaque étape, coût de chaque tag en vitesse (mesures appariées avec / sans), comparaison de deux audits, surveillance quotidienne (`startTrackingAudit`, `getTrackingAudit`, `getTrackingContainer`, `compareTrackingAudits`, `getTrackingPlan`…). Fonctionne aussi sur le site d'un concurrent.
- **Screaming Frog** : lancer un crawl, problèmes par catégorie, plan d'action, rapport par problème (avec la documentation Google), problèmes d'une page, correction automatique des liens vers des 404, des redirections 301 et des boucles de redirection (une à la fois par site, avec son état).
- **Audit Opquast** : créer un audit, parcourir les 240 règles par catégorie, y répondre (conforme / non conforme) avec un commentaire argumenté à partir du crawl et des pages, marquer les catégories hors périmètre, rédiger la synthèse de chaque catégorie.
- **Analyses** : suggestions de maillage interne, NavRank / ClickRank, mots-clés et analyse sémantique, cartographie sémantique du site.
- **Veille et tendances** : sujets en hausse pour le site, analyse d’une page externe (concurrent, actualité) pour savoir si elle a du sens pour le site, ajout en idée ou rédaction, topics surveillés et leurs insights.
- **Rédaction** : idées de contenu, rédaction automatique depuis une expression, une ou plusieurs URL (réécriture d'une page concurrente), un mot-clé.
- **Éditeurs de contenu** : l'assistant sait dans quel éditeur est chaque page (éditeur classique, blocs Gutenberg, Elementor sur WordPress, Creative Elements sur PrestaShop) et écrit dans le bon format : il conserve les blocs d'une page Gutenberg, lit et modifie la structure et les widgets d'une page Elementor, connaît les widgets disponibles sur le site et leurs réglages, et peut régler l'éditeur par défaut du site ou d'un type de contenu.
- **Synchronisation CMS** : envoyer une page vers le CMS du site, réimporter une page, synchroniser tout le site.
- **Spots de liens (ninjalinking)** : annuaire de sites où obtenir un lien soi-même, sans achat (annuaires, fiches d'entreprise, profils, partage…), filtré par type, cible (site, entreprise ou personne), portée locale / nationale / internationale, pays, langue, gratuité, lien suivi et risque white / grey / black (black hat bloqué tant que le site ne l'a pas activé). Procédure par cible, suivi « à faire / en cours / obtenu », backlink inscrit dans GPSEM, liens planifiés à réaliser.
- **Backlinks (MyBack.link)** : crédit, coût des options, ancres déjà utilisées, historique des commandes, commande de backlinks vers vos pages. L'achat via le MCP est désactivé par défaut : il s'active dans GPSEM, paramètres MyBack.link de l'entreprise, avec un plafond mensuel et un nombre maximal d'articles par commande.
- **Compte** (serveur dédié **gpsem-gestion**) : ajout de site (dans la limite de l'abonnement), coordonnées de l'entreprise, paramètres du site, mentions légales, jalons datés du site dans l'historique (mise en ligne, refonte, changement de CMS, de domaine, gel des contenus).
- **Attribution d'une chute de trafic** : les pages en chute (`getLostPages`) donnent les causes concurrentes avec leur part des pages et des clics perdus et une confiance ; un événement du site (refonte, migration, CMS) des 45 jours avant passe avant toute mise à jour Google, qui n'est retenue que si ses quatre conditions tiennent ; une bascule non déclarée fait poser une question.

Les outils sont générés au démarrage depuis la spécification OpenAPI de l'API GPSEM : toute nouvelle route de l'API devient un outil, sans mise à jour du paquet.

## Installation

Il faut Node.js 18 ou plus et un **token API GPSEM** : dans GPSEM, menu utilisateur → *API & MCP*, ou fiche entreprise → onglet *API GPSEM* → *Créer un token*. Le token n'est affiché qu'une fois.

### Claude Code

```bash
claude mcp add gpsem -e GPSEM_API_TOKEN=gpsem_votre_token -- npx -y github:puples/gpsem-mcp
```

### Claude Desktop, Cursor, Windsurf et autres clients MCP

Dans le fichier de configuration MCP du client (`claude_desktop_config.json`, `.cursor/mcp.json`…) :

```json
{
  "mcpServers": {
    "gpsem": {
      "command": "npx",
      "args": ["-y", "github:puples/gpsem-mcp"],
      "env": { "GPSEM_API_TOKEN": "gpsem_votre_token" }
    }
  }
}
```

### Sept serveurs : GPSEM Plan, SEO, Audit, Gestion, Ads, Netlinking, Tracking

Le paquet contient sept serveurs nommés, un par agent. **Le même jeton sert aux sept** (jeton « Tout GPSEM »). Pour cloisonner un agent, un jeton peut aussi être limité à un domaine (fiche entreprise → *API GPSEM* → *Périmètre*) : GPSEM refuse alors toute opération hors domaine (`403 scope_denied`), même appelée directement.

| Serveur | Commande | Modules (socle toujours) | Outils |
|---|---|---|---|
| **gpsem-plan** | `npx -y -p github:puples/gpsem-mcp gpsem-plan` | `plan` : quoi faire cette semaine, les semaines et les mois qui suivent, ambition et indicateurs, suivi des effets, pages à mieux lier. Opérationnel : l'audit technique est dans gpsem-audit. À brancher à côté des autres : chaque action donne les outils à appeler, leur serveur et leurs paramètres | 11 |
| **gpsem-seo** | `npx -y -p github:puples/gpsem-mcp gpsem-seo` | `seo` (SEO courant : Search Console, GA4, contenus, mots-clés, maillage, Screaming Frog, indexation, rédaction, synchro CMS, veille) ; `local` sur demande (`GPSEM_MODULES=seo,local`) | 172 |
| **gpsem-audit** | `npx -y -p github:puples/gpsem-mcp gpsem-audit` | `audit` : audits de lancement, de migration / refonte / changement de CMS, de chute de trafic, de croissance, contrôle périodique — rapports d'audit, Opquast, crawls et comparaisons, préproduction, plan de redirection, indexation, et les lectures que ces audits demandent (Search Console, pages en chute et attribution des causes, GA4, contrôle d'URL en masse, mesure d'effet) | 117 |
| **gpsem-gestion** | `npx -y -p github:puples/gpsem-mcp gpsem-gestion` | `gestion` : compte et entreprise (fiche, informations), sites (création, réglages, mentions légales), historique et jalons datés | 42 |
| **gpsem-ads** | `npx -y -p github:puples/gpsem-mcp gpsem-ads` | `sea` (conseil), `campagnes` (création) ; un seul des deux avec `GPSEM_MODULES` | 162 |
| **gpsem-tracking** | `npx -y -p github:puples/gpsem-mcp gpsem-tracking` | `tracking` (audit des tags, du consentement et des conversions mesurées) + lectures utiles : santé des conversions Google Ads, régies face à GA4, GA4 libre, attribution | 50 |
| **gpsem-netlinking** | `npx -y -p github:puples/gpsem-mcp gpsem-netlinking` | `netlinking` (spots, achat MyBack.link, liens suivis) + lectures Search Console pour choisir les pages | 56 |

Nombres d'outils mesurés à la 0.30.0 (`npm run check` avec `GPSEM_PROFIL`) sur la spécification en ligne ; le socle compte 34 outils (liste des sites, pages, historique, rapports, outils GPSEM, archives du web, mises à jour Google, mesure d'effet, connaissances). Depuis la 0.27.0, la fiche entreprise, les réglages et les mentions légales des sites et la création de site ne sont plus dans le socle (serveur gpsem-gestion), et les rapports d'audit et Opquast ont quitté gpsem-seo pour gpsem-audit. Un outil peut figurer dans plusieurs serveurs (Search Console, crawls et indexation sont dans gpsem-seo et gpsem-audit). La 0.30.0 ajoute getTrafficPotential (potentiel chiffré : clics gagnables par page ou groupe de requêtes) et getDormantContent (contenu endormi), aussi dans gpsem-seo. La 0.29.0 ajoute getInjectedSpamSignals (spam injecté), getBacklinkChanges et getDisavowFile (aussi dans gpsem-netlinking), getDomainMigration et setDomainMigration (changement de domaine), importSearchBotLogs (journaux serveur). La 0.28.0 ajoute à gpsem-audit dix outils de migration : listPreprodCrawls, setPreprodCrawlSettings, launchPreprodCrawl, compareCrawls (aussi dans gpsem-seo), buildRedirectPlan, listRedirectPlans, getRedirectPlan, updateRedirectPlanLines, exportRedirectPlan, checkRedirectPlan.

```bash
claude mcp add gpsem-plan -e GPSEM_API_TOKEN=gpsem_votre_token -- npx -y -p github:puples/gpsem-mcp gpsem-plan
claude mcp add gpsem-seo -e GPSEM_API_TOKEN=gpsem_votre_token -- npx -y -p github:puples/gpsem-mcp gpsem-seo
claude mcp add gpsem-ads -e GPSEM_API_TOKEN=gpsem_votre_token -- npx -y -p github:puples/gpsem-mcp gpsem-ads
claude mcp add gpsem-netlinking -e GPSEM_API_TOKEN=gpsem_votre_token -- npx -y -p github:puples/gpsem-mcp gpsem-netlinking
claude mcp add gpsem-tracking -e GPSEM_API_TOKEN=gpsem_votre_token -- npx -y -p github:puples/gpsem-mcp gpsem-tracking
claude mcp add gpsem-audit -e GPSEM_API_TOKEN=gpsem_votre_token -- npx -y -p github:puples/gpsem-mcp gpsem-audit
claude mcp add gpsem-gestion -e GPSEM_API_TOKEN=gpsem_votre_token -- npx -y -p github:puples/gpsem-mcp gpsem-gestion
```

```json
{
  "mcpServers": {
    "gpsem-plan": { "command": "npx", "args": ["-y", "-p", "github:puples/gpsem-mcp", "gpsem-plan"], "env": { "GPSEM_API_TOKEN": "gpsem_votre_token" } },
    "gpsem-seo": { "command": "npx", "args": ["-y", "-p", "github:puples/gpsem-mcp", "gpsem-seo"], "env": { "GPSEM_API_TOKEN": "gpsem_votre_token" } },
    "gpsem-ads": { "command": "npx", "args": ["-y", "-p", "github:puples/gpsem-mcp", "gpsem-ads"], "env": { "GPSEM_API_TOKEN": "gpsem_votre_token" } },
    "gpsem-netlinking": { "command": "npx", "args": ["-y", "-p", "github:puples/gpsem-mcp", "gpsem-netlinking"], "env": { "GPSEM_API_TOKEN": "gpsem_votre_token" } },
    "gpsem-audit": { "command": "npx", "args": ["-y", "-p", "github:puples/gpsem-mcp", "gpsem-audit"], "env": { "GPSEM_API_TOKEN": "gpsem_votre_token" } },
    "gpsem-gestion": { "command": "npx", "args": ["-y", "-p", "github:puples/gpsem-mcp", "gpsem-gestion"], "env": { "GPSEM_API_TOKEN": "gpsem_votre_token" } }
  }
}
```

Dans un serveur nommé, `GPSEM_MODULES` ne peut que réduire la liste : un module d'un autre serveur est ignoré (avec un message). `GPSEM_PROFIL=plan`, `seo`, `ads`, `netlinking`, `tracking`, `audit` ou `gestion` fait la même chose avec la commande `gpsem-mcp` d'origine ; sans profil, `gpsem-mcp` reste le serveur complet. Le **mode découverte** (`GPSEM_MODE=decouverte`) marche avec chaque serveur : 3 outils, et `findTools` ne cherche que dans le domaine du serveur.

### Variables d'environnement

| Variable | | Rôle |
|---|---|---|
| `GPSEM_API_TOKEN` | obligatoire | Token `gpsem_…` de l'entreprise |
| `GPSEM_SITE_ID` | facultatif | Site par défaut (ID encodé) : plus besoin de préciser `siteId` |
| `GPSEM_API_URL` | facultatif | Défaut `https://app.gpsem.io/api/v1/external` |
| `GPSEM_MAX_CHARS` | facultatif | Taille maximale d'une réponse transmise à l'assistant (défaut 60 000 caractères) |
| `GPSEM_EXPORT_DIR` | facultatif | Dossier où l'assistant peut enregistrer les réponses complètes en fichier (voir *Export en fichier*). Absent : pas d'export en fichier |
| `GPSEM_EXPORT_MAX_PAGES` | facultatif | Nombre maximal de pages enchaînées par `toutes_les_pages` (défaut 200) |
| `GPSEM_MODULES` | facultatif | Modules chargés, séparés par des virgules : `gestion`, `seo`, `audit`, `sea`, `campagnes`, `local`, `netlinking`, `tracking` (le socle est toujours chargé). Absent : tous les modules |
| `GPSEM_PROFIL` | facultatif | `plan`, `seo`, `audit`, `gestion`, `ads`, `netlinking` ou `tracking` : borne les modules comme les serveurs nommés |
| `GPSEM_MODE` | facultatif | `decouverte` : 3 outils seulement (`findTools`, `describeTool`, `callTool`) au lieu de la liste complète. Absent : liste complète |

Le token reste sur votre poste : le serveur MCP appelle directement l'API GPSEM, sans intermédiaire.

### Modules et mode découverte

Avec tous les modules, le serveur décrit plus de 500 outils (541 à la 0.30.0) à l'assistant au début de chaque conversation, soit environ 145 000 tokens. Ne chargez que les modules utiles :

| Module | Contenu | Outils | ≈ tokens |
|---|---|---|---|
| socle (toujours) | liste des sites, pages, historique, rapports, outils GPSEM, archives du web, mises à jour Google, mesure d'effet, connaissances | 34 | 10 600 |
| `gestion` | compte et entreprise, sites (création, réglages, mentions légales) | 8 | 1 600 |
| `seo` | SEO courant : Search Console, GA4, contenus, mots-clés, maillage, Screaming Frog, indexation, rédaction, synchro CMS, veille | 138 | 42 400 |
| `audit` | rapports d'audit, Opquast, crawls et comparaisons, préproduction, plan de redirection, et les lectures des audits (Search Console, GA4, indexation, mesure) | 83 | 27 400 |
| `sea` | conseil publicité : analyse et pilotage Google Ads, Microsoft Ads, Meta Ads, autres régies, changements à valider ; mesure (historique long, table hebdomadaire, impact v2, contrôle synthétique, modèle de mix média, tests géographiques) | 114 | 30 500 |
| `campagnes` | création de campagnes Google Ads : fiche économique, plans Search / Performance Max / Demand Gen / YouTube / Display / Shopping, audiences, lieux, mots-clés, images, création en pause | 31 | 13 000 |
| `local` | SEO local : établissements, fiches, avis, géogrille, publications | 179 | 43 500 |
| `netlinking` | backlinks, achat MyBack.link, spots de liens | 22 | 7 200 |
| `tracking` | audit du tracking : tags, consentement, GTM publié, conversions, parcours d'achat, coût des tags, plan de marquage, surveillance | 16 | 5 800 |

Les consignes envoyées à l'assistant ne contiennent que celles des modules chargés. Un outil d'un module absent n'est pas appelable ; l'assistant indique alors quel module ajouter.

Le **mode découverte** (`GPSEM_MODE=decouverte`) n'envoie que 3 outils, quel que soit le nombre de modules : l'assistant cherche l'outil voulu (`findTools`, en français ou en anglais), lit son schéma si besoin (`describeTool`) et l'appelle (`callTool`). Il coûte un aller-retour de plus par outil, mais convient aux clients qui limitent le nombre d'outils (128 pour les modèles OpenAI, moins dans certains éditeurs) ou à qui veut tous les modules sans tout charger.

Plusieurs serveurs pour la même entreprise avec la commande d'origine (les serveurs nommés ci-dessus sont plus simples) :

```json
{
  "mcpServers": {
    "gpsem-seo": { "command": "npx", "args": ["-y", "github:puples/gpsem-mcp"], "env": { "GPSEM_API_TOKEN": "gpsem_votre_token", "GPSEM_MODULES": "seo,netlinking" } },
    "gpsem-conseil-ads": { "command": "npx", "args": ["-y", "github:puples/gpsem-mcp"], "env": { "GPSEM_API_TOKEN": "gpsem_votre_token", "GPSEM_MODULES": "sea" } },
    "gpsem-creation-ads": { "command": "npx", "args": ["-y", "github:puples/gpsem-mcp"], "env": { "GPSEM_API_TOKEN": "gpsem_votre_token", "GPSEM_MODULES": "campagnes" } }
  }
}
```

Deux agents publicitaires : `sea` pour l'agent de **conseil** (diagnostic, propositions dans la file à valider), `campagnes` pour l'agent qui **construit** les campagnes (fiche économique, plan, vérification Google, création en pause). Les outils utiles aux deux (fiche économique, suivi des conversions, file des changements, journal) sont dans les deux modules ; tout ce que fait l'agent se fait aussi dans GPSEM, à l'écran (pilotage Ads → Campagnes à créer).

`npm run check` (ou `node src/index.js --list-tools`) affiche les outils chargés et le poids de chaque module ; `node src/index.js --consignes` affiche les consignes envoyées.

## Exemples de demandes

- « Quels sont les 10 chantiers SEO prioritaires de mon site, avec leur gain estimé ? »
- « Liste les pages qui ont beaucoup d'impressions mais un click rank faible et propose de nouvelles balises title. »
- « Corrige la meta description des pages sans meta, envoie-les sur WordPress et note-le dans l'historique. »
- « Quelles pages sont hors sujet d'après la cartographie sémantique ? »
- « Rédige un article à partir de cette page concurrente : https://… »
- « Sur la page Elementor /services, remplace le texte du deuxième bloc et ajoute un bouton vers /contact, sans toucher à la mise en page. »
- « Les mentions légales de mon site sont-elles complètes ? Complète l'hébergeur et le directeur de la publication. »
- « Crée un nouveau site pour https://exemple.fr si mon abonnement le permet. »
- « Lance un crawl Screaming Frog, puis fais l'audit Opquast du site à partir du crawl, avec un commentaire pour chaque règle. »
- « Mon trafic baisse depuis mi-décembre : est-ce une mise à jour Google ou un changement du site ? »
- « Le site a-t-il été piraté ? Regarde ce qui a changé sur l'accueil et les pages qui ont perdu du trafic depuis un an. »
- « J'ai réécrit le title de /services il y a 10 jours : Google est-il repassé, et y a-t-il déjà un effet ? »
- « Teste l'indexation des 5 articles publiés cette semaine et demande l'indexation de ceux qui ne le sont pas (je valide avant). »
- « Quelles pages mériteraient des backlinks ce mois-ci ? Prépare une commande MyBack.link de 3 articles, je valide avant. »
- « Trouve 5 annuaires locaux gratuits en Suisse pour l'entreprise, inscris-la et coche ce qui est fait. »
- « Quels liens planifiés sont en retard ? Propose un spot pour chacun avec sa procédure. »

## Catalogue des rapports

À la connexion, le serveur envoie à l'assistant la liste de tous les rapports disponibles, dans ses consignes : chaque section / question de l'audit complet (par chapitre), Screaming Frog, NavRank / ClickRank, Opquast, sources de données, analyses, avec l'outil et les arguments à utiliser. Avec `GPSEM_SITE_ID`, la liste est celle du site : rapports indisponibles signalés (source non connectée, pas de crawl…) et problèmes Screaming Frog relevés au dernier crawl.

Le catalogue complet est aussi exposé :
- en outils : `listReports` (général) et `listReportsForSite` ;
- en ressources MCP : `gpsem://rapports` et `gpsem://sites/{siteId}/rapports`.

## Export en fichier

Pour exporter une grosse liste (pages, mots-clés, tableau d'un outil GPSEM…), l'assistant n'a pas à la lire tranche par tranche dans la conversation : avec `GPSEM_EXPORT_DIR`, le serveur écrit lui-même la réponse dans un fichier de ce dossier.

```json
"env": { "GPSEM_API_TOKEN": "gpsem_votre_token", "GPSEM_EXPORT_DIR": "C:\\Users\\moi\\exports-gpsem" }
```

Chaque outil de lecture reçoit alors deux arguments de plus :

| Argument | | Rôle |
|---|---|---|
| `enregistrer_sous` | texte | Nom de fichier relatif au dossier d'export, ex. `pages-site.json` ou `2026-10/mots-cles.csv` (les sous-dossiers sont créés). Extensions admises : `.json`, `.jsonl`, `.csv`. Un chemin absolu ou contenant `..` est refusé |
| `toutes_les_pages` | vrai / faux (défaut faux) | Si la réponse est paginée (`limit` / `page`, ou `offset`), enchaîne les pages jusqu'au bout et réunit tout dans le même fichier, dans la limite de `GPSEM_EXPORT_MAX_PAGES` |

La réponse **complète** est écrite dans le fichier, sans la troncature de `GPSEM_MAX_CHARS`. L'assistant ne reçoit qu'un accusé : chemin du fichier, taille, nombre de lignes, `meta.total`, noms des colonnes et les 3 premières lignes en aperçu.

- `.json` : la réponse telle que reçue ; avec `toutes_les_pages`, `{ meta, data: [...] }` avec toutes les lignes.
- `.jsonl` : une ligne par élément de la liste.
- `.csv` : une ligne par élément, colonnes = toutes les clés de premier niveau, valeurs imbriquées en JSON, séparateur `;`, UTF-8 avec BOM (s'ouvre directement dans Excel).

`.jsonl` et `.csv` demandent une réponse en liste ; une réponse qui n'en est pas une s'enregistre en `.json`. Si une erreur survient en cours de pagination, les pages déjà lues restent dans le fichier et l'accusé dit où reprendre. Un fichier du même nom est remplacé. Les outils qui modifient des données n'ont pas ces arguments, et le token n'est jamais écrit dans un fichier.

## Bonnes pratiques intégrées

- **Données par étapes** : les grosses réponses sont résumées ou paginées (sections d'audit : `data_index` puis `data=` / `bloc=` ; cartographie : `cluster=`, `q=`, `page_id=` ; listes : `limit`, `page`). Au-delà de `GPSEM_MAX_CHARS`, la réponse est tronquée avec une indication pour affiner la demande.
- **Historique** : l'assistant lit `getHistoriqueCodes` et choisit le code le plus précis, ou le code générique de la cible (`100-09-001` site, `300-09-001` page, `310-09-001` catégorie, `320-09-001` archive). Les événements ajoutés par le MCP portent la source `mcp`.
- **Éditeurs de contenu** : avant de modifier un contenu, l'assistant lit l'éditeur de la page (`getPage`, champ `editor`). Page en blocs : les délimiteurs de blocs sont conservés. Page Elementor : il modifie la structure (`elementor_data`) en gardant identifiants et réglages de style ; un contenu qui ne correspond plus à la structure est refusé plutôt que d'écraser la mise en page. Les widgets et leurs réglages viennent de `getContentEditors`.
- **Cas d'usage guidés** : les consignes du serveur décrivent comment enchaîner les outils pour quatre demandes types — diagnostic d'un problème (dater la baisse dans Search Console, examiner d'abord les changements du site des 45 jours avant — historique, attribution des pages en chute, archives du web — puis seulement les mises à jour Google, inspecter thème, outils et scripts en cas de changement ou de piratage), amélioration du site, recherche de gains de positions, suivi d'un site ou d'une URL (attendre le passage de Google, visible dans l'historique, avant de juger l'effet d'une modification). Le serveur gpsem-audit ajoute les modes d'audit (lancement, migration / refonte / changement de CMS, chute, croissance, contrôle périodique) : déroulé commun cadrage → point zéro → diagnostic → décisions humaines → exécution → mesure à J+1 / 7 / 30 / 90.
- **Actions à effet réel** (publication CMS, rédaction automatique, création de site, génération d'audit, modification du compte) : signalées aux clients MCP comme non en lecture seule ; l'assistant est invité à demander confirmation.

## Vérifier l'installation

```bash
npx -y github:puples/gpsem-mcp --list-tools
```

Affiche la liste des outils (ne nécessite pas de token).

Documentation de l'API : [app.gpsem.io/api/v1/external/docs](https://app.gpsem.io/api/v1/external/docs).

## Licence

MIT
