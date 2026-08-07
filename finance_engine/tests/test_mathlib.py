# finance_engine/tests/test_mathlib.py
import pytest
from finance_engine import mathlib
import pandas as pd
import numpy as np

def test_emi_known():
    # example: principal=100000, annual_rate=12% => monthly r=0.01, n=12 => compute EMI
    emi_val = mathlib.emi(100000, 0.12, 12)
    assert pytest.approx(8884.59, rel=1e-3) == emi_val

def test_sip_fv_known():
    # SIP 1000 monthly for 12 months at 12% annual
    fv = mathlib.sip_monthly(1000, 0.12, 12)
    assert fv > 12000  # sanity check
    assert isinstance(fv, float)

def test_xirr_simple():
    # invest -100 at day0, get +110 after 1 year -> IRR ~ 10%
    d0 = pd.Timestamp("2020-01-01")
    d1 = pd.Timestamp("2021-01-01")
    rate = mathlib.xirr([(d0, -100.0),(d1, 110.0)])
    assert pytest.approx(0.10, rel=1e-2) == pytest.approx(rate, rel=1e-1)

def test_monte_carlo_zero_vol():
    sims = mathlib.monte_carlo_gbm_simulate(100.0, 0.05, 0.0, days=252, n_sims=5, seed=42)
    # zero vol means deterministic growth
    assert np.allclose(sims[:, -1] / sims[:,0], sims[0, -1] / sims[0,0])
