# finance_engine/schemas.py

from pydantic import BaseModel
from typing import Optional


# ----------------------------
# User Profile
# ----------------------------
class UserProfile(BaseModel):
    user_id: str
    name: str
    location: Optional[str]
    annual_income: float
    monthly_expenses: float
    risk_tolerance: str


# ----------------------------
# Request Schema
# ----------------------------
class PlanRequest(BaseModel):
    profile: UserProfile
    invest_amount: float
    invest_horizon_years: int


# ----------------------------
# Response Schema
# ----------------------------
class PlanOutput(BaseModel):
    computation_id: str
    allocation: dict
    expected_return_ann: float
    portfolio_volatility_ann: float
    monte_carlo: dict
    suggested_investments: list
    timestamp: str