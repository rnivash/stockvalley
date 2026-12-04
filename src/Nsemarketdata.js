const NSE_QUOTE_API = 'https://www.nseindia.com/api/NextApi/apiClient/GetQuoteApi';

export const getLastPrice = async (symbol) => {
  const normalizedSymbol = String(symbol || '').trim().toUpperCase();

  if (!normalizedSymbol) {
    throw new Error('Symbol is required');
  }

  const query = new URLSearchParams({
    functionName: 'getSymbolData',
    marketType: 'N',
    series: 'EQ',
    symbol: normalizedSymbol,
  });

  const response = await fetch(`${NSE_QUOTE_API}?${query.toString()}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`NSE market data request failed with status ${response.status}`);
  }

  const data = await response.json();
  const lastPrice = data?.equityResponse?.[0]?.orderBook?.lastPrice;

  if (lastPrice === undefined || lastPrice === null) {
    throw new Error(`Last price not found for symbol ${normalizedSymbol}`);
  }

  return lastPrice;
};

export const Nsemarketdata = {
  getLastPrice,
};

export default Nsemarketdata;
