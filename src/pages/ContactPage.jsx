import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="page-content">
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h1 style={{ fontSize: '3.5rem' }}>Get in <span className="gradient-text">Touch</span></h1>
            <p style={{ color: 'var(--muted-foreground)' }}>Have questions? We're here to help you 24/7.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {[
                { icon: MapPin, title: 'Visit Us', text: '12, Anna Salai, Thousand Lights, Chennai, TN 600006' },
                { icon: Phone, title: 'Call Us', text: '+91 (044) 2234-5678' },
                { icon: Mail, title: 'Email Us', text: 'help@vitacare.in' },
              ].map((item, i) => (
                <div key={i} className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', display: 'flex', gap: '1.5rem' }}>
                  <div className="service-icon" style={{ flexShrink: 0, width: '3rem', height: '3rem', marginBottom: 0 }}>
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '0.25rem' }}>{item.title}</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius-xl)' }}>
              <form>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" placeholder="Ram" />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" placeholder="Kumar" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input type="text" placeholder="How can we help?" />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea rows="5" placeholder="Your message here..."></textarea>
                </div>
                <button className="btn btn-primary" style={{ width: '100%' }}>
                  Send Message <Send size={18} style={{ marginLeft: '0.5rem' }} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section style={{ height: '450px', width: '100%', marginTop: '4rem', overflow: 'hidden' }}>
        <iframe 
          src="https://maps.google.com/maps?q=Thousand%20Lights%20Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Hospital Location"
        ></iframe>
      </section>
    </div>
  );
};

export default ContactPage;
