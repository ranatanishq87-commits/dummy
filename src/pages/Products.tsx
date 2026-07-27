import { ShoppingBag, Star, Filter } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import { FadeInSection } from '../components/FadeInSection';
import aloeVeraImg from '../assets/images/aloe_vera_juice_1782314116965.jpg';
import neemCapsulesImg from '../assets/images/neem_capsules_1782314131423.jpg';
import ashwagandhaImg from '../assets/images/ashwagandha_powder_1782314260911.jpg';
import turmericImg from '../assets/images/turmeric_supplements_1782402789633.jpg';
import lavenderImg from '../assets/images/lavender_essential_oil_1782402810286.jpg';
import reishiImg from '../assets/images/reishi_mushroom_powder_1782403323785.jpg';
import peppermintImg from '../assets/images/peppermint_essential_oil_1782403340527.jpg';
import echinaceaImg from '../assets/images/echinacea_tincture_1782403355939.jpg';

const productsList = [
  {
    id: 1,
    name: 'Organic Herbal Tea Blend',
    description: 'Boost your immunity naturally with our signature blend of holy basil, ginger, and turmeric.',
    price: '$14.99',
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    name: 'Neem Extract Capsules',
    description: 'Supports clear, healthy skin and provides a rich source of antioxidants for overall wellness.',
    price: '$22.50',
    category: 'Supplements',
    image: neemCapsulesImg
  },
  {
    id: 3,
    name: 'Pure Aloe Vera Juice',
    description: 'Cold-pressed aloe vera juice that improves digestion and maintains internal balance and wellness.',
    price: '$18.00',
    category: 'Liquids',
    image: aloeVeraImg
  },
  {
    id: 4,
    name: 'Ashwagandha Root Powder',
    description: 'An ancient adaptogen that reduces stress, promotes calm, and supports healthy energy levels.',
    price: '$24.99',
    category: 'Powders',
    image: ashwagandhaImg
  },
  {
    id: 5,
    name: 'Turmeric Curcumin Complex',
    description: 'High-potency turmeric capsules to reduce inflammation and support joint and brain health.',
    price: '$19.99',
    category: 'Supplements',
    image: turmericImg
  },
  {
    id: 6,
    name: 'Lavender Essential Oil',
    description: '100% pure therapeutic grade lavender oil for relaxation, sleep, and skin soothing.',
    price: '$16.50',
    category: 'Oils',
    image: lavenderImg
  },
  {
    id: 7,
    name: 'Reishi Mushroom Powder',
    description: 'Organic adaptogenic mushroom powder to boost immune function and promote longevity.',
    price: '$28.00',
    category: 'Powders',
    image: reishiImg
  },
  {
    id: 8,
    name: 'Peppermint Essential Oil',
    description: 'Invigorating pure peppermint oil to clear the mind, ease tension, and support digestion.',
    price: '$14.00',
    category: 'Oils',
    image: peppermintImg
  },
  {
    id: 9,
    name: 'Echinacea Tincture',
    description: 'Potent liquid extract to stimulate the immune system and ward off seasonal ailments.',
    price: '$21.50',
    category: 'Liquids',
    image: echinaceaImg
  }
];

const categories = ['All', 'Tea', 'Supplements', 'Liquids', 'Powders', 'Oils'];

export default function Products() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [addedMessage, setAddedMessage] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return productsList;
    return productsList.filter(product => product.category === activeCategory);
  }, [activeCategory]);

  const handleAddToCart = (productName: string) => {
    setAddedMessage(`Added ${productName} to cart!`);
    setTimeout(() => setAddedMessage(null), 3000);
  };

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": productsList.map((product, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Product",
        "name": product.name,
        "description": product.description,
        "image": product.image,
        "offers": {
          "@type": "Offer",
          "priceCurrency": "USD",
          "price": product.price.replace('$', ''),
          "availability": "https://schema.org/InStock"
        }
      }
    }))
  };

  return (
    <FadeInSection className="max-w-7xl mx-auto px-4 py-12">
      <Helmet>
        <title>Products | Herbal Medicine</title>
        <meta name="description" content="Explore our range of naturally sourced, premium herbal remedies designed to balance and restore your body." />
        <meta name="keywords" content="herbal products, natural remedies, organic tea, ashwagandha, neem supplements" />
        <link rel="canonical" href="https://dummy-one-brown.vercel.app/products" />
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup)}
        </script>
      </Helmet>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-bold text-green-900 mb-4">Our Products</h1>
        <p className="text-lg text-green-700 max-w-2xl mx-auto mb-8">
          Explore our range of naturally sourced, premium herbal remedies designed to balance and restore your body.
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category 
                  ? 'bg-green-700 text-white shadow-md transform scale-105' 
                  : 'bg-green-50 text-green-800 hover:bg-green-100 border border-green-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {addedMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 bg-green-800 text-white px-6 py-4 rounded-2xl shadow-2xl z-50 flex items-center space-x-3"
          >
            <div className="bg-green-700 p-1.5 rounded-full">
              <ShoppingBag size={18} />
            </div>
            <span className="font-medium">{addedMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        layout
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={product.id}
              className="bg-white border text-left border-green-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-300 flex flex-col group"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
            <div className="h-48 bg-green-50 relative overflow-hidden flex items-center justify-center group-hover:bg-green-100 transition-colors">
              <img 
                src={product.image} 
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-green-800 shadow-sm">
                {product.category}
              </div>
            </div>
            
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex items-center space-x-1 text-yellow-500 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-6 flex-grow">{product.description}</p>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="text-2xl font-bold text-green-800">{product.price}</span>
                <button 
                  onClick={() => handleAddToCart(product.name)}
                  className={`p-3 rounded-full bg-green-600 text-white transition-all duration-300 overflow-hidden flex items-center justify-center ${hoveredId === product.id ? 'bg-green-700 w-full ml-4 shadow-md' : 'hover:bg-green-700 shadow-sm'}`}>
                  <AnimatePresence mode="wait">
                    {hoveredId === product.id ? (
                      <motion.span 
                        key="text"
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className="flex items-center space-x-2 text-sm font-medium"
                      >
                        <ShoppingBag size={16} />
                        <span className="whitespace-nowrap">Add to Cart</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="icon"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                      >
                        <ShoppingBag size={18} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </FadeInSection>
  );
}
