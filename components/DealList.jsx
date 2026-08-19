'use client';

import { useMemo, useState } from 'react';
import DealCard from './DealCard';
import { discountPercent } from '../lib/rules';

const PRICE_SORTS = [
  { value: 'discount', label: 'Höchster Rabatt' },
  { value: 'price-asc', label: 'Preis aufsteigend' },
  { value: 'price-desc', label: 'Preis absteigend' },
];

const BASE_SORTS = [
  { value: 'newest', label: 'Neu aufgenommen' },
  { value: 'title', label: 'Name A–Z' },
];

export default function DealList({ deals, pricesVisible = false }) {
  // Preis-Sortierungen nur anbieten, wenn überhaupt Preise sichtbar sind –
  // sonst sortieren die Optionen ins Leere.
  const sortOptions = pricesVisible ? [...PRICE_SORTS, ...BASE_SORTS] : BASE_SORTS;

  const [category, setCategory] = useState('Alle');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState(sortOptions[0].value);

  // Wird die Preisanzeige umgeschaltet, verschwinden Sortieroptionen. Ein
  // veralteter State würde dann auf einen nicht mehr vorhandenen Wert zeigen.
  const activeSort = sortOptions.some((option) => option.value === sort)
    ? sort
    : sortOptions[0].value;

  const categories = useMemo(
    () => ['Alle', ...new Set(deals.map((deal) => deal.category).filter(Boolean))],
    [deals]
  );

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const filtered = deals.filter((deal) => {
      const matchesCategory = category === 'Alle' || deal.category === category;
      const matchesQuery =
        !needle ||
        deal.title.toLowerCase().includes(needle) ||
        (deal.description || '').toLowerCase().includes(needle);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...filtered];
    switch (activeSort) {
      case 'discount':
        sorted.sort((a, b) => discountPercent(b) - discountPercent(a));
        break;
      case 'price-asc':
        sorted.sort((a, b) => (a.price || Infinity) - (b.price || Infinity));
        break;
      case 'price-desc':
        sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case 'title':
        sorted.sort((a, b) => a.title.localeCompare(b.title, 'de'));
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => String(b.addedAt || '').localeCompare(String(a.addedAt || '')));
    }
    return sorted;
  }, [deals, category, query, activeSort]);

  return (
    <>
      <div className={`controls${categories.length > 2 ? '' : ' controls--single'}`}>
        {/* Bei nur einer Kategorie wäre der Filter eine Attrappe – dann weglassen. */}
        {categories.length > 2 ? (
          <div className="category-filter" role="group" aria-label="Nach Kategorie filtern">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn${category === cat ? ' active' : ''}`}
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        ) : null}

        <div className="controls-right">
          <label className="visually-hidden" htmlFor="deal-search">Produkte durchsuchen</label>
          <input
            id="deal-search"
            type="search"
            className="search-input"
            placeholder="Produkt suchen …"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />

          <label className="visually-hidden" htmlFor="deal-sort">Sortierung</label>
          <select
            id="deal-sort"
            className="sort-select"
            value={activeSort}
            onChange={(event) => setSort(event.target.value)}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
      </div>

      <p className="result-count" aria-live="polite">
        {visible.length} von {deals.length} Produkten
      </p>

      {visible.length === 0 ? (
        <div className="empty-state">
          <p>Kein Produkt passt zu dieser Auswahl.</p>
          <button
            type="button"
            className="filter-btn"
            onClick={() => {
              setCategory('Alle');
              setQuery('');
            }}
          >
            Filter zurücksetzen
          </button>
        </div>
      ) : (
        <div className="deal-grid">
          {visible.map((deal, index) => (
            <DealCard key={deal.asin || deal.id} deal={deal} priority={index < 3} />
          ))}
        </div>
      )}
    </>
  );
}
