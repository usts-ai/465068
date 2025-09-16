import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiScissors, FiCloud, FiRefreshCcw, FiPackage, FiTruck, FiTrendingUp } from 'react-icons/fi';
import { services } from '../../data/services';

const Services: React.FC = () => {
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

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FiScissors':
        return <FiScissors size={24} />;
      case 'FiCloud':
        return <FiCloud size={24} />;
      case 'FiRefreshCcw':
        return <FiRefreshCcw size={24} />;
      case 'FiPackage':
        return <FiPackage size={24} />;
      case 'FiTruck':
        return <FiTruck size={24} />;
      case 'FiTrendingUp':
        return <FiTrendingUp size={24} />;
      default:
        return null;
    }
  };

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-600 font-semibold">Nos services B2B</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Solutions pour professionnels</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Nos services sur mesure répondent aux besoins spécifiques des restaurateurs, traiteurs et distributeurs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              icon={getIcon(service.icon)}
              variants={item}
            />
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-blue-900 rounded-2xl overflow-hidden shadow-xl"
        >
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Un projet spécifique ?
              </h3>
              <p className="text-blue-100 mb-8">
                Nous élaborons des solutions personnalisées pour répondre précisément à vos besoins. Contactez notre équipe commerciale pour discuter de votre projet.
              </p>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="bg-white text-blue-900 hover:bg-blue-50 py-3 px-6 rounded-lg font-medium inline-flex items-center justify-center shadow-lg max-w-xs"
              >
                Demander un devis gratuit
                <FiArrowRight className="ml-2" />
              </motion.a>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-transparent z-10 lg:from-transparent"></div>
              <img
                src="https://images.pexels.com/photos/5673925/pexels-photo-5673925.jpeg"
                alt="Équipe professionnelle"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

interface ServiceCardProps {
  service: {
    id: number;
    title: string;
    description: string;
    image: string;
  };
  icon: React.ReactNode;
  variants: any;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, icon, variants }) => {
  return (
    <motion.div
      variants={variants}
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group relative flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-70"></div>
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-center mb-2">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
              {icon}
            </div>
          </div>
          <h3 className="text-xl font-bold text-white">{service.title}</h3>
        </div>
      </div>
      <div className="p-5 flex-grow">
        <p className="text-gray-600">{service.description}</p>
      </div>
      <div className="p-5 pt-0">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="text-blue-600 font-medium flex items-center group-hover:text-blue-800 transition-colors"
        >
          En savoir plus
          <FiArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Services;
