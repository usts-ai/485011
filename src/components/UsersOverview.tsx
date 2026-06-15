import { motion } from 'framer-motion';
import { usersOverview } from '../data/mockData';

const roleColors: Record<string, string> = {
  Administrateur: 'bg-[#002D62]/10 text-[#002D62]',
  Directeur: 'bg-[#0066CC]/10 text-[#0066CC]',
  Agent: 'bg-[#2E7D32]/10 text-[#2E7D32]',
};

const UsersOverview = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.45 }}
    className="bg-white rounded-2xl p-4 sm:p-6 border border-[#002D62]/8 shadow-sm"
  >
    <div className="flex items-center justify-between mb-5">
      <div>
        <h3 className="text-lg font-bold text-[#002D62]">Équipe active</h3>
        <p className="text-sm text-[#333]/50">Utilisateurs et rôles</p>
      </div>
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#002D62] text-white hover:bg-[#004080] transition-colors"
      >
        + Ajouter
      </motion.button>
    </div>
    <div className="space-y-3">
      {usersOverview.map((user, i) => (
        <motion.div
          key={user.nom}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + i * 0.06 }}
          whileHover={{ x: 4 }}
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#F5F7FA] transition-colors cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#002D62] to-[#0066CC] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {user.nom.split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#333] truncate">{user.nom}</p>
            <p className="text-xs text-[#333]/50">{user.agence}</p>
          </div>
          <span className={`text-[10px] font-semibold px-2 py-1 rounded-full flex-shrink-0 ${roleColors[user.role]}`}>
            {user.role}
          </span>
          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${user.actif ? 'bg-[#2E7D32]' : 'bg-gray-300'}`} />
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default UsersOverview;
