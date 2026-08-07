import { useState, useEffect } from "react"

function Goals() {

  const [goals, setGoals] = useState([])
  const [form, setForm] = useState({
    name: "",
    target: "",
    saved: "",
    years: ""
  })

  const user = localStorage.getItem("current_user")

  useEffect(() => {
    const stored = localStorage.getItem(`goals_${user}`)
    if (stored) setGoals(JSON.parse(stored))
  }, [])

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  function addGoal() {

    if (!form.name || !form.target) {
      alert("Fill goal details")
      return
    }

    const newGoal = {
      ...form,
      target: Number(form.target),
      saved: Number(form.saved || 0),
      years: Number(form.years || 1)
    }

    const updated = [...goals, newGoal]

    setGoals(updated)
    localStorage.setItem(`goals_${user}`, JSON.stringify(updated))

    setForm({
      name: "",
      target: "",
      saved: "",
      years: ""
    })
  }

  return (

    <div className="space-y-10 text-white">

      <h1 className="text-4xl font-bold">Your Goals</h1>

      {/* ADD GOAL */}

      <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">

        <h2 className="text-lg font-semibold">Add New Goal</h2>

        <input
          name="name"
          placeholder="Goal (Car / House)"
          value={form.name}
          onChange={handleChange}
          className="w-full p-3 bg-[#0E1A2F] rounded"
        />

        <input
          name="target"
          type="number"
          placeholder="Target Amount"
          value={form.target}
          onChange={handleChange}
          className="w-full p-3 bg-[#0E1A2F] rounded"
        />

        <input
          name="saved"
          type="number"
          placeholder="Current Savings"
          value={form.saved}
          onChange={handleChange}
          className="w-full p-3 bg-[#0E1A2F] rounded"
        />

        <input
          name="years"
          type="number"
          placeholder="Years"
          value={form.years}
          onChange={handleChange}
          className="w-full p-3 bg-[#0E1A2F] rounded"
        />

        <button
          onClick={addGoal}
          className="bg-indigo-600 px-6 py-3 rounded"
        >
          Add Goal
        </button>

      </div>

      {/* GOALS LIST */}

      <div className="grid md:grid-cols-2 gap-6">

        {goals.map((g, i) => {

          const progress = Math.min((g.saved / g.target) * 100, 100)
          const remaining = g.target - g.saved

          return (

            <div key={i} className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">

              <h2 className="text-xl font-semibold">{g.name}</h2>

              <p className="text-gray-400">
                Target: ₹ {g.target.toLocaleString()}
              </p>

              <p className="text-gray-400">
                Saved: ₹ {g.saved.toLocaleString()}
              </p>

              <p className="text-gray-400">
                Remaining: ₹ {remaining.toLocaleString()}
              </p>

              {/* Progress */}

              <div className="w-full bg-white/10 h-3 rounded-full">

                <div
                  className="h-3 bg-indigo-500 rounded-full"
                  style={{ width: `${progress}%` }}
                />

              </div>

              <p className="text-sm text-gray-400">
                {Math.round(progress)}% completed
              </p>

            </div>

          )

        })}

      </div>

    </div>
  )
}

export default Goals