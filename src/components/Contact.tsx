import React, { useState } from 'react';
import { contactData } from '../data/resume-data';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaMedium } from 'react-icons/fa';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to send message');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-slate-800">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 gradient-text">Let's Connect</h2>
        
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-blue-400">Get In Touch</h3>
            
            <div className="space-y-4 mb-8">
              <a href={`mailto:${contactData.email}`} className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors">
                <FaEnvelope className="text-xl" /> {contactData.email}
              </a>
              <a href={`tel:${contactData.phone}`} className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors">
                <FaPhone className="text-xl" /> {contactData.phone}
              </a>
              <div className="flex items-center gap-3 text-slate-300">
                <FaMapMarkerAlt className="text-xl" /> {contactData.location}
              </div>
              <div className="flex items-center gap-3 text-green-400">
                <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
                {contactData.availability}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-slate-400">Open to opportunities in:</p>
              <ul className="text-slate-300 space-y-1 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">▸</span>
                  AI/ML Engineering & Architecture
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">▸</span>
                  DevSecOps & Cloud Security
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">▸</span>
                  Java/Spring Boot Modernization
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">▸</span>
                  Technical Leadership & Mentoring
                </li>
              </ul>
            </div>

            <div className="flex gap-4 mt-8">
              <a href={contactData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg transition-colors">
                <FaLinkedin />
              </a>
              <a href={contactData.socials.github} target="_blank" rel="noopener noreferrer" className="bg-gray-700 hover:bg-gray-600 p-3 rounded-lg transition-colors">
                <FaGithub />
              </a>
              <a href={contactData.socials.medium} target="_blank" rel="noopener noreferrer" className="bg-green-700 hover:bg-green-600 p-3 rounded-lg transition-colors">
                <FaMedium />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-700 p-6 rounded-lg">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block text-slate-300 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="email" className="block text-slate-300 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-slate-300 mb-2">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                  isSubmitting
                    ? 'bg-slate-600 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 transform hover:scale-105'
                }`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
              
              {submitStatus === 'success' && (
                <p className="text-green-400 mt-3 text-center">Message sent successfully!</p>
              )}
              {submitStatus === 'error' && (
                <p className="text-red-400 mt-3 text-center">Error sending message. Please try again.</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
