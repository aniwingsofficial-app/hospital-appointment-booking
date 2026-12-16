import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Clock, Award, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <main>
      <section className="hero">
        <div className="hero-bg" />
        <div className="container">
          <div style={{ maxWidth: '650px' }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Compassionate Care, Global Excellence
              </span>
              <h1 style={{ fontSize: '4.5rem', lineHeight: 1.1, margin: '1rem 0 2rem' }}>
                Your Health, Our <span className="gradient-text">Commitment.</span>
              </h1>
              <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)', marginBottom: '2.5rem' }}>
                Combining advanced technology with personal attention to provide 
                exceptionally high-quality healthcare for you and your family.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/booking" className="btn btn-primary">
                  Book Appointment <ArrowRight size={18} />
                </Link>
                <Link to="/services" className="btn btn-secondary">
                  Our Services
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="stats-grid" style={{ marginBottom: 0 }}>
            {[
              { icon: Users, label: 'Happy Patients', value: '25K+' },
              { icon: ShieldCheck, label: 'Trust Rating', value: '99%' },
              { icon: Award, label: 'Awards Won', value: '12' },
              { icon: Clock, label: 'Years Experience', value: '15' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="stat-card" 
                style={{ textAlign: 'center' }}
              >
                <stat.icon size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '2rem' }}>{stat.value}</h3>
                <p style={{ color: 'var(--muted-foreground)' }}>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: 'var(--accent)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Experience the Future of Healthcare</h2>
              <p style={{ color: 'var(--muted-foreground)', marginBottom: '2rem' }}>
                At VitaCare, we don't just treat symptoms; we care for people. Our 
                holistic approach ensures you get the best medical attention 
                tailored to your unique needs.
              </p>
              <div className="feature-item">
                <div className="feature-icon-wrapper"><ShieldCheck size={20} /></div>
                <div>
                  <h4 style={{ marginBottom: '0.25rem' }}>Certified Specialists</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>Over 150+ board-certified doctors in various medical fields.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon-wrapper"><Clock size={20} /></div>
                <div>
                  <h4 style={{ marginBottom: '0.25rem' }}>24/7 Availability</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>Emergency care and consultation available round the clock.</p>
                </div>
              </div>
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{ width: '100%', height: '500px', background: 'var(--muted)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" alt="Hospital" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
