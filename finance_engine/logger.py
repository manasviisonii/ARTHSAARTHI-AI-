# finance_engine/logger.py

import uuid
import json
from datetime import datetime, timezone
import os

LOG_DIR = os.getenv("COMPUTATION_LOG_DIR", "computation_logs")
os.makedirs(LOG_DIR, exist_ok=True)


# ----------------------------
# CREATE NEW ID
# ----------------------------
def new_computation_id() -> str:
    return uuid.uuid4().hex


# ----------------------------
# SAVE COMPUTATION
# ----------------------------
def log_computation(computation_id: str, user_id: str, inputs: dict, outputs: dict):
    payload = {
        "computation_id": computation_id,
        "user_id": user_id,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "inputs": inputs,
        "outputs": outputs
    }

    path = os.path.join(LOG_DIR, f"{computation_id}.json")

    with open(path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, default=str)

    return path


# ----------------------------
# READ LOG (STRICT)
# ----------------------------
def read_log(computation_id: str):
    path = os.path.join(LOG_DIR, f"{computation_id}.json")

    if not os.path.exists(path):
        raise FileNotFoundError("Log not found")

    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


# ----------------------------
# SAFE GET (VERY IMPORTANT)
# ----------------------------
def get_computation(computation_id: str):
    """
    Safe version for advisor use
    """
    try:
        data = read_log(computation_id)
        return data.get("outputs", None)
    except:
        return None