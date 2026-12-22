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

  const handleOpenStocksSort = (event) => {
    setSortBy(event.target.value);
  };

  return (
    <section className="panel">
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
        <label>
          <input
            type="radio"
            name="openStocksSort"
            value="Price"
            defaultChecked
            onClick={handleOpenStocksSort}
          />
          Price
        </label>
        <label>
          <input
            type="radio"
            name="openStocksSort"
            value="Time"
            onClick={handleOpenStocksSort}
          />
          Time
        </label>
      </div>
      {Object.keys(openStocks).length ? (
        <ul className="allocation-legend">
          {orderedStocks.map(([symbol, [quantity, totalAmount, date]]) => {
            const openAvgPrice = totalAmount / quantity;
            const projectedSellPrice =
              openAvgPrice !== null && typeof openAvgPrice !== 'undefined' && openAvgPrice !== 0
                ? openAvgPrice * 1.04
                : null;

            return (
              <li key={symbol}>
                <div className="active-stock-symbol">
                  <button className="plain-btn" onClick={() => history("/split-view/" + symbol)}>
                    {symbol}
                  </button>
                </div>
                {quantity !== null && openAvgPrice !== null && (
                  <div className="active-stock-details">
                    <span>Buy: {currencyFormatter(openAvgPrice)}</span>
                    <span>Sell: {currencyFormatter(projectedSellPrice)}</span>
                    <span>Quantity: {quantity}</span>
                    <p className="stock-age-badge">
                      {sortBy === 'Price' ? currencyFormatter(totalAmount) : formatDaysAgo(date)}
                    </p>
                  </div>
                )}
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
