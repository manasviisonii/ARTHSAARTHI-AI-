import { useState } from "react"
import { runSimulation } from "../api"

function Simulation() {

  const [sip,setSip] = useState(5000)
  const [years,setYears] = useState(10)

  const [result,setResult] = useState(null)
  const [loading,setLoading] = useState(false)

  async function handleSimulate(){

    setLoading(true)

    const payload = {

      profile:{
        user_id:"user_001",
        name:"User",
        location:"India",
        annual_income:60000,
        monthly_expenses:15000,
        risk_tolerance:"medium",
        goals:[]
      },

      invest_amount:sip,
      invest_horizon_years:years

    }

    try{

      const data = await runSimulation(payload)

      setResult(data)

    }catch(e){

      console.error(e)

    }

    setLoading(false)

  }

  return (

    <div className="space-y-8">

      <h1 className="text-3xl font-bold">
        Investment Simulator
      </h1>

      <div className="space-y-6">

        {/* SIP Slider */}

        <div>
          <label>SIP Amount: ₹ {sip}</label>

          <input
            type="range"
            min="1000"
            max="20000"
            value={sip}
            onChange={(e)=>setSip(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Years Slider */}

        <div>
          <label>Years: {years}</label>

          <input
            type="range"
            min="1"
            max="30"
            value={years}
            onChange={(e)=>setYears(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Button */}

        <button
          onClick={handleSimulate}
          className="bg-indigo-600 px-6 py-3 rounded-xl hover:bg-indigo-500"
        >
          Run Simulation
        </button>

        {loading && (
          <p className="text-gray-400">
            Running Monte Carlo simulation...
          </p>
        )}

        {/* RESULT */}

        {result && result.monte_carlo && (

          <div className="bg-indigo-600/20 p-6 rounded-2xl border border-indigo-500/20 space-y-3">

            <h2 className="text-xl mb-2">
              Monte Carlo Simulation Result
            </h2>

            <p className="text-sm text-gray-400">
              Computation ID: {result.computation_id}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-4">

              <Stat label="Mean" value={result.monte_carlo.mean} />
              <Stat label="Median" value={result.monte_carlo.median} />
              <Stat label="P5 (Worst Case)" value={result.monte_carlo.p5} />
              <Stat label="P95 (Best Case)" value={result.monte_carlo.p95} />

            </div>

          </div>

        )}

      </div>

    </div>

  )

}

/* Small stat component */

function Stat({label,value}){

  return (
    <div className="bg-white/5 p-4 rounded-xl">
      <p className="text-sm text-gray-400">{label}</p>
      <p className="text-xl font-semibold mt-1">
        ₹ {Math.round(value || 0).toLocaleString()}
      </p>
    </div>
  )
}

export default Simulation