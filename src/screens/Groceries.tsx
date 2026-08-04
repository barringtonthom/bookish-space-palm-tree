import { useMemo, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import Tabs from '../components/Tabs';
import Checkbox from '../components/Checkbox';
import { formatLong, todayIso } from '../utils/date';

const TABS = [
  { id: 'compare', label: 'Price Comparison' },
  { id: 'list', label: 'My List' }
];

export default function Groceries() {
  const stores = useAppStore((s) => s.groceryStores);
  const items = useAppStore((s) => s.groceryItems);
  const setItemPrice = useAppStore((s) => s.setItemPrice);
  const toggleItemInList = useAppStore((s) => s.toggleItemInList);

  const [tab, setTab] = useState('compare');

  const totalsByStore = useMemo(() => {
    const totals: Record<string, number> = {};
    for (const store of stores) totals[store.id] = 0;
    for (const item of items) {
      if (!item.inList) continue;
      for (const store of stores) {
        totals[store.id] += item.prices[store.id] ?? 0;
      }
    }
    return totals;
  }, [items, stores]);

  const cheapestStoreId = useMemo(() => {
    const entries = Object.entries(totalsByStore);
    if (!entries.length) return stores[0]?.id;
    return entries.reduce((min, e) => (e[1] < min[1] ? e : min))[0];
  }, [totalsByStore, stores]);

  const cheapestStore = stores.find((s) => s.id === cheapestStoreId);
  const weeklyTotal = totalsByStore[cheapestStoreId] ?? 0;

  return (
    <>
      <ScreenHeader title="GROCERIES" />

      <Card>
        <Tabs tabs={TABS} activeId={tab} onChange={setTab} />

        <div className="between" style={{ marginBottom: 8 }}>
          <span className="small muted">Stores in Plantation, FL</span>
          <button className="btn btn-ghost btn-sm">Edit</button>
        </div>

        <div className="store-pills">
          {stores.map((s) => (
            <div key={s.id} className={`store-pill ${s.id === cheapestStoreId ? 'active' : ''}`}>
              <div className="name">{s.name}</div>
              <div className="loc">{s.location}</div>
            </div>
          ))}
        </div>

        {tab === 'compare' ? (
          <table className="compare">
            <thead>
              <tr>
                <th>Item</th>
                {stores.map((s) => (
                  <th key={s.id}>{s.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const cheapest = stores.reduce((min, s) => {
                  const p = item.prices[s.id] ?? Infinity;
                  return p < min.price ? { id: s.id, price: p } : min;
                }, { id: '', price: Infinity });
                return (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    {stores.map((s) => {
                      const price = item.prices[s.id];
                      const isCheapest = s.id === cheapest.id;
                      return (
                        <td key={s.id} className={isCheapest ? 'cheapest' : undefined}>
                          {price != null ? `$${price.toFixed(2)}` : '—'}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="col" style={{ gap: 2 }}>
            {items.map((item) => {
              const cheapest = stores.reduce((min, s) => {
                const p = item.prices[s.id] ?? Infinity;
                return p < min.price ? { id: s.id, price: p } : min;
              }, { id: '', price: Infinity });
              const cheapestStoreName = stores.find((s) => s.id === cheapest.id)?.name ?? '—';
              return (
                <div key={item.id} className="exercise-row" style={{ gridTemplateColumns: '40px 1fr 120px 100px 32px' }}>
                  <Checkbox checked={item.inList} onToggle={() => toggleItemInList(item.id)}>{''}</Checkbox>
                  <div>
                    <div className="exercise-name">{item.name}</div>
                    <div className="exercise-sub">Cheapest: {cheapestStoreName}</div>
                  </div>
                  <input
                    type="number"
                    step="0.01"
                    value={item.prices[cheapest.id] ?? ''}
                    onChange={(e) => setItemPrice(item.id, cheapest.id, Number(e.target.value) || 0)}
                  />
                  <div className="center small" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                    ${cheapest.price !== Infinity ? cheapest.price.toFixed(2) : '0.00'}
                  </div>
                  <span />
                </div>
              );
            })}
          </div>
        )}
      </Card>

      <div className="grid-3">
        <Card>
          <div className="stat-label">Cheapest store</div>
          <div className="stat-value" style={{ color: 'var(--accent)' }}>{cheapestStore?.name ?? '—'}</div>
          <div className="tiny muted">${weeklyTotal.toFixed(2)} basket</div>
        </Card>
        <Card>
          <div className="stat-label">Weekly estimate</div>
          <div className="stat-value" style={{ color: 'var(--accent)' }}>${weeklyTotal.toFixed(2)}</div>
          <div className="tiny muted">at {cheapestStore?.name ?? '—'}</div>
        </Card>
        <Card>
          <div className="stat-label">Monthly estimate</div>
          <div className="stat-value" style={{ color: 'var(--accent)' }}>${(weeklyTotal * 4).toFixed(2)}</div>
          <div className="tiny muted">~4 weeks</div>
        </Card>
      </div>

      <div className="banner">
        Prices may vary. Last updated: {formatLong(todayIso())}
      </div>
    </>
  );
}
