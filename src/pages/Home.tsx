import { Link } from 'react-router-dom';
import { Leaf, ShieldCheck, Sprout } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { FadeInSection } from '../components/FadeInSection';
import heroImage from '../assets/images/herbal_medicine_hero_1782398826283.jpg';

export default function Home() {
  return (
    <div className="flex flex-col animate-in fade-in duration-500">
      <Helmet>
        <title>Home | Herbal Medicine - Natural Healing for a Better Life</title>
        <meta name="description" content="Discover trusted herbal remedies made from 100% natural, organic ingredients to support your wellness journey." />
        <meta name="keywords" content="herbal medicine, natural healing, organic herbs, wellness remedies" />
        <link rel="canonical" href="https://dummy-one-brown.vercel.app/" />
      </Helmet>
      {/* Hero Section */}
      <FadeInSection className="bg-green-50 py-20 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12 relative z-10">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold text-green-900 tracking-tight mb-6">
              Natural Healing for a <span className="text-green-600">Better Life</span>
            </h1>
            <p className="text-lg md:text-xl text-green-800/80 mb-10 max-w-xl mx-auto md:mx-0">
              Discover trusted herbal remedies made from 100% natural, organic ingredients to support your wellness journey. Experience the pure essence of nature.
            </p>
            <Link
              to="/products"
              className="inline-block bg-green-700 hover:bg-green-800 text-white font-medium px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore Our Products
            </Link>
          </div>
          <div className="flex-1 w-full max-w-lg relative">
            <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
               <img 
                 src={heroImage} 
                 alt="Fresh herbs and natural remedies in a bright setting" 
                 loading="eager"
                 className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-tr from-green-900/20 to-transparent pointer-events-none"></div>
            </div>
            {/* Decorative blob behind image */}
            <div className="absolute -inset-4 bg-green-200/50 rounded-full blur-3xl -z-10 opacity-60 animate-pulse"></div>
          </div>
        </div>
        {/* Background decorative elements */}
        <div className="absolute top-10 left-10 text-green-200/50 -rotate-12 blur-sm">
          <Sprout size={120} strokeWidth={1} />
        </div>
        <div className="absolute bottom-10 right-10 text-green-200/50 rotate-12 blur-sm">
          <Leaf size={160} strokeWidth={1} />
        </div>
      </FadeInSection>

      {/* Why Choose Us Section */}
      <FadeInSection className="py-20 px-4 flex-grow bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-green-900">Why Choose Us?</h2>
            <div className="w-24 h-1 bg-green-500 mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center p-6 rounded-2xl bg-green-50 hover:bg-green-100 transition-colors duration-300">
              <div className="bg-green-200 p-4 rounded-full text-green-700 mb-6">
                <Sprout size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-green-900">100% Natural</h3>
              <p className="text-slate-600">Sourced directly from nature with zero synthetic additives.</p>
            </div>

            <div className="flex flex-col items-center p-6 rounded-2xl bg-green-50 hover:bg-green-100 transition-colors duration-300">
              <div className="bg-green-200 p-4 rounded-full text-green-700 mb-6">
                <Leaf size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-green-900">Organic Ingredients</h3>
              <p className="text-slate-600">Grown without harmful pesticides, honoring the earth and your body.</p>
            </div>

            <div className="flex flex-col items-center p-6 rounded-2xl bg-green-50 hover:bg-green-100 transition-colors duration-300">
              <div className="bg-green-200 p-4 rounded-full text-green-700 mb-6">
                <ShieldCheck size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-green-900">Trusted Quality</h3>
              <p className="text-slate-600">Rigorously tested to ensure you receive the safest, most effective herbs.</p>
            </div>
          </div>
        </div>
      </FadeInSection>
    </div>
  );
}
