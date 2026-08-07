import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import {
  LineChart,
  Line,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar
} from "recharts"

const COLORS = ["#6366F1", "#8B5CF6", "#22D3EE", "#10B981"]

function formatCurrency(num) {
  if (!num) return "₹ 0"
  return "₹ " + Math.round(num).toLocaleString("en-IN")
}

function Dashboard() {

  const [plan, setPlan] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {

    const user = localStorage.getItem("current_user")

    if (!user) {
      navigate("/login")
      return
    }

    const savedPlan = localStorage.getItem(`plan_${user}`)

    if (!savedPlan) {
      navigate("/profile")
    } else {
      setPlan(JSON.parse(savedPlan))
    }

  }, [])

  if (!plan) {
    return <div className="text-gray-400 p-10">Loading your dashboard...</div>
  }

  const netWorth = plan.future_value_projection || 0
  const invested = netWorth * 0.7
  const returns = netWorth - invested

  const volatility = plan.portfolio_volatility_ann || 0

  let riskLevel = "Low"
  if (volatility > 0.12) riskLevel = "High"
  else if (volatility > 0.06) riskLevel = "Medium"

  const growthData = [
    { month: "Jan", value: netWorth * 0.7 },
    { month: "Feb", value: netWorth * 0.8 },
    { month: "Mar", value: netWorth * 0.9 },
    { month: "Apr", value: netWorth * 0.95 },
    { month: "May", value: netWorth }
  ]

  const allocationData = Object.entries(plan.allocation || {}).map(
    ([key, value]) => ({
      name: key,
      value: (value || 0) * 100
    })
  )

  const mc = plan.monte_carlo || {}

  const mcData = [
    { name: "Worst (P5)", value: mc.p5 || 0 },
    { name: "Median", value: mc.median || 0 },
    { name: "Best (P95)", value: mc.p95 || 0 }
  ]

  // 🔥 GOAL DATA
  const goal = plan.goal_analysis || null

  return (

    <div className="space-y-16">

      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-white"
      >
        Financial Dashboard
      </motion.h1>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-8">
        <StatCard title="Future Value" value={formatCurrency(netWorth)} />
        <StatCard title="Invested" value={formatCurrency(invested)} />
        <StatCard title="Returns" value={formatCurrency(returns)} />
        <StatCard title="Risk Level" value={riskLevel} />
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-10">

        <ChartCard title="Wealth Growth">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={growthData}>
              <CartesianGrid stroke="#222" strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#6366F1" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Asset Allocation">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={allocationData} innerRadius={70} outerRadius={110} dataKey="value">
                {allocationData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>

      {/* Monte Carlo */}
      <ChartCard title="Monte Carlo Simulation">
        <p className="text-gray-400 text-sm mb-4">
          Shows possible future outcomes based on simulated market scenarios.
        </p>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={mcData}>
            <CartesianGrid stroke="#222" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Bar dataKey="value" fill="#6366F1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* 🔥 GOAL SECTION */}
      {goal && (
        <div className="bg-white/5 p-8 rounded-3xl border border-white/10 space-y-6">

          <h2 className="text-xl font-semibold text-white">
            🎯 Goal Planning
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            <StatCard title="Goal" value={goal.goal_name} />
            <StatCard title="Target" value={formatCurrency(goal.target)} />
            <StatCard title="Current" value={formatCurrency(goal.current)} />
            <StatCard title="Monthly Needed" value={formatCurrency(goal.monthly_required)} />
          </div>

          <div>
            <p className="text-gray-400 text-sm mb-2">Progress</p>

            <div className="w-full bg-white/10 rounded-full h-4">
              <div
                className="h-4 rounded-full bg-indigo-500"
                style={{
                  width: `${Math.min((goal.current / goal.target) * 100, 100)}%`
                }}
              />
            </div>

            <p className="text-sm text-gray-400 mt-2">
              {Math.round((goal.current / goal.target) * 100)}% achieved
            </p>
          </div>

          <div className="text-lg font-semibold">
            {goal.status === "Achievable" && (
              <span className="text-green-400">✅ Achievable</span>
            )}
            {goal.status === "Stretch" && (
              <span className="text-yellow-400">⚠ Stretch Goal</span>
            )}
            {goal.status === "Not Feasible" && (
              <span className="text-red-400">❌ Not Feasible</span>
            )}
          </div>

        </div>
      )}

      {/* Insights */}
      <div className="grid md:grid-cols-3 gap-8">

        <InsightCard
          title="Expected Annual Return"
          value={`${(plan.expected_return_ann * 100).toFixed(2)}%`}
        />

        <InsightCard
          title="Portfolio Volatility"
          value={`${(plan.portfolio_volatility_ann * 100).toFixed(2)}%`}
        />

        <InsightCard
          title="Risk Category"
          value={riskLevel}
        />

      </div>

    </div>
  )
}


// COMPONENTS

function StatCard({ title, value }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      className="bg-white/5 p-8 rounded-3xl border border-white/10"
    >
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className="text-2xl font-semibold mt-2 text-white">{value}</h2>
    </motion.div>
  )
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
      <h2 className="mb-6 text-gray-300">{title}</h2>
      {children}
    </div>
  )
}

function InsightCard({ title, value }) {
  return (
    <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
      <p className="text-gray-400 text-sm">{title}</p>
      <h3 className="text-2xl font-semibold mt-2 text-white">{value}</h3>
    </div>
  )
}

export default Dashboard