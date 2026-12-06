#!/usr/bin/env node
// Serveur MCP « GPSEM Gestion » : compte et entreprise (fiche, informations), sites (création, réglages, mentions
// légales), historique et jalons datés du site, plus le socle.
process.env.GPSEM_PROFIL = 'gestion';
await import('./index.js');
