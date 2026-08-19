import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { mayShowPrice, buildAmazonLink, buildEbayLink, discountPercent, isEventActive, daysUntilExpiry } from '../lib/rules.js';

const NOW = new Date('2026-08-18T12:00:00Z').getTime();
const HOUR = 3_600_000;
const AN = { enabled: true, now: NOW };

function deal(overrides = {}) {
  return {
    price: 99.99,
    priceSource: 'creators-api',
    fetchedAt: new Date(NOW - 2 * HOUR).toISOString(),
    ...overrides,
  };
}

describe('mayShowPrice', () => {
  test('ohne Freigabe wird nie ein Preis gezeigt, auch bei perfekten Daten', () => {
    assert.equal(mayShowPrice(deal(), { enabled: false, now: NOW }), false);
  });

  test('Standardaufruf ohne Optionen zeigt keinen Preis', () => {
    assert.equal(mayShowPrice(deal()), false);
  });

  test('frischer API-Preis wird gezeigt', () => {
    assert.equal(mayShowPrice(deal(), AN), true);
  });

  test('genau 24 Stunden alt zählt noch', () => {
    assert.equal(mayShowPrice(deal({ fetchedAt: new Date(NOW - 24 * HOUR).toISOString() }), AN), true);
  });

  test('eine Minute über der Grenze wird verworfen', () => {
    assert.equal(mayShowPrice(deal({ fetchedAt: new Date(NOW - 24 * HOUR - 60_000).toISOString() }), AN), false);
  });

  test('andere Datenquelle wird verworfen', () => {
    assert.equal(mayShowPrice(deal({ priceSource: 'scraper' }), AN), false);
    assert.equal(mayShowPrice(deal({ priceSource: null }), AN), false);
  });

  test('fehlender oder unlesbarer Zeitstempel wird verworfen', () => {
    assert.equal(mayShowPrice(deal({ fetchedAt: null }), AN), false);
    assert.equal(mayShowPrice(deal({ fetchedAt: 'irgendwann' }), AN), false);
  });

  test('Zeitstempel aus der Zukunft wird verworfen', () => {
    assert.equal(mayShowPrice(deal({ fetchedAt: new Date(NOW + HOUR).toISOString() }), AN), false);
  });

  test('Preis 0, null oder negativ wird nicht gezeigt', () => {
    assert.equal(mayShowPrice(deal({ price: 0 }), AN), false);
    assert.equal(mayShowPrice(deal({ price: null }), AN), false);
    assert.equal(mayShowPrice(deal({ price: -5 }), AN), false);
  });

  test('kürzere Höchstdauer wird respektiert', () => {
    const sechsStunden = { ...AN, maxAgeHours: 6 };
    assert.equal(mayShowPrice(deal(), sechsStunden), true);
    assert.equal(mayShowPrice(deal({ fetchedAt: new Date(NOW - 7 * HOUR).toISOString() }), sechsStunden), false);
  });

  test('kein Absturz bei fehlendem Objekt', () => {
    assert.equal(mayShowPrice(null, AN), false);
    assert.equal(mayShowPrice(undefined, AN), false);
  });
});

describe('buildAmazonLink', () => {
  const de = { base: 'https://www.amazon.de', tag: 'klarblickhome-21' };

  test('baut einen Link mit Tag', () => {
    assert.equal(
      buildAmazonLink(de, 'B0DJ6ZPS3Y'),
      'https://www.amazon.de/dp/B0DJ6ZPS3Y?tag=klarblickhome-21'
    );
  });

  test('unterschiedliche Platzierungs-Tags landen im Link', () => {
    const link = buildAmazonLink({ ...de, tag: 'dealadler-guide-21' }, 'B0DJ6ZPS3Y');
    assert.match(link, /tag=dealadler-guide-21$/);
  });

  test('ungültige ASIN wirft', () => {
    assert.throws(() => buildAmazonLink(de, 'B0DJ6'), /Ungültige ASIN/);
    assert.throws(() => buildAmazonLink(de, 'b0dj6zps3y'), /Ungültige ASIN/);
    assert.throws(() => buildAmazonLink(de, ''), /Ungültige ASIN/);
  });

  test('fehlendes Tag wirft, statt einen Link ohne Provision zu bauen', () => {
    assert.throws(() => buildAmazonLink({ base: de.base, tag: '' }, 'B0DJ6ZPS3Y'), /Amazon-Tag fehlt/);
  });
});

describe('discountPercent', () => {
  test('rechnet den Rabatt', () => {
    assert.equal(discountPercent({ price: 75, oldPrice: 100 }), 25);
  });

  test('gibt 0 ohne belastbaren Streichpreis', () => {
    assert.equal(discountPercent({ price: 100, oldPrice: 100 }), 0);
    assert.equal(discountPercent({ price: 100, oldPrice: 90 }), 0);
    assert.equal(discountPercent({ price: 100, oldPrice: null }), 0);
    assert.equal(discountPercent({}), 0);
    assert.equal(discountPercent(null), 0);
  });
});

describe('buildEbayLink', () => {
  const de = {
    base: 'https://www.ebay.de',
    rotationId: '707-53477-19255-0',
    campaignId: '5339192474',
  };

  test('baut einen vollständigen EPN-Link', () => {
    const link = buildEbayLink(de, '123456789012');
    assert.match(link, /^https:\/\/www\.ebay\.de\/itm\/123456789012\?/);
    assert.match(link, /mkevt=1/);
    assert.match(link, /mkcid=1/);
    assert.match(link, /mkrid=707-53477-19255-0/);
    assert.match(link, /campid=5339192474/);
    assert.match(link, /toolid=10001/);
  });

  test('customid wird gesetzt, wenn übergeben', () => {
    assert.match(buildEbayLink(de, '123456789012', 'saugroboter-ratgeber'), /customid=saugroboter-ratgeber/);
  });

  test('customid fehlt, wenn nicht übergeben', () => {
    assert.doesNotMatch(buildEbayLink(de, '123456789012'), /customid/);
  });

  test('fehlende Campaign ID wirft, statt einen Link ohne Provision zu bauen', () => {
    assert.throws(() => buildEbayLink({ ...de, campaignId: null }, '123456789012'), /Campaign-ID fehlt/);
  });

  test('fehlende Rotation ID wirft', () => {
    assert.throws(() => buildEbayLink({ ...de, rotationId: '' }, '123456789012'), /Rotation-ID fehlt/);
  });

  test('ungültige Artikelnummer wirft', () => {
    assert.throws(() => buildEbayLink(de, '12345'), /Ungültige eBay-Artikelnummer/);
    assert.throws(() => buildEbayLink(de, 'B0DJ6ZPS3Y'), /Ungültige eBay-Artikelnummer/);
  });

  test('unterschiedliche Kampagnen landen im Link', () => {
    const karten = buildEbayLink({ ...de, campaignId: '5339192474' }, '123456789012');
    const ratgeber = buildEbayLink({ ...de, campaignId: '5339192475' }, '123456789012');
    assert.notEqual(karten, ratgeber);
  });
});

describe('isEventActive und daysUntilExpiry', () => {
  const NOW2 = new Date('2026-08-18T12:00:00Z').getTime();
  const TAG = 24 * 60 * 60 * 1000;

  test('Event in der Zukunft ist aktiv', () => {
    assert.equal(isEventActive({ expiresAt: '2027-01-01' }, NOW2), true);
  });

  test('Event in der Vergangenheit ist nicht aktiv', () => {
    assert.equal(isEventActive({ expiresAt: '2020-01-01' }, NOW2), false);
  });

  test('Event ohne expiresAt ist nicht aktiv', () => {
    assert.equal(isEventActive({}, NOW2), false);
    assert.equal(isEventActive(null, NOW2), false);
  });

  test('Event mit unlesbarem Datum ist nicht aktiv', () => {
    assert.equal(isEventActive({ expiresAt: 'bald' }, NOW2), false);
  });

  test('Grenzfall: Ablauf exakt jetzt gilt als abgelaufen', () => {
    assert.equal(isEventActive({ expiresAt: new Date(NOW2).toISOString() }, NOW2), false);
  });

  test('daysUntilExpiry rechnet auf ganze Tage ab', () => {
    const in5Tagen = new Date(NOW2 + 5 * TAG).toISOString();
    assert.equal(daysUntilExpiry({ expiresAt: in5Tagen }, NOW2), 5);
  });

  test('daysUntilExpiry ist negativ für abgelaufene Events', () => {
    const vor2Tagen = new Date(NOW2 - 2 * TAG).toISOString();
    assert.equal(daysUntilExpiry({ expiresAt: vor2Tagen }, NOW2) < 0, true);
  });

  test('daysUntilExpiry ohne Datum ist -Infinity', () => {
    assert.equal(daysUntilExpiry({}, NOW2), -Infinity);
  });
});
