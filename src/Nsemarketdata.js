const url = import.meta.env.VITE_STOCK_VALLEY_API_URL;
const stockapienabled = import.meta.env.VITE_STOCK_API_ON;

const QUOTE_API = `${url}/quote`;

export const getLastPrice = async (symbol) => {
  const normalizedSymbol = String(symbol || '').trim().toUpperCase();

  if (!normalizedSymbol) {
    throw new Error('Symbol is required');
  }

  if (stockapienabled == 'false') {
    return 95;
  }

  const response = await fetch(`${QUOTE_API}/${encodeURIComponent(normalizedSymbol)}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Quote request failed with status ${response.status}`);
  }

  const data = await response.json();
  const lastPrice = data?.lastPrice;

  if (lastPrice === undefined || lastPrice === null) {
    throw new Error(`Last price not found for symbol ${normalizedSymbol}`);
  }

  return lastPrice;
};

export const Nsemarketdata = {
  getLastPrice,
};

export default Nsemarketdata;
