import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    { icon: '💼', label: 'LinkedIn', color: 'hover:text-blue-600', url: '#' },
    { icon: '💻', label: 'GitHub', color: 'hover:text-gray-800', url: '#' }
  ];

  return (
    <section id="contact" className="py-24 px-8 bg-white/40">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16 slide-up">
          <p className="text-amber-700 font-medium tracking-wide mb-3">LET'S CONNECT</p>
          <h2 className="heading-font text-5xl font-bold text-gray-800">Get in Touch</h2>
          <p className="text-gray-600 mt-4 text-lg">
            Have a project in mind? Let's create something amazing together.
          </p>
        </div>
        
        <div className="card bg-white rounded-3xl p-12 shadow-xl border border-amber-200/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows="5"
                required
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold py-5 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] text-lg"
            >
              Send Message
            </button>
          </form>
          
          <div className="flex justify-center gap-8 mt-12 pt-10 border-t border-gray-200">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-4xl transition-all duration-300 ${social.color} hover:scale-125 opacity-70 hover:opacity-100`}
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
