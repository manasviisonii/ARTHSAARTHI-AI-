import os
import numpy as np
import pandas as pd
import json

np.random.seed(42)

# --------------------------------------------------
# Create output directory inside project
# --------------------------------------------------

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTDIR = os.path.join(BASE_DIR, "arthsaarthi_synthetic")
os.makedirs(OUTDIR, exist_ok=True)

# --------------------------------------------------
# Simulate assets
# --------------------------------------------------

def simulate_asset(name, mu, sigma, years=15):
    months = years * 12
    returns = np.random.normal(mu/12, sigma/np.sqrt(12), months)
    prices = [100]

    for r in returns:
        prices.append(prices[-1] * (1 + r))

    df = pd.DataFrame({
        "month": range(len(prices)),
        "price": prices
    })

    df.to_csv(os.path.join(OUTDIR, f"{name}.csv"), index=False)

    cagr = (prices[-1] / prices[0])**(1/years) - 1
    vol = np.std(returns) * np.sqrt(12)

    return {
        "id": name,
        "type": "asset",
        "cagr": round(cagr, 4),
        "vol": round(vol, 4),
        "file": f"{name}.csv"
    }


assets = [
    simulate_asset("nifty", 0.12, 0.18),
    simulate_asset("debt", 0.06, 0.05),
    simulate_asset("gold", 0.08, 0.12),
]

# --------------------------------------------------
# Simulate mutual funds
# --------------------------------------------------

funds = []

for i in range(5):
    weights = np.random.dirichlet([2,2,1])
    mu = weights[0]*0.12 + weights[1]*0.06 + weights[2]*0.08
    sigma = weights[0]*0.18 + weights[1]*0.05 + weights[2]*0.12

    fund = simulate_asset(f"fund_{i+1}", mu, sigma)
    fund["type"] = "fund"
    funds.append(fund)

# --------------------------------------------------
# Save summary
# --------------------------------------------------

summary = assets + funds
pd.DataFrame(summary).to_csv(os.path.join(OUTDIR, "instruments_summary.csv"), index=False)

# --------------------------------------------------
# Save metadata
# --------------------------------------------------

meta = {
    "funds": {}
}

for i, fund in enumerate(funds):
    meta["funds"][fund["id"]] = {
        "weights": list(np.random.dirichlet([2,2,1]))
    }

with open(os.path.join(OUTDIR, "instruments_meta.json"), "w") as f:
    json.dump(meta, f, indent=4)

print("✅ Synthetic dataset generated successfully.")
