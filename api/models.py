# api/models.py

from sqlalchemy import Column, String, Float, JSON, DateTime
from datetime import datetime
from .db import Base


class User(Base):
    __tablename__ = "users"

    user_id = Column(String, primary_key=True, index=True)
    name = Column(String)
    location = Column(String)
    annual_income = Column(Float)
    monthly_expenses = Column(Float)
    risk_tolerance = Column(String)


class Computation(Base):
    __tablename__ = "computations"

    computation_id = Column(String, primary_key=True, index=True)
    user_id = Column(String)

    inputs = Column(JSON)
    outputs = Column(JSON)

    created_at = Column(DateTime, default=datetime.utcnow)