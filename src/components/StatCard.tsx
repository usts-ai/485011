import { motion } from 'framer-motion';
import { StatItem } from '../data/mockData';

interface StatCardProps {
  stat: StatItem;
  index: number;
}

const icons = [
  (
    <path key="1" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  ),
  (
    <path key="2" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  ),
  (
    <path key="3" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
  ),
  (
    <path key="4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 14l6-6m-5.5-.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
  ),
];

const StatCard = ({ stat, index }: StatCardProps) => {
  const gradients = [
    'from-[#002D62] to-[#004080]',
    'from-[#2E7D32] to-[#43A047]',
    'from-[#0066CC] to-[#0088FF]',
    'from-[#333333] to-[#555555]',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl from-[#002D62]/20 to-[#2E7D32]/20" />
      <div className="relative bg-white rounded-2xl p-5 sm:p-6 border border-[#002D62]/8 shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
        <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${gradients[index % 4]} opacity-5 rounded-bl-full`} />
        <div className="flex items-start justify-between mb-4">
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradients[index % 4]} flex items-center justify-center shadow-lg`}>
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {icons[index % 4]}
            </svg>
          </div>
          <motion.span
            key={stat.change}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              stat.positive ? 'bg-[#2E7D32]/10 text-[#2E7D32]' : 'bg-red-50 text-red-600'
            }`}
          >
            {stat.change}
          </motion.span>
        </div>
        <motion.p
          key={stat.value}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl font-bold text-[#002D62] mb-1"
        >
          {stat.value}
        </motion.p>
        <p className="text-sm text-[#333]/60 font-medium">{stat.label}</p>
      </div>
    </motion.div>
  );
};

export default StatCard;
