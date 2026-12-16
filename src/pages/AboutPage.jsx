import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart, Eye, Users } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="page-content">
      <section className="section-padding" style={{ background: 'var(--muted)' }}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <h1 style={{ fontSize: '3.5rem' }}>About <span className="gradient-text">VitaCare</span></h1>
            <p style={{ color: 'var(--muted-foreground)', maxWidth: '700px', margin: '0 auto' }}>
              We have been providing high-quality medical services for over 15 years, 
              becoming a trusted pillar within our community.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', height: '400px' }}>
              <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800" alt="About" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Our Story and Philosophy</h2>
              <p style={{ color: 'var(--muted-foreground)', marginBottom: '1rem' }}>
                VitaCare Hospital was founded with a single mission: to make advanced 
                medical care accessible and patient-centric. We believe that healing 
                happens best in an environment of trust and compassion.
              </p>
              <p style={{ color: 'var(--muted-foreground)' }}>
                Over the years, we've integrated state-of-the-art diagnostic tools 
                with a team of dedicated professionals who treat every patient like family.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: 'var(--accent)' }}>
        <div className="container">
          <div className="services-grid">
            {[
              { icon: Target, title: 'Our Mission', text: 'To provide world-class medical care that is compassionate and affordable.' },
              { icon: Heart, title: 'Our Values', text: 'Integrity, excellence, and patient-first approach in everything we do.' },
              { icon: Eye, title: 'Our Vision', text: 'To be the leading healthcare provider recognized for clinical innovation.' },
              { icon: Users, title: 'Community', text: 'Actively participating in local health programs and supportive initiatives.' },
            ].map((item, i) => (
              <div key={i} className="service-card" style={{ textAlign: 'center' }}>
                <div className="service-icon" style={{ margin: '0 auto 1.5rem' }}>
                  <item.icon size={24} />
                </div>
                <h3>{item.title}</h3>
                <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem', marginTop: '1rem' }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
