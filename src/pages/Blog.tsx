import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FadeInSection } from '../components/FadeInSection';
import blogImg from '../assets/images/blog_herbal_wellness_1782398870979.jpg';

const articles = [
  {
    id: 1,
    title: 'Benefits of Herbal Medicine in Modern Life',
    date: 'Oct 12, 2023',
    readTime: '4 min read',
    excerpt: 'Herbal remedies have been used for centuries to support health and wellness. In this post, we explore how ancient traditions fit perfectly into our fast-paced modern lives.',
    category: 'Wellness',
    image: blogImg
  },
  {
    id: 2,
    title: 'Top 5 Essential Herbs for Strong Immunity',
    date: 'Oct 05, 2023',
    readTime: '6 min read',
    excerpt: 'Tulsi, Ginger, Turmeric, Neem, and Ashwagandha are widely known herbs. Learn how to incorporate them daily to keep seasonal ailments at bay.',
    category: 'Immunity',
    image: blogImg
  },
  {
    id: 3,
    title: 'The Science Behind Ashwagandha: Natures Stress Reliever',
    date: 'Sep 28, 2023',
    readTime: '5 min read',
    excerpt: 'Adaptogens are amazing compounds that help the body manage stress. Discover the clinical backing behind Ashwagandha root.',
    category: 'Research',
    image: blogImg
  }
];

export default function Blog() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Helmet>
        <title>Blog | Herbal Medicine</title>
        <meta name="description" content="Insights, tips, and science-backed information on herbal living, natural immunity, and wellness." />
        <meta name="keywords" content="health blog, herbal medicine, immunity tips, ashwagandha benefits" />
        <link rel="canonical" href="https://dummy-one-brown.vercel.app/blog" />
      </Helmet>
      <FadeInSection className="text-center mb-12">
        <h1 className="text-4xl font-bold text-green-900 mb-4">Health Blog</h1>
        <p className="text-lg text-green-700">Insights, tips, and science-backed information on herbal living.</p>
      </FadeInSection>

      <div className="space-y-8">
        {articles.map((article) => (
          <FadeInSection key={article.id}>
            <article 
              className="bg-white border text-left border-green-100 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row gap-6 lg:gap-10 group"
            >
            <div className="w-full md:w-1/3 aspect-[4/3] rounded-xl overflow-hidden shrink-0">
              <img 
                src={article.image} 
                alt={article.title} 
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
            </div>
            
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex items-center text-xs font-medium text-green-600 mb-4 space-x-4">
                <span className="bg-green-100 px-3 py-1 rounded-full">{article.category}</span>
                <div className="flex items-center space-x-1 text-slate-500">
                  <Calendar size={14} />
                  <span>{article.date}</span>
                </div>
                <div className="flex items-center space-x-1 text-slate-500">
                  <Clock size={14} />
                  <span>{article.readTime}</span>
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-green-700 transition-colors cursor-pointer">
                {article.title}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {article.excerpt}
              </p>
              
              <button className="text-green-700 font-semibold flex items-center space-x-2 hover:text-green-800 transition-colors group/btn mt-auto inline-block self-start">
                <span>Read Full Article</span>
                <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </article>
          </FadeInSection>
        ))}
      </div>

      <FadeInSection className="mt-12 text-center">
        <p className="text-lg text-green-800 mb-4">Want to experience these herbs for yourself?</p>
        <Link to="/products" className="inline-block bg-green-100 text-green-800 font-semibold px-6 py-3 rounded-full hover:bg-green-200 transition-colors">
          Explore Our Products
        </Link>
      </FadeInSection>
    </div>
  );
}
