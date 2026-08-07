import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { createPlan } from "../api"

function Profile() {

  const navigate = useNavigate()

  const [profile, setProfile] = useState({
    name: "",
    location: "",
    income: "",
    expense: "",
    risk: "medium",

    // 🔥 NEW GOAL FIELDS
    goal_name: "",
    goal_target: "",
    goal_current: "",
    goal_years: ""
  })

  function handleChange(e) {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }

  async function handleSubmit() {

    if (!profile.name || !profile.income || !profile.expense) {
      alert("Please fill required fields")
      return
    }

    // 🔥 BUILD GOAL OBJECT (ONLY IF FILLED)
    let goalData = null

    if (profile.goal_name && profile.goal_target && profile.goal_years) {
      goalData = {
        name: profile.goal_name,
        target_amount: Number(profile.goal_target),
        current_savings: Number(profile.goal_current || 0),
        years: Number(profile.goal_years)
      }
    }

    const payload = {
      profile: {
        user_id: "user_001",
        name: profile.name,
        location: profile.location,
        annual_income: Number(profile.income),
        monthly_expenses: Number(profile.expense),
        risk_tolerance: profile.risk,

        // 🔥 PASS GOAL
        goal: goalData
      },
      invest_amount: Math.max(Number(profile.income) / 12, 1),
      invest_horizon_years: 10
    }

    try {

      const result = await createPlan(payload)

      const user = localStorage.getItem("current_user")

      localStorage.setItem(`profile_${user}`, JSON.stringify(profile))
      localStorage.setItem(`plan_${user}`, JSON.stringify(result))

      // 🔥 IMPORTANT FOR ADVISOR
      localStorage.setItem("last_computation_id", result.computation_id)

      alert("Plan Generated Successfully")

      navigate("/dashboard")

    } catch (err) {
      console.error(err)
      alert("Plan generation failed")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B1220]">

      <div className="w-full max-w-xl bg-white/5 p-8 rounded-2xl border border-white/10">

        <h1 className="text-2xl font-bold text-white mb-6">
          Enter Your Financial Details
        </h1>

        <div className="space-y-4">

          <input
            name="name"
            placeholder="Name"
            value={profile.name}
            onChange={handleChange}
            className="w-full p-3 rounded bg-[#0E1A2F] text-white"
          />

          <input
            name="location"
            placeholder="Location"
            value={profile.location}
            onChange={handleChange}
            className="w-full p-3 rounded bg-[#0E1A2F] text-white"
          />

          <input
            name="income"
            type="number"
            placeholder="Annual Income"
            value={profile.income}
            onChange={handleChange}
            className="w-full p-3 rounded bg-[#0E1A2F] text-white"
          />

          <input
            name="expense"
            type="number"
            placeholder="Monthly Expense"
            value={profile.expense}
            onChange={handleChange}
            className="w-full p-3 rounded bg-[#0E1A2F] text-white"
          />

          <select
            name="risk"
            value={profile.risk}
            onChange={handleChange}
            className="w-full p-3 rounded bg-[#0E1A2F] text-white"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          {/* 🔥 GOAL SECTION */}
          <h2 className="text-white mt-4">Goal Planning (Optional)</h2>

          <input
            name="goal_name"
            placeholder="Goal (Car / House)"
            value={profile.goal_name}
            onChange={handleChange}
            className="w-full p-3 rounded bg-[#0E1A2F] text-white"
          />

          <input
            name="goal_target"
            type="number"
            placeholder="Target Amount (₹)"
            value={profile.goal_target}
            onChange={handleChange}
            className="w-full p-3 rounded bg-[#0E1A2F] text-white"
          />

          <input
            name="goal_current"
            type="number"
            placeholder="Current Savings (₹)"
            value={profile.goal_current}
            onChange={handleChange}
            className="w-full p-3 rounded bg-[#0E1A2F] text-white"
          />

          <input
            name="goal_years"
            type="number"
            placeholder="Years to Achieve"
            value={profile.goal_years}
            onChange={handleChange}
            className="w-full p-3 rounded bg-[#0E1A2F] text-white"
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-indigo-600 py-3 rounded text-white font-semibold hover:bg-indigo-500"
          >
            Generate Plan
          </button>

        </div>

      </div>

    </div>
  )
}

export default Profile