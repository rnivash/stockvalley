import { formatMonthLabel } from '../utils';

export function MonthlyPnlPage({
  currency: currencyFormatter,
  pnlByDate,
  sortedCashEntries
}) {
  const monthlyPerformanceRows = {};

  let totalprofit = 0;

  for (const date in pnlByDate) {
    const month = date.slice(0, 7);
    totalprofit += pnlByDate[date];
    monthlyPerformanceRows[month] = (monthlyPerformanceRows[month] || 0) + pnlByDate[date];
  }

  const monthpnl = Object.entries(monthlyPerformanceRows)
    .sort(([date1], [date2]) => date1.localeCompare(date2))
    .map(([monthKey, netPnl]) => ({ monthKey, netPnl }));

  return (
    <section className="panel monthly-pnl-page">
      <h2>Month Wise Overall Profit / Loss</h2>
      <p className="chart-summary">
        Net P/L includes realized trade P/L and DP charges. Gain % is calculated
        as net P/L divided by cumulative net funds (carry-forward of monthly
        fund added minus withdrawn).
      </p>
      <h2>Total: <strong className={totalprofit >= 0 ? 'cell-good' : 'cell-bad'}>
                    {currencyFormatter(totalprofit)}
                  </strong></h2>
      

      {monthpnl.length ? (
        <section className="monthly-chart-wrap">
          <h3>Monthly Gain Percentage</h3>
          <div className="monthly-chart-list">
            {monthpnl.map((item) => (
              <article
                key={`${item.monthKey}-gain`}
                className="monthly-chart-row"
              >
                <div className="monthly-row-head">
                  <strong>{formatMonthLabel(item.monthKey)}</strong>
                  <strong className={item.netPnl >= 0 ? 'cell-good' : 'cell-bad'}>
                    {currencyFormatter(item.netPnl)}
                  </strong>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <p className="empty">No monthly trade data available yet.</p>
      )}
    </section>
  );
}
