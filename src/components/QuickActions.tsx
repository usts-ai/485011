import { motion } from 'framer-motion';

const actions = [
  {
    title: 'Nouveau virement',
    desc: 'Transférer des fonds entre comptes',
    gradient: 'from-[#002D62] to-[#004080]',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    ),
  },
  {
    title: 'Ouvrir un compte',
    desc: 'Créer un nouveau compte client',
    gradient: 'from-[#2E7D32] to-[#43A047]',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
    ),
  },
  {
    title: 'Ajouter un utilisateur',
    desc: 'Gérer les rôles et accès',
    gradient: 'from-[#0066CC] to-[#0088FF]',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    ),
  },
  {
    title: 'Importer Excel',
    desc: 'Importation massive de comptes',
    gradient: 'from-[#333333] to-[#555555]',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
    ),
  },
];

const QuickActions = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.35 }}
    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
  >
    {actions.map((action, i) => (
      <motion.button
        key={action.title}
        type="button"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 + i * 0.08 }}
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="relative group text-left p-4 rounded-2xl bg-white border border-[#002D62]/8 shadow-sm hover:shadow-md transition-all overflow-hidden"
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />
        <div className="flex items-start gap-3 relative">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center flex-shrink-0 shadow-md group-hover:shadow-lg transition-shadow`}>
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {action.icon}
            </svg>
          </div>
          <div>
            <p className="text-sm font-bold text-[#002D62] group-hover:text-[#0066CC] transition-colors">{action.title}</p>
            <p className="text-xs text-[#333]/50 mt-0.5">{action.desc}</p>
          </div>
        </div>
      </motion.button>
    ))}
  </motion.div>
);

export default QuickActions;
