const API_BASE = "http://127.0.0.1:8000/api"


// -----------------------------
// Generate investment plan
// -----------------------------
export async function createPlan(payload) {

  try {

    const response = await fetch(`${API_BASE}/plan`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    })

    if (!response.ok) {
      throw new Error("Failed to generate plan")
    }

    const data = await response.json()

    // ✅ SAVE PLAN (VERY IMPORTANT)
    localStorage.setItem("plan", JSON.stringify(data))
    localStorage.setItem("last_computation_id", data.computation_id)

    return data

  } catch (error) {
    console.error("API ERROR:", error)
    throw error
  }
}


// -----------------------------
// Run Monte Carlo simulation
// -----------------------------
export async function runSimulation(payload) {

  try {

    const response = await fetch(`${API_BASE}/simulate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    })

    if (!response.ok) {
      throw new Error("Simulation failed")
    }

    return await response.json()

  } catch (error) {
    console.error("Simulation Error:", error)
    throw error
  }
}


// -----------------------------
// Get saved computation
// -----------------------------
export async function getComputation(computationId) {

  try {

    const response = await fetch(`${API_BASE}/computation/${computationId}`)

    if (!response.ok) {
      throw new Error("Computation not found")
    }

    return await response.json()

  } catch (error) {
    console.error("Fetch computation error:", error)
    throw error
  }
}


// -----------------------------
// AI Advisor Chat
// -----------------------------
export async function askAdvisor(computationId, message, history = []) {

  try {

    const response = await fetch(
      `${API_BASE}/advisor/${computationId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message,
          history
        })
      }
    )

    if (!response.ok) {
      throw new Error("Advisor response failed")
    }

    return await response.json()

  } catch (error) {
    console.error("Advisor Error:", error)
    throw error
  }
}