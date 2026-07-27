import { Send, MapPin, Phone, Mail } from 'lucide-react';
import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FadeInSection } from '../components/FadeInSection';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <Helmet>
        <title>Contact Us | Herbal Medicine</title>
        <meta name="description" content="Get in touch with Herbal Medicine. We'd love to hear from you. Drop us a line or visit our therapeutic center." />
        <meta name="keywords" content="contact herbal medicine, herbal wellness center, customer support" />
        <link rel="canonical" href="https://dummy-one-brown.vercel.app/contact" />
      </Helmet>
      <FadeInSection className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">Get in Touch</h1>
        <p className="text-lg text-green-700">We'd love to hear from you. Drop us a line or visit our therapeutic center.</p>
      </FadeInSection>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start text-left">
        {/* Contact Info */}
        <FadeInSection className="bg-green-800 text-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-3xl font-medium mb-8">Contact Information</h2>
          <div className="space-y-8 text-green-50">
            <div className="flex items-start space-x-6">
              <div className="bg-green-700/50 p-3 rounded-full shrink-0">
                <MapPin className="w-6 h-6 text-green-300" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-white mb-1">Our Location</h3>
                <p className="leading-relaxed">123 Healing Trail,<br />Herbal Valley, Wellness State 90210</p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="bg-green-700/50 p-3 rounded-full shrink-0">
                <Phone className="w-6 h-6 text-green-300" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-white mb-1">Phone Number</h3>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="bg-green-700/50 p-3 rounded-full shrink-0">
                <Mail className="w-6 h-6 text-green-300" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-white mb-1">Email Address</h3>
                <p>support@herbalmedicine.bio</p>
              </div>
            </div>
          </div>
        </FadeInSection>

        {/* Contact Form */}
        <FadeInSection className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-green-50">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Send us a Message</h2>
          
          {isSubmitted ? (
            <div className="bg-green-50 text-green-800 border border-green-200 p-6 rounded-2xl flex flex-col items-center justify-center h-64 text-center animate-in zoom-in duration-300">
              <div className="bg-green-100 p-3 rounded-full mb-4">
                <Send className="w-8 h-8 text-green-600" />
              </div>
              <p className="font-semibold text-lg">Message Sent Successfully!</p>
              <p className="text-sm mt-2 opacity-80">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">Your Email</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="message">Your Message</label>
                <textarea 
                  id="message"
                  name="message"
                  required
                  placeholder="How can we help your wellness journey?"
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-4 rounded-xl shadow-md transition-colors duration-300 flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          )}
        </FadeInSection>
      </div>
    </div>
  );
}
