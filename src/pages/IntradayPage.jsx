import { useMemo } from 'react';
import { getDateKey } from '../utils';

export function IntradayPage({ pnlByDate, stockEntriesMap, stockEntries }) {
  const todaysStockEntries = useMemo(() => {
    const today = getDateKey(new Date());

    return (stockEntries || []).reduce((entries, stockEntry) => {
      if (getDateKey(stockEntry.date) === today) {
        entries.push(stockEntry);
      }
      return entries;
    }, []);
  }, [stockEntries]);

  return (
    <section className="panel">
      <h2>Intraday</h2>
      {todaysStockEntries.length === 0 ? (
        <p className="empty">Intraday trading records will appear here.</p>
      ) : (
        <ul>
          {todaysStockEntries.map((entry) => (
            <li key={entry.id}>
              {entry.symbol} - {entry.action} - {entry.quantity} @ {entry.price}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
