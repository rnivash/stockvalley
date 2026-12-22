import { useNavigate } from 'react-router-dom';
import { getDateKey } from '../utils';

export function TodayBooked({ pnlByDate, currency: currencyFormatter }) {
  const today = getDateKey(new Date());
  const todaysold = pnlByDate[today];
  const history = useNavigate();

  return (
    <>
      <div className="metric-badges">
        {todaysold !== undefined ? (
          <span className={`metric-badge ${todaysold >= 0 ? 'balance-good' : 'balance-bad'}`}>
            {currencyFormatter(todaysold)}
          </span>
        ) : null}
      </div>
      <button className="btn-nav" onClick={() => history("/simple-stocks")}>
        Stocks
      </button>
      <button className="btn-nav" onClick={() => history("/monthly-pnl")}>
        Profit
      </button>
      <button className="btn-nav" onClick={() => history("/daily-pnl")}>
        Daily
      </button>
      <button className="btn-nav" onClick={() => history("/symbol-map/all")}>
        Map
      </button>
      <button className="btn-nav" onClick={() => history("/intraday")}>
        Intraday
      </button>
    </>
  );
}
