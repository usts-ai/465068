import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiPackage, FiUsers } from 'react-icons/fi';

const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'b2c' | 'b2b'>('b2c');

  return (
    <section className="relative min-h-screen pt-20 lg:pt-0 overflow-hidden flex flex-col lg:flex-row">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/372179/pexels-photo-372179.jpeg"
          alt="Rivière avec truites"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-950/80" />
      </div>

      {/* Content Container */}
      <div className="container mx-auto px-4 z-10 flex-1 flex flex-col lg:flex-row items-center justify-center py-12 lg:py-0">
        {/* Text Content */}
        <div className="w-full lg:w-1/2 text-white mb-12 lg:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="block">La transformation</span>
              <span className="text-blue-300">de la truite réinventée</span>
            </h1>

            <p className="text-lg sm:text-xl mb-8 text-gray-200 max-w-xl">
              Découvrez notre gamme de produits d'excellence et nos services sur mesure pour professionnels.
            </p>

            {/* Tabs */}
            <div className="bg-white/10 backdrop-blur-sm p-1 rounded-full inline-flex mb-8">
              <button
                onClick={() => setActiveTab('b2c')}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center ${
                  activeTab === 'b2c' 
                    ? 'bg-white text-blue-900 shadow-md' 
                    : 'text-white hover:bg-white/20'
                }`}
              >
                <FiPackage className="mr-2" />
                <span>Boutique en ligne</span>
              </button>
              <button
                onClick={() => setActiveTab('b2b')}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center ${
                  activeTab === 'b2b' 
                    ? 'bg-white text-blue-900 shadow-md' 
                    : 'text-white hover:bg-white/20'
                }`}
              >
                <FiUsers className="mr-2" />
                <span>Professionnels</span>
              </button>
            </div>

            {/* Content based on active tab */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              {activeTab === 'b2c' ? (
                <p className="text-gray-200">
                  Commandez nos produits frais et transformés directement en ligne. 
                  Livraison ou retrait en click & collect disponible.
                </p>
              ) : (
                <p className="text-gray-200">
                  Solutions sur mesure pour restaurateurs et distributeurs.
                  Découpe, conditionnement et livraison adaptés à vos besoins.
                </p>
              )}
            </motion.div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={activeTab === 'b2c' ? '#products' : '#services'}
                className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center transition-colors"
              >
                {activeTab === 'b2c' ? 'Découvrir nos produits' : 'Nos services B2B'}
                <FiArrowRight className="ml-2" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="bg-transparent hover:bg-white/10 text-white border border-white py-3 px-6 rounded-lg font-medium transition-colors"
              >
                Nous contacter
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* 3D Model/Image */}
        <motion.div
          className="w-full lg:w-1/2 flex justify-center items-center relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="relative w-full max-w-lg">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-sky-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

            {/* Content based on active tab */}
            {activeTab === 'b2c' ? (
              <motion.div 
                className="relative p-4 md:p-8 backdrop-blur-sm bg-white/10 rounded-2xl border border-white/20"
                initial={{ opacity: 0, rotateY: -90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: 90 }}
                transition={{ duration: 0.5 }}
              >
                <div className="relative h-64 sm:h-80 overflow-hidden rounded-lg mb-4">
                  <img
                    src="https://images.pexels.com/photos/7174587/pexels-photo-7174587.jpeg"
                    alt="Produits de truite"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Nouveau
                  </div>
                </div>
                <h3 className="text-white text-xl font-semibold mb-2">Truite Fumée Traditionnelle</h3>
                <p className="text-gray-200 text-sm mb-3">
                  Notre truite fumée au bois de hêtre selon une recette traditionnelle. Un délice pour vos apéritifs !
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-white text-lg font-bold">22,50 €</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg text-sm"
                  >
                    Ajouter au panier
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                className="relative p-4 md:p-8 backdrop-blur-sm bg-white/10 rounded-2xl border border-white/20"
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: -90 }}
                transition={{ duration: 0.5 }}
              >
                <div className="relative h-64 sm:h-80 overflow-hidden rounded-lg mb-4">
                  <img
                    src="https://images.pexels.com/photos/6419747/pexels-photo-6419747.jpeg"
                    alt="Services professionnels"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Pro
                  </div>
                </div>
                <h3 className="text-white text-xl font-semibold mb-2">Découpe sur mesure</h3>
                <p className="text-gray-200 text-sm mb-3">
                  Service de découpe personnalisée pour répondre aux besoins spécifiques de votre entreprise.
                </p>
                <div className="flex justify-end">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg text-sm"
                  >
                    Demander un devis
                  </motion.button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-10 h-16 rounded-full border-2 border-white flex justify-center items-start p-2">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1.5 h-3 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
