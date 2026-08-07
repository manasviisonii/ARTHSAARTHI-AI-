import numpy as np

def monte_carlo_projection(monthly_investment, expected_return, volatility, years, simulations=2000):

    if monthly_investment <= 0:
        return {
            "mean": 0,
            "median": 0,
            "p5": 0,
            "p95": 0,
            "min": 0,
            "max": 0
        }

    months = years * 12

    mu = expected_return / 12
    sigma = volatility / np.sqrt(12)

    np.random.seed(42)

    results = []

    for _ in range(simulations):

        value = 0

        for _ in range(months):

            r = np.random.normal(mu, sigma)
            value = (value + monthly_investment) * (1 + r)

        results.append(value)

    results = np.array(results)

    return {
        "mean": float(np.mean(results)),
        "median": float(np.median(results)),
        "p5": float(np.percentile(results, 5)),
        "p95": float(np.percentile(results, 95)),
        "min": float(np.min(results)),
        "max": float(np.max(results))
    }