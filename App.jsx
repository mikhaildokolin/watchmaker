import { motion } from 'framer-motion';
import { FaClock, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-gray-700 text-white text-center p-6">
      <motion.img 
        src="/logo.png" 
        alt="WatchMaster Logo" 
        initial={{ opacity: 0, y: -40 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1 }}
        className="w-32 mb-6"
      />
      <motion.h1 
        className="text-4xl font-bold mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        WatchMaster
      </motion.h1>
      <p className="text-lg mb-8">Профессиональный ремонт наручных часов в Иваново</p>
      <div className="space-y-2">
        <p><FaPhoneAlt className="inline mr-2" /> +7 930 340-55-30</p>
        <p><FaEnvelope className="inline mr-2" /> nitbank@mail.ru</p>
        <p><FaClock className="inline mr-2" /> Ежедневно 10:00–20:00</p>
      </div>
      <motion.a 
        href="mailto:nitbank@mail.ru" 
        className="mt-8 bg-yellow-400 text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition"
        whileHover={{ scale: 1.05 }}
      >
        Заказать ремонт
      </motion.a>
    </div>
  );
}
