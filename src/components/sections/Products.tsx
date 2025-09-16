import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiEye, FiPlus, FiMinus } from 'react-icons/fi';
import { products, Product } from '../../data/products';

const Products: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  
  const categories = [
    { id: 'all', name: 'Tous' },
    { id: 'frais', name: 'Frais' },
    { id: 'fumé', name: 'Fumés' },
    { id: 'préparé', name: 'Préparés' },
    { id: 'spécialité', name: 'Spécialités' },
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory);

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
    <section id="products" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-blue-600 font-semibold">Nos produits</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Découvrez notre sélection</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Des produits frais aux spécialités fumées, toute notre gamme est élaborée dans le respect des traditions et avec le souci constant de la qualité.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center mb-12 gap-2">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {filteredProducts.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              variants={item}
              isHovered={hoverIndex === index}
              onHover={() => setHoverIndex(index)}
              onLeave={() => setHoverIndex(null)}
            />
          ))}
        </motion.div>

        {/* See All Button */}
        <div className="mt-12 text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white hover:bg-gray-50 text-blue-600 font-medium py-3 px-8 border border-blue-200 rounded-lg shadow-sm transition-all"
          >
            Voir tous nos produits
          </motion.button>
        </div>
      </div>
    </section>
  );
};

interface ProductCardProps {
  product: Product;
  variants: any;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, variants, isHovered, onHover, onLeave }) => {
  return (
    <motion.div
      variants={variants}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group relative"
    >
      {/* Product Image */}
      <div className="relative h-56 overflow-hidden">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Quick action buttons */}
        <motion.div 
          className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity"
          initial={false}
          animate={{ opacity: isHovered ? 1 : 0 }}
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full bg-white text-blue-600 flex items-center justify-center shadow-md"
            aria-label="Voir le détail"
          >
            <FiEye />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full bg-white text-pink-500 flex items-center justify-center shadow-md"
            aria-label="Ajouter aux favoris"
          >
            <FiHeart />
          </motion.button>
        </motion.div>
        
        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          {product.isNew && (
            <span className="bg-green-500 text-white text-xs font-semibold px-2.5 py-1 rounded">Nouveau</span>
          )}
          {product.isPromo && (
            <span className="bg-red-500 text-white text-xs font-semibold px-2.5 py-1 rounded">-{product.discountPercent}%</span>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <div className="mb-2 flex items-center">
          <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </span>
          {product.weight && (
            <span className="ml-2 text-xs text-gray-500">{product.weight}</span>
          )}
        </div>
        <h3 className="font-semibold text-lg mb-1 text-gray-800">{product.name}</h3>
        <p className="text-gray-600 text-sm line-clamp-2 mb-3">{product.description}</p>
        
        {/* Price and Add to Cart */}
        <div className="flex justify-between items-center pt-2">
          <span className="text-xl font-bold text-blue-900">{product.price.toFixed(2)} €</span>
          
          <motion.div className="flex items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-2 flex items-center justify-center transition-colors"
            >
              <FiShoppingCart size={20} />
            </motion.button>
            
            {/* Quantity selector - only show on hover */}
            <motion.div 
              className="flex items-center ml-2"
              initial={false}
              animate={{ width: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 flex items-center justify-center rounded border border-gray-300 text-gray-600"
              >
                <FiMinus size={14} />
              </motion.button>
              <span className="w-8 text-center font-medium">1</span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 flex items-center justify-center rounded border border-gray-300 text-gray-600"
              >
                <FiPlus size={14} />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Stock indicator */}
      <div className="absolute bottom-3 left-5 flex items-center">
        <div className={`w-2 h-2 rounded-full mr-1.5 ${
          product.stock > 10 ? 'bg-green-500' : product.stock > 0 ? 'bg-amber-500' : 'bg-red-500'
        }`}></div>
        <span className="text-xs text-gray-500">
          {product.stock > 10 ? 'En stock' : product.stock > 0 ? 'Stock limité' : 'Épuisé'}
        </span>
      </div>
    </motion.div>
  );
};

export default Products;
