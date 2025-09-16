import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiMail, FiPhone, FiClock, FiSend } from 'react-icons/fi';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    company: '',
    subject: '',
    type: 'b2c'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dans une application réelle, on enverrait le formulaire à un backend
    console.log('Formulaire soumis', formData);
    // Reset du formulaire
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
      company: '',
      subject: '',
      type: 'b2c'
    });
    // Affichage d'un message de confirmation (dans une vraie application)
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-blue-600 font-semibold">Contact</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Contactez-nous</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Des questions sur nos produits ou services ? Notre équipe est à votre disposition pour vous répondre et vous accompagner dans vos projets.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Informations de contact */}
          <motion.div 
            className="lg:w-1/3"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-24">
              <h3 className="text-xl font-bold mb-6 text-gray-800">Informations</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FiMapPin className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Adresse</h4>
                    <p className="text-gray-600 mt-1">123 Rue des Rivières, 75000 Paris, France</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FiMail className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Email</h4>
                    <p className="text-gray-600 mt-1">contact@truitexcellence.fr</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FiPhone className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Téléphone</h4>
                    <p className="text-gray-600 mt-1">+33 (0)1 23 45 67 89</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FiClock className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Horaires d'ouverture</h4>
                    <p className="text-gray-600 mt-1">Lun - Ven : 9h00 - 18h00</p>
                    <p className="text-gray-600">Samedi : 9h00 - 13h00</p>
                    <p className="text-gray-600">Dimanche : Fermé</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h4 className="font-medium text-gray-800 mb-3">Suivez-nous</h4>
                <div className="flex space-x-4">
                  {['twitter', 'facebook', 'instagram', 'linkedin'].map((social, index) => (
                    <motion.a
                      key={index}
                      href="#"
                      whileHover={{ scale: 1.1, y: -3 }}
                      className="bg-gray-100 hover:bg-blue-100 transition-colors w-10 h-10 rounded-full flex items-center justify-center"
                    >
                      <img 
                        src={`https://cdn.jsdelivr.net/npm/simple-icons@v6/icons/${social}.svg`}
                        alt={social}
                        className="w-4 h-4"
                      />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Formulaire de contact */}
          <motion.div 
            className="lg:w-2/3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-bold mb-6 text-gray-800">Envoyez-nous un message</h3>
              
              <div className="mb-6">
                <div className="inline-flex rounded-lg p-1 bg-gray-100">
                  <button
                    className={`px-4 py-2 rounded-lg ${formData.type === 'b2c' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600'}`}
                    onClick={() => setFormData(prev => ({ ...prev, type: 'b2c' }))}
                  >
                    Particulier
                  </button>
                  <button
                    className={`px-4 py-2 rounded-lg ${formData.type === 'b2b' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600'}`}
                    onClick={() => setFormData(prev => ({ ...prev, type: 'b2b' }))}
                  >
                    Professionnel
                  </button>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  {formData.type === 'b2b' && (
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Entreprise *</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                        required={formData.type === 'b2b'}
                      />
                    </div>
                  )}
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Sujet *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="commande">Question sur une commande</option>
                    <option value="produit">Information sur un produit</option>
                    <option value="b2b">Service professionnel</option>
                    <option value="autre">Autre demande</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                    required
                  ></textarea>
                </div>
                
                <div className="flex items-start">
                  <input
                    id="privacy"
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                    required
                  />
                  <label htmlFor="privacy" className="ml-2 block text-sm text-gray-600">
                    J'accepte que mes données soient traitées conformément à la politique de confidentialité. *
                  </label>
                </div>
                
                <div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg shadow-md transition-colors flex items-center justify-center"
                    type="submit"
                  >
                    <FiSend className="mr-2" />
                    Envoyer le message
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Carte */}
        <motion.div
          className="mt-16 rounded-2xl overflow-hidden shadow-lg h-96 bg-gray-200"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-full h-full bg-center bg-cover" style={{ backgroundImage: "url('https://images.pexels.com/photos/2735971/pexels-photo-2735971.jpeg')" }}>
            <div className="w-full h-full flex items-center justify-center bg-blue-900/20">
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-xl max-w-md"
                whileHover={{ y: -5 }}
              >
                <h3 className="font-bold text-lg mb-2 flex items-center">
                  <FiMapPin className="mr-2 text-blue-600" />
                  Notre emplacement
                </h3>
                <p className="text-gray-600">
                  Idéalement situé au cœur de Paris, notre établissement est facilement accessible en transport en commun ou en voiture.
                </p>
                <div className="mt-4">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="#"
                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium shadow-md"
                  >
                    Itinéraire
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
