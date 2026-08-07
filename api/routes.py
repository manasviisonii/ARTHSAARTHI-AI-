# api/routes.py

from fastapi import APIRouter, HTTPException
from finance_engine.schemas import PlanRequest
from finance_engine import engine
from finance_engine.logger import read_log
from finance_engine.llm_client import call_llm

from pydantic import BaseModel
from typing import List, Dict

from api.db import SessionLocal
from api.models import User, Computation

import json

router = APIRouter()


# --------------------------------
# Generate Financial Plan
# --------------------------------
@router.post("/plan")
def post_plan(req: PlanRequest):

    db = SessionLocal()

    profile = req.profile.dict()

    # ✅ Correct DB fields
    allowed_fields = [
        "user_id",
        "name",
        "location",
        "annual_income",
        "monthly_expenses",
        "risk_tolerance"
    ]

    filtered_profile = {
        k: v for k, v in profile.items() if k in allowed_fields
    }

    # -----------------------------
    # Save / Update User
    # -----------------------------
    user = db.query(User).filter(
        User.user_id == filtered_profile["user_id"]
    ).first()

    if not user:
        user = User(**filtered_profile)
        db.add(user)
    else:
        for key, value in filtered_profile.items():
            setattr(user, key, value)

    # -----------------------------
    # Generate Plan
    # -----------------------------
    out = engine.build_plan(
        profile,
        req.invest_amount,
        req.invest_horizon_years,
        user_id=filtered_profile["user_id"]
    )

    # ✅ Safe JSON (prevents crash)
    inputs_safe = json.loads(json.dumps({
        "profile": profile,
        "invest_amount": req.invest_amount,
        "years": req.invest_horizon_years
    }, default=str))

    outputs_safe = json.loads(json.dumps(out, default=str))

    # -----------------------------
    # Save Computation
    # -----------------------------
    comp = Computation(
        computation_id=out["computation_id"],
        user_id=filtered_profile["user_id"],
        inputs=inputs_safe,
        outputs=outputs_safe
    )

    db.add(comp)
    db.commit()
    db.close()

    return out


# --------------------------------
# Monte Carlo Simulation
# --------------------------------
@router.post("/simulate")
def simulate(req: PlanRequest):

    profile = req.profile.dict()

    out = engine.build_plan(
        profile,
        req.invest_amount,
        req.invest_horizon_years,
        user_id="dev_user"
    )

    return {
        "computation_id": out.get("computation_id"),
        "monte_carlo": out.get("monte_carlo", {})
    }


# --------------------------------
# Fetch Computation Log
# --------------------------------
@router.get("/computation/{computation_id}")
def get_computation(computation_id: str):

    try:
        return read_log(computation_id)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="Computation not found")


# --------------------------------
# Advisor Request Model
# --------------------------------
class AdvisorRequest(BaseModel):
    message: str
    history: List[Dict] = []


# --------------------------------
# AI Advisor Chat
# --------------------------------
@router.post("/advisor/{computation_id}")
def advisor_chat(computation_id: str, req: AdvisorRequest):

    message = req.message.lower().strip()

    greetings = ["hi", "hello", "hey", "good morning", "good evening"]

    if message in greetings:
        return {
            "computation_id": computation_id,
            "explanation":
            "Hello 👋 I am ArthSaarthi AI.\nAsk me about your portfolio or investments."
        }

    try:
        data = read_log(computation_id)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="Computation not found")

    outputs = data.get("outputs", {})

    summary = {
        "allocation": outputs.get("allocation"),
        "expected_return": outputs.get("expected_return_ann"),
        "volatility": outputs.get("portfolio_volatility_ann"),
        "top_investments": outputs.get("suggested_investments", [])[:3]
    }

    history_text = ""
    for h in req.history:
        history_text += f"{h.get('role')}: {h.get('text')}\n"

    prompt = f"""
You are ArthSaarthi AI.

Conversation:
{history_text}

User question:
{req.message}

Portfolio:
{summary}

Explain in 4 bullet points under 120 words.
"""

    explanation = call_llm(prompt)

    return {
        "computation_id": computation_id,
        "explanation": explanation
    }