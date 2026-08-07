# finance_engine/market_data.py

import yfinance as yf
import numpy as np


def get_stock_data(symbol: str, period="5y"):
    try:
        data = yf.download(symbol, period=period, interval="1d", progress=False)

        if data.empty:
            return None

        data["returns"] = data["Close"].pct_change()

        expected_return = data["returns"].mean() * 252
        volatility = data["returns"].std() * np.sqrt(252)

        return {
            "symbol": symbol,
            "expected_return": float(expected_return),
            "volatility": float(volatility)
        }

    except Exception as e:
        print("Error fetching:", symbol, e)
        return None