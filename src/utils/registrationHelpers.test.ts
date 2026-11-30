import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EMPTY_REGISTRATION_INPUT,
  formatReceiptText,
  hasMeaningfulDraft,
  parseDraftJson,
  resolveInitialLanguage,
} from './registrationHelpers';

test('resolveInitialLanguage prioritizes ?lang=es|en|de over stored value and falls back cleanly', () => {
  assert.equal(resolveInitialLanguage('?lang=en', 'es'), 'en');
  assert.equal(resolveInitialLanguage('?lang=ES', 'en'), 'es');
  assert.equal(resolveInitialLanguage('?lang=de', 'es'), 'de');
  assert.equal(resolveInitialLanguage('?lang=DE', 'en'), 'de');
  assert.equal(resolveInitialLanguage('?foo=bar&lang=de', null), 'de');
  assert.equal(resolveInitialLanguage('?lang=fr', 'de'), 'de');
  assert.equal(resolveInitialLanguage('', 'en'), 'en');
  assert.equal(resolveInitialLanguage('', null), 'es');
});

test('hasMeaningfulDraft ignores untouched empty defaults and detects entered content', () => {
  assert.equal(hasMeaningfulDraft(EMPTY_REGISTRATION_INPUT), false);
  assert.equal(
    hasMeaningfulDraft({ ...EMPTY_REGISTRATION_INPUT, challengeTitle: 'RFQ Bot' }),
    true
  );
  assert.equal(
    hasMeaningfulDraft({ ...EMPTY_REGISTRATION_INPUT, modality: 'En equipo' }),
    true
  );
});

test('parseDraftJson safely restores valid drafts and rejects corrupted or empty ones', () => {
  assert.equal(parseDraftJson(null), null);
  assert.equal(parseDraftJson('{invalid-json'), null);
  assert.equal(parseDraftJson(JSON.stringify(EMPTY_REGISTRATION_INPUT)), null);

  const restored = parseDraftJson(
    JSON.stringify({
      fullName: 'Carlos Mendoza',
      modality: 'En equipo',
      teammates: 'Ana Ruiz',
      unknownExtra: 123,
    })
  );
  assert.ok(restored);
  assert.equal(restored.fullName, 'Carlos Mendoza');
  assert.equal(restored.modality, 'En equipo');
  assert.equal(restored.teammates, 'Ana Ruiz');
  assert.equal(restored.email, '');
});

test('formatReceiptText generates localized receipts for es and en including optional teammates', () => {
  const sample = {
    folio: 'IALAB-ENE-AB12CD',
    fullName: 'Laura Hernández',
    email: 'laura@vw.com.mx',
    department: 'M-BI — CapEx',
    challengeTitle: 'Comparador automático RFQ',
    category: 'Análisis y cruce de datos' as const,
    modality: 'En equipo' as const,
    teammates: 'Roberto Díaz',
    submittedAt: new Date('2026-01-15T16:30:00Z'),
  };

  const esText = formatReceiptText(sample, 'es');
  assert.match(esText, /IALAB-ENE-AB12CD/);
  assert.match(esText, /Folio de seguimiento:/);
  assert.match(esText, /Análisis y cruce de datos · En equipo/);
  assert.match(esText, /Equipo: Roberto Díaz/);

  const enText = formatReceiptText(sample, 'en');
  assert.match(enText, /Reference folio:/);
  assert.match(enText, /Data analysis & cross-referencing · Team/);
  assert.match(enText, /Team members: Roberto Díaz/);

  const deText = formatReceiptText(sample, 'de');
  assert.match(deText, /Referenznummer:/);
  assert.match(deText, /Datenanalyse & Datenabgleich · Im Team/);
  assert.match(deText, /Teammitglieder: Roberto Díaz/);
});
