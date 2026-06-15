import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Period, operationsChartData } from '../data/mockData';

interface OperationsChartProps {
  period: Period;
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { color: string; name: string; value: number }[]; label?: string }) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-white rounded-xl shadow-xl border border-[#002D62]/10 px-4 py-3">
      <p className="text-xs font-semibold text-[#002D62] mb-2">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-xs text-[#333]" style={{ color: entry.color }}>
          {entry.name} : {entry.value}
        </p>
      ))}
    </div>
  );
};

const OperationsChart = ({ period }: OperationsChartProps) => {
  const data = operationsChartData[period];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-2xl p-4 sm:p-6 border border-[#002D62]/8 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h3 className="text-lg font-bold text-[#002D62]">Volume des opérations</h3>
          <p className="text-sm text-[#333]/50">Répartition par type de transaction</p>
        </div>
        <div className="flex gap-3">
          {[
            { label: 'Dépôts', color: '#002D62' },
            { label: 'Retraits', color: '#2E7D32' },
            { label: 'Virements', color: '#0066CC' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-[#333]/60">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradDepot" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#002D62" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#002D62" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradRetrait" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#2E7D32" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradVirement" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0066CC" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0066CC" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#002D62" strokeOpacity={0.06} />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#333' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#333' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ display: 'none' }} />
            <Area type="monotone" dataKey="depot" name="Dépôts" stroke="#002D62" fill="url(#gradDepot)" strokeWidth={2} animationDuration={800} />
            <Area type="monotone" dataKey="retrait" name="Retraits" stroke="#2E7D32" fill="url(#gradRetrait)" strokeWidth={2} animationDuration={800} />
            <Area type="monotone" dataKey="virement" name="Virements" stroke="#0066CC" fill="url(#gradVirement)" strokeWidth={2} animationDuration={800} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default OperationsChart;
