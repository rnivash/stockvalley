import { currency } from '../utils';
import { toAction, toNumber } from '../utils';
import { ActiveTrade } from '../components/ActiveTrade';
import { TodayBooked } from '../components/TodayBooked';

export function DashboardPage({
  currency: currencyFormatter,
  stockEntries,
  manualMappings,
  pnlByDate,
  dpchargetotal,
  dividendtotal,
  fundtotal }) {



  let tax = 0;

  for (let i in stockEntries) {
    let itm = stockEntries[i];
    tax = tax + itm.charges;

  }

  let totalprofit = 0;

  for (let idx in pnlByDate) {
    totalprofit = totalprofit + pnlByDate[idx];
  }

  let grossprofit = totalprofit;

  totalprofit = totalprofit - dpchargetotal;

  const symbolBuys = stockEntries.filter((item) => toAction(item.action) === 'buy');

  const buyAllocated = {};

  manualMappings.forEach((link) => {
    if (!buyAllocated[link.buyId])
      buyAllocated[link.buyId] = 1;
  });

  const unlinkedBuys = symbolBuys.filter((b) => {
    const allocated = buyAllocated[b.id] || 0;
    return allocated < 1;
  });

  const openStocks = {};

  unlinkedBuys.forEach((link) => {
    if (!openStocks[link.symbol])
      openStocks[link.symbol] = [link.quantity, (link.price * link.quantity) + (link.charges || 0), link.date];
    else {
      openStocks[link.symbol][0] += link.quantity;
      openStocks[link.symbol][1] += ((link.price * link.quantity) + (link.charges || 0));
      openStocks[link.symbol][2] = openStocks[link.symbol][2] > link.date ? openStocks[link.symbol][2] : link.date;
    }

  });

  // write for loop using openStocks

  let totalopeninvestdamount = 0;

  for (const [symbol, [quantity, totalAmount]] of Object.entries(openStocks)) {
    totalopeninvestdamount += totalAmount;
  }

  const NetDeposit = fundtotal[0] - fundtotal[1];

  const DepositAndProfit = NetDeposit + totalprofit;

  const prjectedBalnceAmount = DepositAndProfit - totalopeninvestdamount;


  return (
    <>
      <section className="summary-grid">
        <article className="card good">
          <small>Deposits &amp; Withdrawals</small>
          <div className="metric-badges">
            <span className="metric-badge deposit">
              Deposited {currencyFormatter(fundtotal[0])}
            </span>
            <span className="metric-badge withdrawn">
              Withdrawn {currencyFormatter(fundtotal[1])}
            </span>
            <span className="metric-badge net-funds">
              Balance {currencyFormatter(NetDeposit)}
            </span>

          </div>
        </article>

        <article className="card good">
          <small>Profit & Loss</small>
          <div className="metric-badges">
            <span className={`metric-badge net-profit-bad`} >
              Tax {currencyFormatter(tax)}
            </span>
            <span className={`metric-badge net-profit-bad`} >
              DP {currencyFormatter(dpchargetotal)}
            </span>
            <span className="metric-badge net-profit-good">
              Dividend {currencyFormatter(dividendtotal)}
            </span>
            <span className={`metric-badge ${grossprofit >= 0 ? 'net-profit-good' : 'net-profit-bad'}`}>
              Gross Profit {currencyFormatter(grossprofit)}
            </span>
            <span className={`metric-badge ${totalprofit >= 0 ? 'net-profit-good' : 'net-profit-bad'}`}>
              Net Profit {currencyFormatter(totalprofit)}
            </span>
          </div>
        </article>

        <article className='card good'>
          <small>Numbers</small>
          <div className="metric-badges">
            <span className={`metric-badge ${DepositAndProfit >= 0 ? 'balance-good' : 'balance-bad'}`}>
              Own {currencyFormatter(DepositAndProfit)}
            </span>
            <span className={`metric-badge ${totalopeninvestdamount >= 0 ? 'balance-good' : 'balance-bad'}`}>
              Invested {currencyFormatter(totalopeninvestdamount)}
            </span>
            <span className={`metric-badge ${prjectedBalnceAmount >= 0 ? 'balance-good' : 'balance-bad'}`}>
              Trade Balance {currencyFormatter(prjectedBalnceAmount)}
            </span>
          </div>
        </article>

        <article className='card good'>
          <small>Today</small>
          <TodayBooked
            pnlByDate={pnlByDate}
            currency={currencyFormatter}
          />
        </article>
      </section>

      <ActiveTrade currency={currency} openStocks={openStocks} >
      </ActiveTrade>


    </>
  );
}
