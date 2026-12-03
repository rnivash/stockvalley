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

  const profitTargets = [500, 1000, 1500, 2000, 2500];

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
            const investment = buyPrice * quantity;

            return (
              <article className="intraday-card" key={entry.id}>
                <div className="intraday-trade-head">
                  <div>
                    <span className="intraday-symbol-label">Stock</span>
                    <h3>{entry.symbol}</h3>
                  </div>
                  <span className="intraday-action">Buy</span>
                </div>

                <dl className="intraday-summary">
                  <div>
                    <dt>Buy price</dt>
                    <dd>{currency(buyPrice)}</dd>
                  </div>
                  <div>
                    <dt>Quantity</dt>
                    <dd>{quantity}</dd>
                  </div>
                  <div>
                    <dt>Investment</dt>
                    <dd>{currency(investment)}</dd>
                  </div>
                </dl>

                <div className="intraday-targets">
                  <span className="intraday-targets-label">Sell targets</span>
                  <div className="intraday-target-grid">
                    {profitTargets.map((target) => {
                      const sellPrice =
                        quantity > 0 ? buyPrice + target / quantity : 0;

                      return (
                        <div className="intraday-target" key={target}>
                          <span>{currency(target)} profit</span>
                          <strong>{currency(sellPrice)}</strong>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
