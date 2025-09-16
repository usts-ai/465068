import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';

interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  content: string;
  image: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sophie Durand',
    position: 'Chef cuisinière',
    company: 'Restaurant La Rivière',
    content: 'La qualité des produits de TruitExcellence est remarquable. Leurs filets de truite sont toujours d'une fraîcheur exceptionnelle et valorisent parfaitement nos créations culinaires. Un partenaire de confiance pour notre établissement.',
    image: 'https://images.pexels.com/photos/3771120/pexels-photo-3771120.jpeg',
    rating: 5
  },
  {
    id: 2,
    name: 'Marc Lefevre',
    position: 'Directeur des achats',
    company: 'Groupe Hôtelier Étoile',
    content: 'Nous collaborons avec TruitExcellence depuis plus de 5 ans. Leur service de découpe sur mesure nous permet d'optimiser notre gestion des stocks et de réduire les déchets. Une entreprise qui comprend réellement les besoins des professionnels.',
    image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg',
    rating: 5
  },
  {
    id: 3,
    name: 'Julie Martinez',
    position: 'Cliente régulière',
    company: '',
    content: 'J\'ai découvert leurs produits lors d\'un marché local et je suis devenue une cliente fidèle. Leurs rillettes de truite sont devenues incontournables pour mes apéritifs. La commande en ligne est simple et le click & collect très pratique.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    rating: 4
  },
  {
    id: 4,
    name: 'Thomas Girard',
    position: 'Responsable restauration',
    company: 'Traiteur Élégance',
    content: 'TruitExcellence nous accompagne dans nos événements prestigieux. Leur capacité à fournir des produits de qualité en grande quantité, même pour des commandes de dernière minute, est un véritable atout pour notre activité de traiteur.',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg',
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  
  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };
  
  const prevTestimonial = () => {
    setCurrentTestimonialIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="py-24 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-blue-600 font-semibold">Témoignages</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Ils nous font confiance</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Découvrez ce que nos clients et partenaires disent de nos produits et services.
          </p>
        </motion.div>

        {/* Desktop Testimonial Carousel */}
        <div className="hidden md:block relative">
          <motion.div
            key={currentTestimonialIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row">
              {/* Image */}
              <div className="lg:w-5/12 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:hidden"></div>
                <img
                  src={testimonials[currentTestimonialIndex].image}
                  alt={testimonials[currentTestimonialIndex].name}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              
              {/* Content */}
              <div className="lg:w-7/12 p-8 lg:p-12 flex flex-col justify-center relative">
                {/* Quote marks */}
                <svg
                  className="absolute top-8 left-8 text-blue-100 opacity-50"
                  width="100"
                  height="80"
                  viewBox="0 0 100 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M40 0C18 0 0 18 0 40V80H40V40H20C20 29 29 20 40 20V0ZM100 0C78 0 60 18 60 40V80H100V40H80C80 29 89 20 100 20V0Z"
                    fill="currentColor"
                  />
                </svg>
                
                <div className="z-10">
                  {/* Stars */}
                  <div className="flex mb-6">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <FiStar
                        key={index}
                        className={`${
                          index < testimonials[currentTestimonialIndex].rating
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        } w-5 h-5`}
                      />
                    ))}
                  </div>
                  
                  {/* Testimonial text */}
                  <blockquote className="text-xl text-gray-800 leading-relaxed mb-8">
                    {testimonials[currentTestimonialIndex].content}
                  </blockquote>
                  
                  {/* Author */}
                  <div>
                    <h4 className="font-bold text-lg">
                      {testimonials[currentTestimonialIndex].name}
                    </h4>
                    <p className="text-gray-600">
                      {testimonials[currentTestimonialIndex].position}
                      {testimonials[currentTestimonialIndex].company && (
                        <span> • {testimonials[currentTestimonialIndex].company}</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Navigation buttons */}
          <div className="flex justify-center mt-8 gap-4">
            <motion.button
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-blue-600 hover:bg-blue-50"
            >
              <FiChevronLeft size={24} />
            </motion.button>
            
            <motion.button
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-blue-600 hover:bg-blue-50"
            >
              <FiChevronRight size={24} />
            </motion.button>
          </div>
          
          {/* Dots indicator */}
          <div className="flex justify-center mt-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonialIndex(index)}
                className={`w-3 h-3 mx-1 rounded-full ${
                  index === currentTestimonialIndex ? 'bg-blue-600' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Mobile Testimonials (stacked) */}
        <div className="md:hidden space-y-6">
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <div className="flex flex-col">
                {/* Image and stars for mobile */}
                <div className="relative h-48">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <FiStar
                        key={index}
                        className={`${
                          index < testimonial.rating
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        } w-4 h-4`}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Content for mobile */}
                <div className="p-6">
                  <blockquote className="text-gray-800 mb-4">
                    {testimonial.content}
                  </blockquote>
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">
                      {testimonial.position}
                      {testimonial.company && (
                        <span> • {testimonial.company}</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
