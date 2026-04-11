import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpen, Rocket, Search, TrendingUp, Users, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from "./assets/logo.jpg";

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  // UPDATED: Allow exploration of 'Learn' but protect others
  const handleProtectedNavigation = (path) => {
    if (path === '/learn') {
      navigate(path); // Let them explore the course gallery freely
    } else {
      const isAuthenticated = localStorage.getItem('userName');
      if (isAuthenticated) {
        navigate(path);
      } else {
        navigate('/login');
      }
    }
  };

  // UPDATED: Searching now takes you to the learn page directly 
  // (Login is only required once they try to play a video)
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('/learn', { state: { incomingSearch: searchQuery } });
    }
  };

  // Animation Variants for Background Shapes
  const blobVariants = {
    animate: {
      x: [0, 30, 0],
      y: [0, 50, 0],
      scale: [1, 1.1, 1],
      transition: {
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "outQuart" }
  };

  return (
    <div className="relative min-h-screen bg-gray-50 font-sans overflow-hidden">
      
      {/* --- FLOATING BACKGROUND SHAPES --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          variants={blobVariants}
          animate="animate"
          className="absolute -top-24 -left-24 w-96 h-96 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70"
        />
        <motion.div 
          variants={blobVariants}
          animate="animate"
          transition={{ duration: 15, repeat: Infinity, delay: 2 }}
          className="absolute top-1/2 -right-24 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60"
        />
        <motion.div 
          variants={blobVariants}
          animate="animate"
          transition={{ duration: 12, repeat: Infinity, delay: 5 }}
          className="absolute -bottom-24 left-1/3 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"
        />
      </div>

      {/* --- Hero Section --- */}
      <motion.header 
        initial="initial"
        animate="animate"
        className="relative z-10 px-8 py-16 md:py-32 max-w-6xl mx-auto text-center"
      >
        <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-black text-gray-900 mb-8 leading-[1.1]">
          Master a Skill. <br />
          <span className="text-green-600">Launch a Business.</span>
        </motion.h1>

        <motion.p variants={fadeInUp} className="text-lg md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          The all-in-one platform to learn practical crafts and transform them into a 
          profitable small business with ease.
        </motion.p>

        {/* SEARCH BAR */}
        <motion.form 
          variants={fadeInUp}
          onSubmit={handleSearch} 
          className="relative max-w-2xl mx-auto mb-16 shadow-2xl rounded-full"
        >
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="What do you want to build today?" 
            className="w-full px-8 py-5 rounded-full border-none focus:outline-none focus:ring-4 focus:ring-green-500/20 text-gray-700 text-lg shadow-inner bg-white/80 backdrop-blur-sm"
          />
          <button type="submit" className="absolute right-6 top-5 text-green-600 hover:scale-110 transition-transform">
            <Search size={28} />
          </button>
        </motion.form>

        {/* ASYMMETRIC BUTTONS */}
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
          <motion.button 
            whileHover={{ scale: 1.05, rotate: -1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleProtectedNavigation('/learn')} 
            className="group flex items-center justify-center gap-4 bg-white border-2 border-green-600 text-green-600 px-12 py-6 text-xl font-bold transition-all shadow-xl w-full md:w-auto rounded-[30px_60px_30px_60px]"
          >
            <BookOpen size={28} className="group-hover:rotate-12 transition-transform" />
            Learn Skills
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05, rotate: 1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleProtectedNavigation('/startup')} 
            className="group flex items-center justify-center gap-4 bg-green-600 text-white px-12 py-6 text-xl font-bold transition-all shadow-2xl w-full md:w-auto rounded-[60px_30px_60px_30px]"
          >
            <Rocket size={28} className="group-hover:-translate-y-1 transition-transform" />
            Start Your Business
          </motion.button>
        </div>
      </motion.header>

      {/* --- Feature Highlights --- */}
      <section className="relative z-10 bg-white/40 backdrop-blur-md py-24 px-8 border-t border-gray-100">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          {[
            { icon: <TrendingUp className="text-green-600" size={32} />, title: "Practical Skills", desc: "Step-by-step video lessons for cooking, candle making, and more.", color: "bg-green-100" },
            { icon: <ShieldCheck className="text-blue-600" size={32} />, title: "Business Tools", desc: "Access professional trackers and startup templates to grow.", color: "bg-blue-100" },
            { icon: <Users className="text-purple-600" size={32} />, title: "Pro Community", desc: "Upgrade to Pro for certifications and advanced business tools.", color: "bg-purple-100" }
          ].map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group text-center p-10 rounded-[40px] bg-white shadow-lg hover:shadow-2xl transition-all border border-gray-50"
            >
              <div className={`${feature.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 rotate-3 group-hover:rotate-0 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="font-bold text-2xl mb-4 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="relative z-10 bg-gray-900 text-gray-400 py-20 px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12 border-b border-gray-800 pb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-white p-2 rounded-2xl">
                <img src={logo} alt="Logo" className="h-12 w-12 object-contain" />
              </div>
              <h2 className="text-white text-3xl font-black tracking-tight">Learn-To-Startup</h2>
            </div>
            <p className="max-w-xs leading-relaxed text-lg">
              Empowering individuals to master skills and become successful independent business owners.
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <span className="text-white font-bold text-xl mb-2">Platform</span>
            <button onClick={() => handleProtectedNavigation('/learn')} className="hover:text-green-400 transition-colors text-left text-lg">Browse Skills</button>
            <button onClick={() => handleProtectedNavigation('/startup')} className="hover:text-green-400 transition-colors text-left text-lg">Start Business</button>
            <button onClick={() => handleProtectedNavigation('/tracker')} className="hover:text-green-400 transition-colors text-left text-lg">Profit Tracker</button>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-white font-bold text-xl mb-2">Legal</span>
            <Link to="/privacy" className="hover:text-white transition text-lg">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition text-lg">Terms of Service</Link>
          </div>
        </div>
        <p className="text-center pt-12 text-sm font-light tracking-widest uppercase">
          © {new Date().getFullYear()} Learn-To-Startup Platform. Built for success.
        </p>
      </footer>
    </div>
  );
};

export default HomePage;