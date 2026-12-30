import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Users, Wallet, Lock, Key, Clock, CheckCircle, AlertTriangle, TrendingUp, ArrowUpRight, ArrowDownRight, Copy } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [assets, setAssets] = useState([])
  const [transactions, setTransactions] = useState([])

  useEffect(() => {
    const generateAssets = () => {
      const assetData = [
        { symbol: 'BTC', name: 'Bitcoin', balance: 0.45, value: 28450, change: 2.4 },
        { symbol: 'ETH', name: 'Ethereum', balance: 4.2, value: 12580, change: -1.2 },
        { symbol: 'USDC', name: 'USD Coin', balance: 5000, value: 5000, change: 0.0 },
        { symbol: 'SOL', name: 'Solana', balance: 25, value: 3750, change: 5.8 }
      ]
      setAssets(assetData)
    }

    const generateTransactions = () => {
      const txData = [
        { id: '0x1a2b...3c4d', type: 'receive', amount: 0.5, symbol: 'BTC', from: '0x5e6f...7g8h', time: '2 hours ago', status: 'confirmed', signatures: 3 },
        { id: '0x9i0j...1k2l', type: 'send', amount: 2.0, symbol: 'ETH', to: '0x3m4n...5o6p', time: '1 day ago', status: 'pending', signatures: 2 },
        { id: '0x7q8r...9s0t', type: 'receive', amount: 1000, symbol: 'USDC', from: '0x1u2v...3w4x', time: '3 days ago', status: 'confirmed', signatures: 3 }
      ]
      setTransactions(txData)
    }

    generateAssets()
    generateTransactions()
  }, [])

  const glassCard = {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px'
  }

  const pieData = [
    { name: 'Bitcoin', value: 28450, color: '#f7931a' },
    { name: 'Ethereum', value: 12580, color: '#627eea' },
    { name: 'USDC', value: 5000, color: '#2775ca' },
    { name: 'Solana', value: 3750, color: '#00ffa3' }
  ]

  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="flex flex-wrap gap-4 items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                SwiftVault
              </h1>
              <p className="text-gray-400 text-sm">Multi-sig Crypto Asset Management for Families</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 min-w-0">{['dashboard', 'vault', 'transactions'].map(tab => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Balance', value: '$49,780', icon: Wallet, color: 'amber' },
                  { label: 'Family Members', value: '4', icon: Users, color: 'blue' },
                  { label: 'Required Signatures', value: '3/4', icon: Key, color: 'purple' },
                  { label: '24h Change', value: '+$1,245', icon: TrendingUp, color: 'green' }
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05 }}
                    style={glassCard}
                    className="p-6"
                  >
                    <stat.icon className={`w-6 h-6 text-${stat.color}-400 mb-3`} />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-amber-400" />
                    Asset Distribution
                  </h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex flex-wrap justify-center gap-4 mt-4">
                    {pieData.map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm text-gray-400">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-amber-400" />
                    Family Members
                  </h2>
                  <div className="space-y-3">
                    {[
                      { name: 'Father', role: 'Admin', status: 'online' },
                      { name: 'Mother', role: 'Admin', status: 'online' },
                      { name: 'Son', role: 'Member', status: 'offline' },
                      { name: 'Daughter', role: 'Member', status: 'online' }
                    ].map((member, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.02 }}
                        className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-wrap gap-2 items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${member.status === 'online' ? 'bg-green-500' : 'bg-gray-500'}`} />
                          <div>
                            <p className="font-semibold">{member.name}</p>
                            <p className="text-gray-400 text-sm">{member.role}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          member.role === 'Admin' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-blue-500/20 text-blue-400'
                        }`}>
                          {member.role}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={glassCard} className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-amber-400" />
                  Pending Approvals
                </h2>
                <div className="space-y-3">
                  {transactions.filter(tx => tx.status === 'pending').map((tx, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30 flex flex-wrap gap-2 items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-yellow-500/20">
                          <Clock className="w-5 h-5 text-yellow-400" />
                        </div>
                        <div>
                          <p className="font-semibold">Send {tx.amount} {tx.symbol}</p>
                          <p className="text-gray-400 text-sm">{tx.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-400">Signatures</p>
                          <p className="font-medium">{tx.signatures}/3</p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 font-semibold"
                        >
                          Approve
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                  {transactions.filter(tx => tx.status === 'pending').length === 0 && (
                    <p className="text-gray-500 text-center py-8">No pending approvals</p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'vault' && (
            <motion.div
              key="vault"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-amber-400" />
                Vault Assets
              </h2>
              <div className="space-y-3">
                {assets.map((asset, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-wrap gap-2 items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center font-bold">
                        {asset.symbol[0]}
                      </div>
                      <div>
                        <p className="font-semibold">{asset.name}</p>
                        <p className="text-gray-400 text-sm">{asset.balance} {asset.symbol}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">${asset.value.toLocaleString()}</p>
                      <p className={`text-sm ${asset.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {asset.change >= 0 ? '+' : ''}{asset.change}%
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'transactions' && (
            <motion.div
              key="transactions"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-400" />
                Transaction History
              </h2>
              <div className="space-y-3">
                {transactions.map((tx, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`p-4 rounded-xl border flex items-center justify-between ${
                      tx.status === 'pending' ? 'bg-yellow-500/10 border-yellow-500/30' :
                      'bg-white/5 border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${
                        tx.type === 'receive' ? 'bg-green-500/20' : 'bg-red-500/20'
                      }`}>
                        {tx.type === 'receive' ? <ArrowDownRight className="w-5 h-5 text-green-400" /> : <ArrowUpRight className="w-5 h-5 text-red-400" />}
                      </div>
                      <div>
                        <p className="font-semibold capitalize">{tx.type} {tx.amount} {tx.symbol}</p>
                        <p className="text-gray-400 text-sm">{tx.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-400">{tx.time}</p>
                        <div className="flex items-center gap-2 justify-end">
                          <span className={`text-xs font-medium ${
                            tx.status === 'confirmed' ? 'text-green-400' : 'text-yellow-400'
                          }`}>
                            {tx.status}
                          </span>
                          {tx.status === 'confirmed' && <CheckCircle className="w-4 h-4 text-green-400" />}
                          {tx.status === 'pending' && <Clock className="w-4 h-4 text-yellow-400" />}
                        </div>
                      </div>
                      {tx.status === 'confirmed' && tx.signatures && (
                        <span className="text-xs text-gray-400">{tx.signatures}/3 sigs</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default App
