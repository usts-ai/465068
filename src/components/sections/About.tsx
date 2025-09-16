import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { stats, productionData, salesData } from '../../data/stats';
import CountUp from 'react-countup';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left column - Text content */}
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-600 font-semibold">Notre histoire</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">35 ans d'expertise dans la transformation de la truite</h2>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              Fondée en 1987, notre entreprise familiale s'est développée autour d'une passion pour les produits d'eau douce de qualité. Aujourd'hui, nous sommes fiers d'allier tradition artisanale et technologies de pointe pour vous offrir des produits d'exception.
            </p>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              Notre mission est de valoriser l'ensemble de la filière en proposant des produits de qualité supérieure, tout en respectant l'environnement et en privilégiant les circuits courts.
            </p>

            <div className="mb-8">
              <h3 className="font-semibold text-xl mb-4 text-gray-800">Nos engagements</h3>
              <ul className="space-y-3">
                {[
                  "Qualité et fraîcheur irréprochables",
                  "Traçabilité complète de nos produits",
                  "Production responsable et durable",
                  "Innovation constante dans nos méthodes"
                ].map((item, index) => (
                  <motion.li 
                    key={index}
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <FiCheckCircle className="text-green-500 mt-1 mr-2 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.a
              href="#contact"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-md"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Découvrir notre équipe
            </motion.a>
          </motion.div>

          {/* Right column - Stats and charts */}
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Stats cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.id}
                  className="bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-blue-800 mb-2 flex items-end">
                    {stat.prefix && <span>{stat.prefix}</span>}
                    <CountUp
                      end={stat.value}
                      duration={stat.duration || 2}
                      separator=" "
                    />
                    {stat.suffix && <span>{stat.suffix}</span>}
                  </div>
                  <p className="text-gray-600">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 gap-6">
              <motion.div
                className="bg-white p-5 rounded-xl shadow-md border border-gray-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h3 className="font-semibold text-lg mb-4 text-gray-800">Répartition de notre production</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={productionData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {productionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              <motion.div
                className="bg-white p-5 rounded-xl shadow-md border border-gray-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <h3 className="font-semibold text-lg mb-4 text-gray-800">Évolution des ventes</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={salesData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="ventes" stroke="#0088FE" strokeWidth={2} activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="previsions" stroke="#00C49F" strokeWidth={2} strokeDasharray="5 5" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
