import { motion } from 'framer-motion';
import { recentOperations } from '../data/mockData';

const typeConfig = {
  depot: { label: 'Dépôt', color: 'bg-[#002D62]/10 text-[#002D62]', icon: '↓' },
  retrait: { label: 'Retrait', color: 'bg-[#2E7D32]/10 text-[#2E7D32]', icon: '↑' },
  virement: { label: 'Virement', color: 'bg-[#0066CC]/10 text-[#0066CC]', icon: '↔' },
};

const statutConfig = {
  valide: { label: 'Validé', color: 'bg-[#2E7D32]/10 text-[#2E7D32]' },
  en_attente: { label: 'En attente', color: 'bg-amber-50 text-amber-700' },
  annule: { label: 'Annulé', color: 'bg-red-50 text-red-600' },
};

const RecentOperations = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5 }}
    className="bg-white rounded-2xl border border-[#002D62]/8 shadow-sm overflow-hidden"
  >
    <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#002D62]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div>
        <h3 className="text-lg font-bold text-[#002D62]">Opérations récentes</h3>
        <p className="text-sm text-[#333]/50">Dernières transactions enregistrées</p>
      </div>
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="text-sm font-medium text-[#002D62] hover:text-[#0066CC] transition-colors self-start sm:self-auto"
      >
        Voir tout →
      </motion.button>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px]">
        <thead>
          <tr className="bg-[#F5F7FA]">
            {['Réf.', 'Type', 'Client', 'Montant', 'Date', 'Statut'].map((col) => (
              <th key={col} className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-[#333]/50 uppercase tracking-wider">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {recentOperations.map((op, i) => {
            const type = typeConfig[op.type];
            const statut = statutConfig[op.statut];
            return (
              <motion.tr
                key={op.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.05 }}
                className="border-b border-gray-50 hover:bg-[#F5F7FA]/80 transition-colors group cursor-pointer"
              >
                <td className="px-4 sm:px-6 py-3.5 text-sm font-mono text-[#002D62] font-medium">{op.id}</td>
                <td className="px-4 sm:px-6 py-3.5">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${type.color}`}>
                    <span>{type.icon}</span>
                    {type.label}
                  </span>
                </td>
                <td className="px-4 sm:px-6 py-3.5 text-sm text-[#333]">{op.client}</td>
                <td className="px-4 sm:px-6 py-3.5 text-sm font-semibold text-[#333]">
                  {op.montant.toLocaleString('fr-FR')} €
                </td>
                <td className="px-4 sm:px-6 py-3.5 text-sm text-[#333]/60">{op.date}</td>
                <td className="px-4 sm:px-6 py-3.5">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statut.color}`}>
                    {statut.label}
                  </span>
                </td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </motion.div>
);

export default RecentOperations;
