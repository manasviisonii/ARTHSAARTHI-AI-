import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const COLORS = ["#6366F1","#8B5CF6","#22D3EE","#10B981"]

// ✅ Currency Formatter
function formatCurrency(num){
  if(!num) return "₹ 0"
  return "₹ " + Math.round(num).toLocaleString("en-IN")
}

function Portfolio(){

  const navigate = useNavigate()

  const [profile,setProfile] = useState(null)
  const [plan,setPlan] = useState(null)

  useEffect(()=>{

    const user = localStorage.getItem("current_user")

    if(!user){
      navigate("/login")
      return
    }

    const savedProfile = localStorage.getItem(`profile_${user}`)
    const savedPlan = localStorage.getItem(`plan_${user}`)

    if(!savedProfile || !savedPlan){
      navigate("/profile")
      return
    }

    setProfile(JSON.parse(savedProfile))
    setPlan(JSON.parse(savedPlan))

  },[])

  if(!profile || !plan){
    return <div className="text-gray-400 p-10">Loading portfolio...</div>
  }

  // -------------------------
  // DATA
  // -------------------------

  const allocationData = Object.entries(plan.allocation || {}).map(([k,v])=>({
    name:k,
    value:Math.round((v || 0)*100)
  }))

  const monthlyInvest = Math.max(profile.income/12 - profile.expense,0)

  // -------------------------
  // RISK LEVEL
  // -------------------------

  const volatility = plan.portfolio_volatility_ann || 0

  let riskLevel = "Low"
  if(volatility > 0.12) riskLevel = "High"
  else if(volatility > 0.06) riskLevel = "Medium"

  return(

    <div className="space-y-12 text-white">

      <h1 className="text-4xl font-bold">
        Your Portfolio
      </h1>

      {/* User Info */}

      <div className="grid md:grid-cols-4 gap-6">

        <Card title="User" value={profile.name} />

        <Card title="Risk Profile" value={profile.risk} />

        <Card title="Risk Level" value={riskLevel} />

        <Card title="Monthly Investable" value={formatCurrency(monthlyInvest)} />

      </div>

      {/* Allocation */}

      <div className="bg-white/5 p-8 rounded-3xl border border-white/10">

        <h2 className="text-lg mb-6 text-gray-300">
          Asset Allocation
        </h2>

        <div className="h-72">

          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={allocationData}
                innerRadius={70}
                outerRadius={110}
                dataKey="value"
              >
                {allocationData.map((entry,index)=>(
                  <Cell key={index} fill={COLORS[index%COLORS.length]} />
                ))}
              </Pie>
              <Tooltip/>
            </PieChart>
          </ResponsiveContainer>

        </div>

      </div>

      {/* Investments */}

      <div className="bg-white/5 p-8 rounded-3xl border border-white/10">

        <h2 className="text-lg mb-6 text-gray-300">
          Suggested Investments
        </h2>

        <div className="space-y-4">

          {plan.suggested_investments?.slice(0,5).map((inv,i)=>(

            <div key={i} className="bg-white/5 p-5 rounded-xl border border-white/10">

              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">{inv.name}</h3>
                <span className="text-xs text-gray-400">{inv.type}</span>
              </div>

              <div className="mt-2 text-sm space-y-1">

                <p className="text-indigo-400">
                  📈 Return: {(inv.expected_ann_return*100).toFixed(2)}%
                </p>

                <p className="text-gray-400">
                  ⚖️ Sharpe Ratio: {inv.sharpe_ratio.toFixed(2)}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  )

}


// -------------------------
// SMALL COMPONENT
// -------------------------

function Card({title,value}){
  return(
    <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className="text-xl">{value}</h2>
    </div>
  )
}

export default Portfolio