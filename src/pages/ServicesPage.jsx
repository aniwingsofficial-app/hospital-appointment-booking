import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, HeartPulse, FlaskConical, Activity, ShieldCheck, Calendar, Brain, Baby, Eye } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    { icon: Stethoscope, title: 'General Checkup', description: 'Comprehensive physical exams and health monitoring for all ages.' },
    { icon: HeartPulse, title: 'Cardiology', description: 'Advanced heart care focusing on prevention, diagnosis, and treatment.' },
    { icon: FlaskConical, title: 'Laboratory', description: 'State-of-the-art diagnostic testing with rapid, accurate results.' },
    { icon: Activity, title: 'Emergency', description: '24/7 immediate medical intervention for critical health situations.' },
    { icon: Brain, title: 'Neurology', description: 'Expert care for disorders of the nervous system and brain health.' },
    { icon: Baby, title: 'Pediatrics', description: 'Dedicated healthcare services for infants, children and adolescents.' },
    { icon: Eye, title: 'Ophthalmology', description: 'Comprehensive eye exams and advanced surgical procedures.' },
    { icon: ShieldCheck, title: 'Dental Care', description: 'Complete oral health services from routine cleaning to complex surgery.' },
    { icon: Calendar, title: 'Mental Health', description: 'Professional counseling and psychiatric support for emotional well-being.' },
  ];

  return (
    <div className="page-content">
      <section className="section-padding" style={{ background: 'var(--muted)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3.5rem' }}>Medical <span className="gradient-text">Services</span></h1>
          <p style={{ color: 'var(--muted-foreground)', maxWidth: '700px', margin: '0 auto' }}>
            We provide a comprehensive range of medical services delivered by 
            world-class experts in a state-of-the-art facility.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="services-grid">
            {services.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="service-card"
              >
                <div className="service-icon">
                  <s.icon size={24} />
                </div>
                <h3>{s.title}</h3>
                <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem', marginTop: '1rem' }}>{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
