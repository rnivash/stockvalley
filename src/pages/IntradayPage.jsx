import { useMemo } from 'react';
import { currency, getDateKey, toAction, toNumber } from '../utils';

export function IntradayPage({ stockEntries, manualMappings = [] }) {
  const todaysBuyEntries = useMemo(() => {
    const today = getDateKey(new Date());
    const mappedBuyIds = new Set(
      (manualMappings || []).map((mapping) => mapping.buyId)
    );

    return (stockEntries || []).reduce((entries, stockEntry) => {
      if (
        getDateKey(stockEntry.date) === today &&
        toAction(stockEntry.action) === 'buy' &&
        !mappedBuyIds.has(stockEntry.id)
      ) {
        entries.push(stockEntry);
      }
      return entries;
    }, []);
  }, [stockEntries, manualMappings]);

  const profitTargets = [500, 1000, 1500, 2000];

  return (
    <section className="panel intraday-page">
      <div className="intraday-header">
        <div>
          <span className="intraday-eyebrow">Today’s trades</span>
          <h2>Intraday</h2>
        </div>
        {todaysBuyEntries.length > 0 && (
          <span className="intraday-count">
            {todaysBuyEntries.length}{' '}
            {todaysBuyEntries.length === 1 ? 'buy' : 'buys'}
          </span>
        )}
      </div>

      {todaysBuyEntries.length === 0 ? (
        <div className="intraday-empty">
          <span aria-hidden="true">—</span>
          <p>No buy transactions for today.</p>
        </div>
      ) : (
        <div className="intraday-list">
          {todaysBuyEntries.map((entry) => {
            const quantity = toNumber(entry.quantity);
            const buyPrice = toNumber(entry.price);

            return (
              <article className="intraday-card" key={entry.id}>
                <div className="intraday-trade-head">
                  <span>{entry.symbol}</span>
                  <span className="intraday-trade-details">
                    {quantity} × {currency(buyPrice)}
                  </span>
                </div>

                <div className="intraday-targets">
                  <ol className="intraday-target-grid">
                    {profitTargets.map((target) => {
                      const sellPrice =
                        quantity > 0 ? buyPrice + target / quantity : 0;

                      return (
                        <li className="intraday-target" key={target}>
                          <span>{currency(target)}</span>
                          <span>− Sell at {currency(sellPrice)}</span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
