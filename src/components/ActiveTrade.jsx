import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const formatDaysAgo = (value) => {
  if (!value) return '0';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '0';

  const diffMs = Date.now() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return '1';
  if (diffDays === 1) return '1';
  return `${diffDays}`;
};

export function ActiveTrade({
  currency: currencyFormatter,
  openStocks = {},
}) {
  const history = useNavigate();
  const [sortBy, setSortBy] = useState('Price');

  const orderedStocks = useMemo(() => {
    const entries = Object.entries(openStocks);

    if (sortBy === 'Price') {
      return [...entries].sort(([, [, totalPriceA]], [, [, totalPriceB]]) =>
        totalPriceB - totalPriceA
      );
    }

    return [...entries].sort(([, [, , dateA]], [, [, , dateB]]) =>
      new Date(dateA) - new Date(dateB)
    );
  }, [openStocks, sortBy]);

  return (
    <section className="panel active-trades">
      <div className="active-trades-header">
        <div>
          <small>Portfolio</small>
          <h2>Active trades</h2>
        </div>
        {Object.keys(openStocks).length ? (
          <span className="active-trades-count">
            {Object.keys(openStocks).length} {Object.keys(openStocks).length === 1 ? 'stock' : 'stocks'}
          </span>
        ) : null}
      </div>
      <div className="active-trades-toolbar">
        <span>Sort by</span>
        <div className="active-trades-sort" aria-label="Sort active trades">
          <button
            type="button"
            className={sortBy === 'Price' ? 'active' : ''}
            aria-pressed={sortBy === 'Price'}
            onClick={() => setSortBy('Price')}
          >
            Invested
          </button>
          <button
            type="button"
            className={sortBy === 'Time' ? 'active' : ''}
            aria-pressed={sortBy === 'Time'}
            onClick={() => setSortBy('Time')}
          >
            Oldest
          </button>
        </div>
      </div>
      {Object.keys(openStocks).length ? (
        <ul className="allocation-legend active-trades-list">
          {orderedStocks.map(([symbol, [quantity, totalAmount, date]]) => {
            const openAvgPrice = totalAmount / quantity;
            const projectedSellPrice =
              openAvgPrice !== null && typeof openAvgPrice !== 'undefined' && openAvgPrice !== 0
                ? openAvgPrice * 1.04
                : null;
            const gainPercent = projectedSellPrice
              ? ((projectedSellPrice - openAvgPrice) / openAvgPrice) * 100
              : 0;

            return (
              <li className="active-trade-row" key={symbol}>
                <div className="active-stock-symbol">
                  <button
                    className="active-trade-symbol-btn"
                    type="button"
                    onClick={() => history("/split-view/" + symbol)}
                  >
                    {symbol}
                  </button>
                </div>
                {quantity !== null && openAvgPrice !== null && (
                  <div className="active-stock-details">
                    <div className="active-trade-value">
                      <span>Avg. buy</span>
                      <strong>{currencyFormatter(openAvgPrice)}</strong>
                    </div>
                    <div className="active-trade-value">
                      <span>Target sell</span>
                      <strong>{currencyFormatter(projectedSellPrice)}</strong>
                    </div>
                    <div className="active-trade-value">
                      <span>Quantity</span>
                      <strong>{quantity}</strong>
                    </div>
                  </div>
                )}
                <div className="active-trade-summary">
                  <strong>{currencyFormatter(totalAmount)}</strong>
                  <span className="active-trade-age">
                    {sortBy === 'Time' ? `${formatDaysAgo(date)}d` : `+${gainPercent.toFixed(0)}% target`}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="empty">No active stock investments yet.</p>
      )}
    </section>
  );
}
