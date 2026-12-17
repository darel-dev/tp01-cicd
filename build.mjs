import { mkdirSync, writeFileSync } from 'node:fs';
import { bulletin } from './bulletin.mjs';

mkdirSync('dist', { recursive: true });
writeFileSync('dist/bulletin.txt', bulletin(), 'utf8');
console.log('Fichier produit : dist/bulletin.txt');