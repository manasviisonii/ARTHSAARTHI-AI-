import { useEffect, useState } from "react"
import { TrendingUp, TrendingDown, Trash2, Plus } from "lucide-react"
import { motion } from "framer-motion"

const suggestedStocks = [
  { name: "Reliance", price: 2810, change: 0.9 },
  { name: "TCS", price: 3750, change: -0.6 },
  { name: "HDFC Bank", price: 1620, change: 1.8 },
  { name: "Infosys", price: 1480, change: -1.2 },
]

function Watchlist() {

  const [stocks, setStocks] = useState([])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("watchlist")) || []
    setStocks(saved)
  }, [])

  function removeStock(name) {
    const updated = stocks.filter((s) => s.name !== name)
    setStocks(updated)
    localStorage.setItem("watchlist", JSON.stringify(updated))
  }

  function addStock(stock) {
    const existing = JSON.parse(localStorage.getItem("watchlist")) || []

    const exists = existing.find((s) => s.name === stock.name)

    if (!exists) {
      const updated = [...existing, stock]
      setStocks(updated)
      localStorage.setItem("watchlist", JSON.stringify(updated))
    }
  }

  let topGainer = "--"
  let topLoser = "--"

  stocks.forEach((s) => {
    if (s.change > 0 && topGainer === "--") {
      topGainer = s.name
    }

    if (s.change < 0 && topLoser === "--") {
      topLoser = s.name
    }
  })

  return (
    <div className="space-y-14">

      {/* TITLE */}
      <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
        Smart Watchlist
      </h1>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
          <p className="text-gray-400 text-sm">Total Stocks</p>
          <h2 className="text-2xl font-semibold mt-2">{stocks.length}</h2>
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
          <p className="text-gray-400 text-sm">Top Gainer</p>
          <h2 className="text-green-400 text-xl mt-2">{topGainer}</h2>
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
          <p className="text-gray-400 text-sm">Top Loser</p>
          <h2 className="text-red-400 text-xl mt-2">{topLoser}</h2>
        </div>

      </div>

      {/* WATCHLIST */}
      {stocks.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {stocks.map((stock, index) => (

            <motion.div
              key={index}
              whileHover={{ scale: 1.04 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 flex justify-between items-center"
            >

              <div>
                <h2 className="text-lg font-semibold">{stock.name}</h2>
                <p className="text-gray-400">₹ {stock.price}</p>
              </div>

              <div className="flex items-center gap-6">

                <div
                  className={`flex items-center gap-2 ${
                    stock.change > 0 ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {stock.change > 0
                    ? <TrendingUp size={18} />
                    : <TrendingDown size={18} />
                  }

                  {stock.change > 0 ? "+" : ""}
                  {stock.change}%
                </div>

                <button
                  onClick={() => removeStock(stock.name)}
                  className="text-red-400 hover:scale-110 transition"
                >
                  <Trash2 size={18} />
                </button>

              </div>

            </motion.div>

          ))}

        </div>
      )}

      {/* SUGGESTED STOCKS */}
      <div>

        <h2 className="text-xl font-semibold mb-6 text-gray-300">
          Suggested Stocks
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {suggestedStocks.map((stock, i) => (

            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl flex justify-between items-center"
            >

              <div>
                <p className="font-semibold">{stock.name}</p>
                <p className="text-gray-400 text-sm">₹ {stock.price}</p>
              </div>

              <button
                onClick={() => addStock(stock)}
                className="text-indigo-400 hover:scale-110"
              >
                <Plus size={18} />
              </button>

            </motion.div>

          ))}

        </div>

      </div>

    </div>
  )
}

export default Watchlist