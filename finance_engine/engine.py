# finance_engine/engine.py

import yfinance as yf
import numpy as np
from datetime import datetime

from .mathlib import sip_monthly
from .logger import new_computation_id, log_computation
from .monte_carlo import monte_carlo_projection
from .market_data import get_stock_data


RISK_FREE_RATE = 0.04

REAL_ASSETS = {
    "equity": ["RELIANCE.NS", "TCS.NS", "INFY.NS", "HDFCBANK.NS"],
    "debt": ["ICICIB22.NS"],
    "gold": ["GOLDBEES.NS"]
}


def get_live_stock_price(symbol):
    try:
        stock = yf.Ticker(symbol)
        data = stock.history(period="1d")

        if data.empty:
            return None

        return float(data["Close"].iloc[-1])

    except Exception:
        return None


def calculate_sharpe(expected_return, volatility, risk_free=RISK_FREE_RATE):
    if volatility == 0:
        return 0.0
    return (expected_return - risk_free) / volatility


def load_real_instruments():
    instruments = {}

    for asset_class, symbols in REAL_ASSETS.items():
        instruments[asset_class] = []

        for sym in symbols:
            try:
                data = get_stock_data(sym)

                if not data:
                    continue

                instruments[asset_class].append({
                    "id": sym,
                    "name": sym.replace(".NS", ""),
                    "expected_ann_return": float(data.get("expected_return", 0.1)),
                    "vol": float(data.get("volatility", 0.2)),
                    "type": "Stock"
                })

            except Exception:
                continue

    return instruments


INSTRUMENTS = load_real_instruments()


RISK_ALLOCATION = {
    "low": {"equity": 0.2, "debt": 0.6, "gold": 0.1, "cash": 0.1},
    "medium": {"equity": 0.5, "debt": 0.3, "gold": 0.1, "cash": 0.1},
    "high": {"equity": 0.75, "debt": 0.15, "gold": 0.05, "cash": 0.05},
}


def suggest_instruments_by_allocation(allocation):

    suggestions = []

    for asset_class, weight in allocation.items():

        instruments = INSTRUMENTS.get(asset_class, [])

        if not instruments:
            continue

        for inst in instruments:

            inst_copy = inst.copy()

            sharpe = calculate_sharpe(
                inst_copy["expected_ann_return"],
                inst_copy["vol"]
            )

            price = get_live_stock_price(inst_copy["id"])

            inst_copy["price"] = price
            inst_copy["sharpe_ratio"] = sharpe
            inst_copy["asset_class"] = asset_class
            inst_copy["target_pct_of_portfolio"] = weight

            suggestions.append(inst_copy)

    return sorted(suggestions, key=lambda x: x["sharpe_ratio"], reverse=True)


# 🔥 NEW GOAL CALCULATION
def calculate_goal(target, current, years, rate=0.12):

    months = years * 12
    r = rate / 12

    future_current = current * (1 + r) ** months

    if target <= future_current:
        return 0

    monthly = (target - future_current) * r / ((1 + r) ** months - 1)

    return round(monthly, 2)


def build_plan(profile, invest_amount, invest_horizon_years, user_id="unknown"):

    computation_id = new_computation_id()

    risk = profile.get("risk_tolerance", "medium")
    allocation = RISK_ALLOCATION.get(risk, RISK_ALLOCATION["medium"])

    weighted_return = 0.0
    weighted_vol = 0.0

    for asset_class, weight in allocation.items():

        instruments = INSTRUMENTS.get(asset_class, [])

        if not instruments:
            continue

        best_inst = max(
            instruments,
            key=lambda x: calculate_sharpe(
                x["expected_ann_return"],
                x["vol"]
            )
        )

        weighted_return += weight * best_inst["expected_ann_return"]
        weighted_vol += (weight ** 2) * best_inst["vol"]

    if weighted_return == 0:
        weighted_return = 0.08

    if weighted_vol == 0:
        weighted_vol = 0.15

    monthly_investment = max(invest_amount, 1)

    monte_carlo_results = monte_carlo_projection(
        monthly_investment,
        weighted_return,
        weighted_vol,
        invest_horizon_years,
        simulations=2000
    )

    future_value = sip_monthly(
        monthly_investment,
        weighted_return,
        invest_horizon_years * 12
    )

    suggestions = suggest_instruments_by_allocation(allocation)

    # 🔥 GOAL LOGIC
    goal_result = None

    goal = profile.get("goal")

    if goal:
        target = goal.get("target_amount", 0)
        current = goal.get("current_savings", 0)
        years = goal.get("years", 1)

        monthly_needed = calculate_goal(target, current, years)

        income = profile.get("annual_income", 0) / 12

        if monthly_needed < income * 0.3:
            status = "Achievable"
        elif monthly_needed < income * 0.6:
            status = "Stretch"
        else:
            status = "Not Feasible"

        goal_result = {
            "goal_name": goal.get("name"),
            "target": target,
            "current": current,
            "years": years,
            "monthly_required": monthly_needed,
            "status": status
        }

    outputs = {
        "computation_id": computation_id,
        "allocation": allocation,
        "expected_return_ann": weighted_return,
        "portfolio_volatility_ann": weighted_vol,
        "monte_carlo": monte_carlo_results,
        "suggested_investments": suggestions,
        "future_value_projection": future_value,
        "goal_analysis": goal_result,   # 🔥 NEW FIELD
        "timestamp": datetime.utcnow().isoformat()
    }

    log_computation(
        computation_id,
        user_id,
        {
            "profile": profile,
            "invest_amount": invest_amount,
            "horizon_years": invest_horizon_years
        },
        outputs
    )

    return outputs