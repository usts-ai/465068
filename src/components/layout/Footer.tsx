import React from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiInstagram, FiLinkedin, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <footer className="bg-gradient-to-br from-blue-900 to-blue-950 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Logo et description */}
          <motion.div variants={item} className="space-y-4">
            <div className="flex items-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#FFFFFF" strokeWidth="2" />
                <path d="M15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 13C13.6569 13 15 14.3431 15 16C15 17.6569 13.6569 19 12 19C10.3431 19 9 17.6569 9 16" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <h3 className="text-xl font-bold">TruitExcellence</h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Spécialiste de la transformation de la truite depuis 1987. Nous vous proposons des produits d'exception, issus d'une filière durable et respectueuse de l'environnement.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, color: '#1DA1F2' }}
                className="text-gray-300 hover:text-white transition-colors"
              >
                <FiTwitter size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, color: '#4267B2' }}
                className="text-gray-300 hover:text-white transition-colors"
              >
                <FiFacebook size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, color: '#E1306C' }}
                className="text-gray-300 hover:text-white transition-colors"
              >
                <FiInstagram size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, color: '#0077B5' }}
                className="text-gray-300 hover:text-white transition-colors"
              >
                <FiLinkedin size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Liens rapides */}
          <motion.div variants={item} className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-blue-700 pb-2 mb-4">Liens rapides</h3>
            <ul className="space-y-3">
              {['Accueil', 'Produits', 'Services B2B', 'À propos', 'FAQ', 'Blog'].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors flex items-center">
                    <span className="mr-1 text-blue-400">›</span> {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Horaires et contact */}
          <motion.div variants={item} className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-blue-700 pb-2 mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FiMapPin className="mt-1 mr-3 text-blue-400 flex-shrink-0" />
                <span className="text-gray-300">123 Rue des Rivières, 75000 Paris, France</span>
              </li>
              <li className="flex items-center">
                <FiPhone className="mr-3 text-blue-400 flex-shrink-0" />
                <span className="text-gray-300">+33 (0)1 23 45 67 89</span>
              </li>
              <li className="flex items-center">
                <FiMail className="mr-3 text-blue-400 flex-shrink-0" />
                <span className="text-gray-300">contact@truitexcellence.fr</span>
              </li>
            </ul>
            <div className="pt-4">
              <h4 className="text-sm font-medium mb-2">Horaires d'ouverture :</h4>
              <p className="text-gray-300 text-sm">Lun - Ven : 9h00 - 18h00</p>
              <p className="text-gray-300 text-sm">Samedi : 9h00 - 13h00</p>
              <p className="text-gray-300 text-sm">Dimanche : Fermé</p>
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={item} className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-blue-700 pb-2 mb-4">Newsletter</h3>
            <p className="text-gray-300 text-sm">
              Inscrivez-vous à notre newsletter pour recevoir nos dernières actualités et offres spéciales.
            </p>
            <form className="mt-4 space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="w-full px-4 py-2 rounded bg-blue-800 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-blue-500 hover:bg-blue-600 transition-colors py-2 px-4 rounded text-white font-medium"
                type="button"
              >
                S'abonner
              </motion.button>
            </form>
            <p className="text-xs text-gray-400 mt-2">
              En vous inscrivant, vous acceptez de recevoir nos emails et confirmez avoir lu notre politique de confidentialité.
            </p>
          </motion.div>
        </motion.div>

        {/* Séparateur */}
        <div className="border-t border-blue-800 my-8"></div>

        {/* Bas de footer */}
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sm text-gray-400">
            © {year} TruitExcellence. Tous droits réservés.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
              Mentions légales
            </a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
              CGV
            </a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
              Politique de confidentialité
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
