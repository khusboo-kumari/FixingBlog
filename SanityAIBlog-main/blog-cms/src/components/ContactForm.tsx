'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import emailjs from '@emailjs/browser';
import { EmailJSConfig } from '@/lib/emailjs';

export default function ContactForm({ onClose }: { onClose: () => void }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Initialize EmailJS directly
      emailjs.init(EmailJSConfig.PUBLIC_KEY);
      
      console.log('Sending email with:', {
        service: EmailJSConfig.SERVICE_ID,
        template: EmailJSConfig.TEMPLATE_ID
      });
      
      // Format the message in the desired template
      const formattedMessage = `Name: ${formData.name}
Email: ${formData.email}
Phone Number: ${formData.phone}
What can we help you with?: ${formData.message}`;
      
      // Send email directly using EmailJS
      const result = await emailjs.send(
        EmailJSConfig.SERVICE_ID,
        EmailJSConfig.TEMPLATE_ID,
        {
          message: formattedMessage,
          from_name: formData.name,
          from_email: formData.email,
          from_phone: formData.phone,
          reply_to: formData.email,
          to_name: 'Blog Admin',
          to_email: EmailJSConfig.RECIPIENT_EMAIL
        }
      );

      console.log('EmailJS Success:', result.text);
      
      // Show success toast notification
      toast.success("Message sent successfully! ✨", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      
      setSubmitStatus('success');
      
      // Reset form fields
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
      
      // Close modal after a short delay
      setTimeout(() => {
        onClose();
        setSubmitStatus('idle');
      }, 2000);
      
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
      toast.error("Failed to send message. Please try again.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="bg-[#f5f0e6] w-full max-w-lg rounded-3xl p-8 relative shadow-2xl"
        >
          {/* Decorative elements */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#e6d5c3]/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#d4b594]/30 rounded-full blur-3xl"></div>

          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-[#8b572a] hover:text-[#6b4321] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-[#8b572a] mb-3">
              Get in Touch
            </h2>
            <p className="text-[#6b4321] text-lg">
              We'd love to hear from you! Drop us a message below ✨
            </p>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <input
                type="text"
                required
                className="w-full px-6 py-4 bg-white border-2 border-[#d4b594] rounded-xl focus:border-[#8b572a] outline-none transition duration-300 peer text-gray-900 placeholder-gray-500"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
              <label className="absolute left-4 -top-3 bg-[#f5f0e6] px-2 text-sm text-[#8b572a] transition-all duration-300">
                Your Name
              </label>
            </div>

            <div className="relative">
              <input
                type="email"
                required
                className="w-full px-6 py-4 bg-white border-2 border-[#d4b594] rounded-xl focus:border-[#8b572a] outline-none transition duration-300 peer text-gray-900 placeholder-gray-500"
                placeholder="Your email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              />
              <label className="absolute left-4 -top-3 bg-[#f5f0e6] px-2 text-sm text-[#8b572a] transition-all duration-300">
                Your Email
              </label>
            </div>

            <div className="relative">
              <input
                type="tel"
                required
                className="w-full px-6 py-4 bg-white border-2 border-[#d4b594] rounded-xl focus:border-[#8b572a] outline-none transition duration-300 peer text-gray-900 placeholder-gray-500"
                placeholder="Your phone number"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              />
              <label className="absolute left-4 -top-3 bg-[#f5f0e6] px-2 text-sm text-[#8b572a] transition-all duration-300">
                Your Phone
              </label>
            </div>

            <div className="relative">
              <textarea
                required
                rows={4}
                className="w-full px-6 py-4 bg-white border-2 border-[#d4b594] rounded-xl focus:border-[#8b572a] outline-none transition duration-300 resize-none peer text-gray-900 placeholder-gray-500"
                placeholder="Your message"
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              />
              <label className="absolute left-4 -top-3 bg-[#f5f0e6] px-2 text-sm text-[#8b572a] transition-all duration-300">
                Your Message
              </label>
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-4 px-6 rounded-xl text-white font-medium transition-all duration-300 relative overflow-hidden shadow-xl
                ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-[#8b572a] to-[#d4b594] hover:from-[#6b4321] hover:to-[#b39578]'}
              `}
            >
              <span className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300
                ${isSubmitting ? 'opacity-100' : 'opacity-0'}`}
              >
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </span>
              <span className={`flex items-center justify-center gap-2 transition-opacity duration-300 ${isSubmitting ? 'opacity-0' : 'opacity-100'}`}>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Send Message
              </span>
            </motion.button>
          </form>

          {submitStatus !== 'idle' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`mt-6 p-4 rounded-xl text-center ${
                submitStatus === 'success' 
                  ? 'bg-[#e6d5c3] text-[#8b572a] border-2 border-[#d4b594]' 
                  : 'bg-red-50 text-red-800 border-2 border-red-200'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                {submitStatus === 'success' ? (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Message sent successfully! ✨
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Oops! Failed to send message. Please try again.
                  </>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </>
  );
} 