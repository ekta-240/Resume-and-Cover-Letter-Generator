import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaFileAlt, FaEnvelope, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
};

const DashboardCard = ({ icon: Icon, title, description, link, gradient }) => (
  <motion.div
    variants={itemVariants}
    whileHover={{ y: -8, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="relative group h-full"
  >
    <div className={`absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-amber-200 to-amber-500 opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl`} />
    <Link
      to={link}
      className="block p-8 glass-panel border-white/10 rounded-3xl shadow-2xl relative z-10 h-full transform transition-all duration-300 group-hover:border-white/20"
    >
      <div className="flex items-center justify-between mb-8">
        <div className={`p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 shadow-lg`}>
          <Icon className="h-8 w-8 text-amber-300" />
        </div>
        <motion.div
          className="h-1.5 w-16 bg-gradient-to-r from-transparent to-amber-300 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: 64 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
      <h3 className="text-3xl font-extrabold text-white mb-3 tracking-tight font-serif-editorial italic group-hover:text-amber-200 transition-all">
        {title}
      </h3>
      <p className="text-slate-300 text-base leading-relaxed font-light">{description}</p>
      <div className="mt-8 flex items-center justify-between">
        <span className="inline-flex items-center font-bold text-xs uppercase tracking-wider text-amber-300 group-hover:text-amber-200 transition-colors">
          Open Builder
          <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1.5 transition-transform text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </span>
      </div>
    </Link>
  </motion.div>
);

const ProfileCard = ({ user, onLogout }) => (
  <motion.div
    variants={itemVariants}
    className="glass-panel border-white/10 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between"
  >
    <div className="absolute top-0 right-0 p-6">
      <button
        onClick={onLogout}
        className="text-slate-400 hover:text-rose-400 transition-colors p-2 hover:bg-white/5 rounded-xl"
        title="Sign Out"
      >
        <FaSignOutAlt className="h-4 w-4" />
      </button>
    </div>
    <div className="flex items-center space-x-4">
      <div className="bg-amber-500/10 p-4 rounded-2xl border border-amber-500/20 shadow-lg">
        <FaUser className="h-6 w-6 text-amber-300" />
      </div>
      <div>
        <h4 className="text-lg font-bold text-white tracking-tight capitalize">
          {user?.email?.split('@')[0] || 'Professional User'}
        </h4>
        <p className="text-slate-400 text-xs mt-0.5">{user?.email}</p>
      </div>
    </div>
  </motion.div>
);

export default function Dashboard() {
  const { currentUser, logout } = useAuth();

  const dashboardCards = [
    {
      icon: FaFileAlt,
      title: 'Resume Builder',
      description: 'Create and customize your professional resume with our AI-powered tools',
      link: '/resume',
      gradient: 'bg-gradient-to-r from-amber-400 to-yellow-600'
    },
    {
      icon: FaEnvelope,
      title: 'Cover Letter',
      description: 'Generate compelling cover letters tailored to your job applications',
      link: '/cover-letter',
      gradient: 'bg-gradient-to-r from-amber-400 to-yellow-600'
    }
  ];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <div className="min-h-screen bg-[#040711] py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 -left-10 w-96 h-96 bg-amber-500/5 rounded-full filter blur-[120px] pointer-events-none animate-pulse" />
        <div className="absolute top-40 -right-10 w-96 h-96 bg-blue-600/5 rounded-full filter blur-[120px] pointer-events-none animate-pulse" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto relative z-10"
      >
        {/* Header Section with Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 items-center">
          <motion.div variants={itemVariants} className="lg:col-span-2 text-left">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl mb-4 tracking-tight font-serif-editorial">
              Welcome back, <span className="text-gold-gradient italic font-normal">{currentUser?.email?.split('@')[0] || 'User'}</span>
            </h1>
            <p className="text-lg text-slate-300 font-light">
              Ready to create your next masterpiece? Let's get started!
            </p>
          </motion.div>
          <ProfileCard user={currentUser} onLogout={handleLogout} />
        </div>

        {/* Main Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {dashboardCards.map((card, index) => (
            <DashboardCard key={index} {...card} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
