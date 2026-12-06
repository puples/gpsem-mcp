#!/usr/bin/env node
// Serveur MCP « GPSEM Audit » : audits de site (lancement, migration / refonte / changement de CMS, chute de trafic,
// croissance, contrôle périodique) — rapports d'audit, crawls et comparaisons, préproduction, plan de redirection,
// indexation, Opquast, et les données que ces audits lisent (Search Console, GA4, mesure d'effet), plus le socle.
process.env.GPSEM_PROFIL = 'audit';
await import('./index.js');
