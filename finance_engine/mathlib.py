# finance_engine/mathlib.py
from typing import List, Tuple
import numpy as np
import pandas as pd
from scipy.optimize import newton, brentq

# all currency amounts will be floats (major units). Dates are handled outside.

def fv_lump_sum(pv: float, rate: float, n_periods: int) -> float:
    """Future Value of lump sum. rate as decimal per period."""
    return pv * (1 + rate) ** n_periods

def pv_lump_sum(fv: float, rate: float, n_periods: int) -> float:
    return fv / (1 + rate) ** n_periods

def emi(principal: float, annual_rate: float, n_months: int) -> float:
    """EMI monthly. annual_rate as decimal (e.g., 0.10)."""
    if n_months == 0:
        return 0.0
    r = annual_rate / 12.0
    if r == 0:
        return principal / n_months
    numerator = principal * r * (1 + r) ** n_months
    denom = (1 + r) ** n_months - 1
    return numerator / denom

def sip_monthly(fixed_amount: float, annual_rate: float, months: int) -> float:
    """SIP future value (recurring monthly contribution at period end)."""
    if months == 0:
        return 0.0
    r = annual_rate / 12.0
    fv = fixed_amount * (((1 + r) ** months - 1) / r) * (1 + r)
    return fv

def xirr(cashflows: List[Tuple[pd.Timestamp, float]], guess=0.1) -> float:
    """
    cashflows: list of (pd.Timestamp, amount) with at least one negative and one positive.
    Returns annualized XIRR as decimal (e.g., 0.12).
    """
    dates = np.array([ (d - cashflows[0][0]).days / 365.0 for d, _ in cashflows ])
    amounts = np.array([a for _, a in cashflows])
    def npv(r):
        return np.sum(amounts / ((1 + r) ** dates))
    # bracket and solve using brentq between -0.9999 and 10
    try:
        # find sign change bracket heuristically
        low, high = -0.9999, 10.0
        return brentq(npv, low, high)
    except Exception as e:
        # fallback to newton if brentq fails
        try:
            return newton(lambda r: npv(r), guess, maxiter=200)
        except Exception as e2:
            raise RuntimeError("XIRR did not converge") from e2

def irr(cashflows: List[float], guess=0.1) -> float:
    """Periodic IRR using numpy's irr on list of amounts. Returns periodic rate."""
    return np.irr(cashflows)

def portfolio_return_variance(weights: List[float], returns: np.ndarray, cov: np.ndarray) -> Tuple[float, float]:
    """
    weights: list of weights summing to 1
    returns: expected returns vector (mu)
    cov: covariance matrix
    """
    w = np.array(weights)
    exp_return = float(np.dot(w, returns))
    variance = float(w.T.dot(cov).dot(w))
    return exp_return, variance

def monte_carlo_gbm_simulate(start_price: float, mu: float, sigma: float, days: int, n_sims: int, seed: int=None):
    """Simple GBM simulate daily returns; returns array shape (n_sims, days+1)."""
    rng = np.random.RandomState(seed)
    dt = 1/252
    out = np.zeros((n_sims, days + 1))
    out[:,0] = start_price
    for t in range(1, days+1):
        z = rng.normal(0,1,size=n_sims)
        out[:,t] = out[:,t-1] * np.exp((mu - 0.5*sigma**2)*dt + sigma*np.sqrt(dt)*z)
    return out
