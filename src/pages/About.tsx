import { Leaf } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FadeInSection } from '../components/FadeInSection';

export default function About() {
  return (
    <FadeInSection className="max-w-4xl mx-auto px-4 py-16">
      <Helmet>
        <title>About Us | Herbal Medicine</title>
        <meta name="description" content="Learn about our mission to promote natural wellness through high-quality herbal products inspired by traditional healing." />
        <meta name="keywords" content="about herbal medicine, our story, organic herbs, traditional healing" />
        <link rel="canonical" href="https://dummy-one-brown.vercel.app/about" />
      </Helmet>
      <div className="bg-white rounded-3xl p-8 md:p-16 shadow-xl shadow-green-900/5 border border-green-50 relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-bl-full -z-10 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-50 rounded-tr-full -z-10 opacity-50"></div>

        <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-8">
          <Leaf className="text-green-600 w-10 h-10" />
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-green-900 mb-6 font-serif">
          Our Story
        </h1>
        
        <div className="space-y-6 text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
          <p>
            Welcome to <strong className="text-green-800">Herbal Medicine</strong>. We are a passionate community 
            dedicated to providing high-quality <Link to="/products" className="text-green-700 hover:underline">herbal products</Link> inspired by traditional healing practices.
          </p>
          <p>
            Founded on the belief that nature holds the key to optimal well-being, our mission is to 
            promote natural wellness for everyone. We carefully source our ingredients from organic 
            farms that prioritize sustainability and earth-friendly practices.
          </p>
          <p>
            Every remedy we craft is a blend of ancestral wisdom and modern quality standards. 
            Whether you are looking to boost your immunity, find calm, or support natural digestion, 
            we are here to support your holistic journey.
          </p>
        </div>

        <div className="mt-12 pt-12 border-t border-green-100 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-green-700 mb-2">10+</div>
            <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-700 mb-2">50k</div>
            <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">Happy Customers</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-700 mb-2">100%</div>
            <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">Organic Sourced</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-700 mb-2">24h</div>
            <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">Customer Support</div>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}
