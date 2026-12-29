#!/usr/bin/env node
// Serveur MCP « GPSEM Plan » : quoi faire, maintenant et ensuite. Opérationnel, sans rapport avec l'audit technique (gpsem-audit).
process.env.GPSEM_PROFIL = 'plan';
await import('./index.js');
