import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { ArrowRight } from "lucide-react"

function Landing() {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#050B18] via-[#0B1220] to-[#071024] text-white overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo-600 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-purple-600 opacity-20 blur-3xl rounded-full"></div>

      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-32 pb-40">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-7xl font-bold leading-tight mb-6"
        >
          ARTHSAARTHI AI 
          <span className="block bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-400 bg-clip-text text-transparent">
            Planning Powered by AI
          </span>
        </motion.h1>

        <motion.p
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.4 }}
  className="text-gray-400 text-lg max-w-2xl mb-12"
>
  Financial Digital Twin, Goal Stress Testing, and Explainable AI —
  redefining modern wealth advisory.
</motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex gap-6"
        >
          <button
            onClick={() => navigate("/login")}
            className="px-10 py-4 bg-indigo-600 rounded-xl text-lg font-medium hover:bg-indigo-500 transition shadow-xl flex items-center gap-2"
          >
            Get Started <ArrowRight size={18} />
          </button>

          <button className="px-10 py-4 bg-white/5 border border-white/10 rounded-xl text-lg hover:bg-white/10 transition">
            View Demo
          </button>
        </motion.div>

      </section>

      {/* FEATURES */}
      <section className="relative px-12 pb-32">

        <h2 className="text-4xl font-bold text-center mb-20">
          Why ARTHSAARTHI AI?
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <FeatureCard
            title="Financial Digital Twin"
            desc="Simulate future scenarios before taking investment decisions."
          />

          <FeatureCard
            title="Goal Stress Testing"
            desc="Test your financial plans under uncertainty and life events."
          />

          <FeatureCard
            title="Explainable AI Advisor"
            desc="Clear logic + transparent math behind every recommendation."
          />

        </div>

      </section>

      {/* FINAL CTA */}
      <section className="text-center pb-32">
        <h2 className="text-4xl font-bold mb-8">
          Build Your Financial Intelligence Today
        </h2>

        <button
          onClick={() => navigate("/login")}
          className="px-12 py-4 bg-indigo-600 rounded-xl text-lg hover:bg-indigo-500 transition shadow-lg"
        >
          Launch Dashboard
        </button>
      </section>

    </div>
  )
}

function FeatureCard({ title, desc }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/10 shadow-xl transition-all duration-300"
    >
      <h3 className="text-xl font-semibold mb-4 text-indigo-400">
        {title}
      </h3>
      <p className="text-gray-400 leading-relaxed">
        {desc}
      </p>
    </motion.div>
  )
}

export default Landing