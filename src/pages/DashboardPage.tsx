import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import OperationsChart from '../components/OperationsChart';
import AccountsChart from '../components/AccountsChart';
import RecentOperations from '../components/RecentOperations';
import QuickActions from '../components/QuickActions';
import UsersOverview from '../components/UsersOverview';
import { Period, periodLabels, statsByPeriod } from '../data/mockData';

const periods: Period[] = ['jour', 'semaine', 'mois', 'annee'];

const DashboardPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [period, setPeriod] = useState<Period>('jour');

  const stats = statsByPeriod[period];

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex">
      <Sidebar
        open={sidebarOpen}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 lg:ml-64 xl:ml-72 flex flex-col min-h-screen">
        <Header
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative mb-8 sm:mb-10 rounded-2xl sm:rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=1400&h=400&fit=crop"
                alt="Centre financier"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#002D62]/95 via-[#002D62]/85 to-[#002D62]/70" />
            </div>
            <div className="relative px-6 sm:px-10 py-8 sm:py-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-[#2E7D32] text-sm font-semibold uppercase tracking-widest mb-2">
                  Tableau de bord
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">
                  Bienvenue, Administrateur
                </h2>
                <p className="text-white/70 text-sm sm:text-base max-w-xl">
                  Pilotez vos opérations bancaires, comptes et utilisateurs en temps réel avec une vue consolidée de votre activité.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-2 mt-6 sm:mt-8"
              >
                {periods.map((p) => (
                  <motion.button
                    key={p}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setPeriod(p)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      period === p
                        ? 'bg-white text-[#002D62] shadow-lg'
                        : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'
                    }`}
                  >
                    {periodLabels[p]}
                  </motion.button>
                ))}
              </motion.div>
            </div>
          </motion.section>

          <AnimatePresence mode="wait">
            <motion.div
              key={period}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 mb-6 sm:mb-8">
                {stats.map((stat, i) => (
                  <StatCard key={`${period}-${stat.label}`} stat={stat} index={i} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 sm:gap-6 mb-6 sm:mb-8">
            <div className="xl:col-span-2">
              <OperationsChart period={period} />
            </div>
            <div>
              <AccountsChart />
            </div>
          </div>

          <div className="mb-6 sm:mb-8">
            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-lg font-bold text-[#002D62] mb-4"
            >
              Actions rapides
            </motion.h3>
            <QuickActions />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 sm:gap-6 mb-6 sm:mb-8">
            <div className="xl:col-span-2">
              <RecentOperations />
            </div>
            <div>
              <UsersOverview />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden mb-6 sm:mb-8"
          >
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&h=300&fit=crop"
                alt="Analyse financière"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#002D62]/90 to-[#2E7D32]/80" />
            </div>
            <div className="relative px-6 sm:px-10 py-8 sm:py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  Sécurité et conformité
                </h3>
                <p className="text-white/70 text-sm max-w-md">
                  Toutes les transactions sont chiffrées et des reçus automatiques sont envoyés par email à chaque opération.
                </p>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-white text-[#002D62] rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl transition-shadow flex-shrink-0"
              >
                En savoir plus
              </motion.button>
            </div>
          </motion.div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default DashboardPage;
