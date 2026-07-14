import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { portfolioData } from '../data/data';
import { fadeIn, staggerContainer } from '../animations/variants';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const { email, phone, location } = portfolioData.contact;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(false);

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceID || !templateID || !publicKey) {
      console.warn("EmailJS credentials are missing. Check your .env file.");
      setError(true);
      setLoading(false);
      return;
    }

    emailjs.sendForm(serviceID, templateID, formRef.current, publicKey)
      .then((result) => {
          setLoading(false);
          setSuccess(true);
          formRef.current.reset();
          setTimeout(() => setSuccess(false), 5000);
      }, (error) => {
          console.error(error.text);
          setLoading(false);
          setError(true);
      });
  };

  const ContactInfo = ({ icon: Icon, title, value }) => (
    <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xl shrink-0">
        <Icon />
      </div>
      <div>
        <h4 className="text-sm font-semibold text-text/60 uppercase tracking-wider mb-1">{title}</h4>
        <p className="text-lg font-medium text-text">{value}</p>
      </div>
    </div>
  );

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          variants={staggerContainer(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeIn("up", "tween", 0.1, 0.5)} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-sora mb-4">
              Get In <span className="text-primary">Touch</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
            <p className="mt-6 text-text/70 max-w-2xl mx-auto">
              I'm currently available for a frontend developer or MERN stack internship. 
              If you have an opportunity or just want to say hi, feel free to reach out!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <motion.div 
              variants={fadeIn("right", "tween", 0.2, 0.5)}
              className="md:col-span-2 space-y-6"
            >
              <h3 className="text-2xl font-bold font-sora text-text mb-6">Contact Information</h3>
              <div className="glass p-6 rounded-2xl flex flex-col gap-2">
                <ContactInfo icon={FiMail} title="Email" value={email} />
                <ContactInfo icon={FiPhone} title="Phone" value={phone} />
                <ContactInfo icon={FiMapPin} title="Location" value={location} />
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              variants={fadeIn("left", "tween", 0.4, 0.5)}
              className="md:col-span-3"
            >
              <div className="glass p-8 md:p-10 rounded-3xl">
                <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-text/80 ml-1">Your Name</label>
                      <input 
                        type="text" 
                        name="name" 
                        required 
                        className="bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-text/80 ml-1">Your Email</label>
                      <input 
                        type="email" 
                        name="email" 
                        required 
                        className="bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-text/80 ml-1">Subject</label>
                    <input 
                      type="text" 
                      name="subject" 
                      required 
                      className="bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors"
                      placeholder="Opportunity / Hello"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-text/80 ml-1">Message</label>
                    <textarea 
                      name="message" 
                      required 
                      rows="5"
                      className="bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors resize-none"
                      placeholder="I'd like to talk about..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="mt-2 w-full md:w-auto px-8 py-4 bg-primary hover:bg-secondary text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 self-start"
                  >
                    {loading ? (
                      <span className="animate-pulse">Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <FiSend />
                      </>
                    )}
                  </button>

                  {success && <p className="text-green-400 text-sm mt-2">Message sent successfully!</p>}
                  {error && <p className="text-red-400 text-sm mt-2">Something went wrong. Please try again.</p>}
                </form>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
