import { test } from 'node:test';
import assert from 'node:assert/strict';
import { titre, bulletin } from './bulletin.mjs';

test('le titre du bulletin est affiché', () => {
  assert.equal(titre(), 'Bulletin du campus');
});

test('le bulletin annonce un atelier Git', () => {
  assert.match(bulletin(), /Atelier Git - 14 h/);
});