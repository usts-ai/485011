import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { accountsDistribution } from '../data/mockData';

const AccountsChart = () => {
  const total = accountsDistribution.reduce((sum, item) => sum + item.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-white rounded-2xl p-4 sm:p-6 border border-[#002D62]/8 shadow-sm h-full"
    >
      <div className="mb-4">
        <h3 className="text-lg font-bold text-[#002D62]">Types de comptes</h3>
        <p className="text-sm text-[#333]/50">Répartition du portefeuille</p>
      </div>
      <div className="relative h-48 sm:h-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={accountsDistribution}
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="85%"
              paddingAngle={4}
              dataKey="value"
              animationBegin={200}
              animationDuration={1000}
            >
              {accountsDistribution.map((entry) => (
                <Cell key={entry.name} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const data = payload[0].payload as { name: string; value: number };
                return (
                  <div className="bg-white rounded-lg shadow-lg border border-[#002D62]/10 px-3 py-2">
                    <p className="text-xs font-semibold text-[#002D62]">{data.name}</p>
                    <p className="text-xs text-[#333]">{data.value}%</p>
                  </div>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="text-2xl font-bold text-[#002D62]">{total}%</p>
            <p className="text-[10px] text-[#333]/50 uppercase tracking-wider">Total</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-4">
        {accountsDistribution.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.08 }}
            className="flex items-center gap-2"
          >
            <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
            <span className="text-xs text-[#333]/70 truncate">{item.name}</span>
            <span className="text-xs font-semibold text-[#002D62] ml-auto">{item.value}%</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default AccountsChart;
