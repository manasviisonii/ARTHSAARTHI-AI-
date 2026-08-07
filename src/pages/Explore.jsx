import { useState } from "react"
import { TrendingUp, TrendingDown, Search, Sparkles } from "lucide-react"
import { motion } from "framer-motion"

const indices = [
  { name: "NIFTY 50", value: "22,145", change: "+0.8%" },
  { name: "SENSEX", value: "73,420", change: "+0.6%" },
  { name: "NASDAQ", value: "16,250", change: "-0.3%" },
  { name: "S&P 500", value: "5,110", change: "+0.4%" },
]

const sectors = [
  { name: "Banking", perf: "+1.8%" },
  { name: "IT", perf: "+1.2%" },
  { name: "Energy", perf: "+0.9%" },
  { name: "Pharma", perf: "-0.4%" },
  { name: "Automobile", perf: "+1.5%" },
  { name: "FMCG", perf: "+0.2%" },
]

const stocks = [
  { name: "Reliance", price: 2810, change: 0.9 },
  { name: "TCS", price: 3750, change: -0.6 },
  { name: "HDFC Bank", price: 1620, change: 1.8 },
  { name: "Infosys", price: 1480, change: -1.2 },
  { name: "ICICI Bank", price: 990, change: 2.1 },
]

const gainers = [
  { name: "ICICI Bank", change: "+2.1%" },
  { name: "HDFC Bank", change: "+1.8%" },
]

const losers = [
  { name: "Infosys", change: "-1.2%" },
  { name: "TCS", change: "-0.6%" },
]

function Explore() {

  const [search, setSearch] = useState("")

  const filteredStocks = stocks.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  // ⭐ ADD TO WATCHLIST FUNCTION
  function addToWatchlist(stock) {

    const existing = JSON.parse(localStorage.getItem("watchlist")) || []

    const alreadyExists = existing.find((s) => s.name === stock.name)

    if (!alreadyExists) {
      const updated = [...existing, stock]
      localStorage.setItem("watchlist", JSON.stringify(updated))
    }
  }

  return (
    <div className="space-y-14">

      {/* TITLE */}
      <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
        Market Intelligence
      </h1>

      {/* GLOBAL INDICES */}
      <div className="grid md:grid-cols-4 gap-6">
        {indices.map((index, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl"
          >
            <p className="text-gray-400 text-sm">{index.name}</p>
            <h2 className="text-2xl font-semibold mt-2">{index.value}</h2>
            <p className={`mt-2 ${index.change.includes("-") ? "text-red-400" : "text-green-400"}`}>
              {index.change}
            </p>
          </motion.div>
        ))}
      </div>

      {/* SEARCH */}
      <div className="relative max-w-xl">
        <Search className="absolute left-4 top-3 text-gray-400" size={18} />

        <input
          type="text"
          placeholder="Search stocks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-[#0E1A2F] rounded-xl text-white border border-white/10 focus:ring-2 focus:ring-indigo-500 outline-none"
        />
      </div>

      {/* SECTOR PERFORMANCE */}
      <div>
        <h2 className="text-xl font-semibold mb-6 text-gray-300">
          Sector Performance
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {sectors.map((sector, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="bg-white/5 border border-white/10 p-6 rounded-xl"
            >
              <p className="text-gray-400">{sector.name}</p>
              <p className={`mt-2 font-semibold ${sector.perf.includes("-") ? "text-red-400" : "text-green-400"}`}>
                {sector.perf}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* STOCK GRID */}
      <div>
        <h2 className="text-xl font-semibold mb-6 text-gray-300">
          Stock Explorer
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredStocks.map((stock, index) => (

            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl flex justify-between items-center"
            >

              <div>
                <h2 className="text-lg font-semibold">{stock.name}</h2>
                <p className="text-gray-400">₹ {stock.price}</p>
              </div>

              <div className="flex items-center gap-6">

                <div className={`flex items-center gap-2 ${stock.change > 0 ? "text-green-400" : "text-red-400"}`}>
                  {stock.change > 0 ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
                  {stock.change > 0 ? "+" : ""}
                  {stock.change}%
                </div>

                <button
                  onClick={() => addToWatchlist(stock)}
                  className="text-yellow-400 hover:scale-110 transition"
                >
                  ⭐
                </button>

              </div>

            </motion.div>

          ))}

        </div>
      </div>

      {/* GAINERS / LOSERS */}
      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
          <h2 className="text-lg mb-4 text-green-400">Top Gainers</h2>

          {gainers.map((g, i) => (
            <p key={i} className="flex justify-between text-gray-300">
              {g.name}
              <span className="text-green-400">{g.change}</span>
            </p>
          ))}
        </div>

        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
          <h2 className="text-lg mb-4 text-red-400">Top Losers</h2>

          {losers.map((l, i) => (
            <p key={i} className="flex justify-between text-gray-300">
              {l.name}
              <span className="text-red-400">{l.change}</span>
            </p>
          ))}
        </div>

      </div>

      {/* AI STOCK SUGGESTIONS */}
      <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 p-10 rounded-3xl border border-indigo-500/20">

        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={18} className="text-indigo-400" />
          <h2 className="text-xl font-semibold">AI Suggestions</h2>
        </div>

        <p className="text-gray-300 leading-relaxed">
          Based on sector momentum, Banking and Energy stocks show strong upside potential.
          Monitor ICICI Bank and Reliance Industries for near-term growth opportunities.
        </p>

      </div>

    </div>
  )
}

export default Explore