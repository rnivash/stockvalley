import { useMemo } from 'react';
import { currency, getDateKey, toAction, toNumber } from '../utils';

export function IntradayPage({ stockEntries }) {
  const todaysBuyEntries = useMemo(() => {
    const today = getDateKey(new Date());

    return (stockEntries || []).reduce((entries, stockEntry) => {
      if (
        getDateKey(stockEntry.date) === today &&
        toAction(stockEntry.action) === 'buy'
      ) {
        entries.push(stockEntry);
      }
      return entries;
    }, []);
  }, [stockEntries]);

  const profitTargets = [500, 1000, 1500, 2000, 2500];

  return (
    <section className="panel">
      <h2>Intraday</h2>
      {todaysBuyEntries.length === 0 ? (
        <p className="empty">No buy transactions for today.</p>
      ) : (
        <ul className="allocation-legend">
          {todaysBuyEntries.map((entry) => {
            const quantity = toNumber(entry.quantity);
            const buyPrice = toNumber(entry.price);

            return (
              <li key={entry.id}>
                <div className="active-stock-symbol">
                  <strong>{entry.symbol}</strong>
                </div>
                <div className="active-stock-details">
                  <span>Buy: {currency(buyPrice)}</span>
                  <span>Quantity: {quantity}</span>
                  <span>Investment: {currency(buyPrice * quantity)}</span>
                </div>
                <div className="metric-badges">
                  {profitTargets.map((target) => {
                    const sellPrice =
                      quantity > 0 ? buyPrice + target / quantity : 0;

                    return (
                      <span
                        key={target}
                        className="metric-badge net-profit-good"
                      >
                        {currency(target)} profit → {currency(sellPrice)}
                      </span>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
