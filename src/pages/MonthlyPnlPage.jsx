import { formatMonthLabel, getDateKey } from '../utils';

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

  const InterestCalc = {};
  const DepositCalc = {};
  let principal = 0;
  let DepositDetails = [...sortedCashEntries.sort((a, b) => a.date.localeCompare(b.date))];


  const today = new Date();
  for (const iDate = new Date(DepositDetails.at(0).date); iDate <= today; iDate.setDate(iDate.getDate() + 1)) {
    const monthKey = `${iDate.getFullYear()}-${String(iDate.getMonth() + 1).padStart(2, '0')}`;
    let dayTrans = DepositDetails.filter((entry) => 
      new Date(entry.date).toDateString() === iDate.toDateString());

    if (!InterestCalc[monthKey]) {
      InterestCalc[monthKey] = 0;
      DepositCalc[monthKey] = { Deposit: 0, Withdraw: 0, Outstanding: 0 };
    }

    for (const transaction of dayTrans) {
      if (transaction.type === 'deposit') {
        principal += transaction.amount;
        DepositCalc[monthKey].Deposit += transaction.amount;
      } else if (transaction.type === 'withdraw') {
        principal -= transaction.amount;
        DepositCalc[monthKey].Withdraw += transaction.amount;
      }
    }


    const dailyInterest = (principal * 6) / (100 * 365);

    InterestCalc[monthKey] += dailyInterest;
    DepositCalc[monthKey].Outstanding = principal;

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
                <span>Deposit: {currencyFormatter(DepositCalc[item.monthKey]?.Deposit || 0)},
                  Withdraw: {currencyFormatter(DepositCalc[item.monthKey]?.Withdraw || 0)}</span>
                <span>Outstanding: {currencyFormatter(DepositCalc[item.monthKey]?.Outstanding || 0)},
                  Bank Interest: {currencyFormatter(InterestCalc[item.monthKey] || 0)}</span>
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
