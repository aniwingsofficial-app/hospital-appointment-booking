import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Mail, MessageSquare } from 'lucide-react';

const DoctorsPage = () => {
  const doctors = [
    { name: 'Dr. Arul Selvan', role: 'Head of Cardiology', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400' },
    { name: 'Dr. Meenakshi Ram', role: 'Senior Neurologist', img: 'https://images.unsplash.com/photo-1559839734-2b71f153673f?auto=format&fit=crop&q=80&w=400' },
    { name: 'Dr. Rajesh Kumar', role: 'Chief Surgeon', img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400' },
    { name: 'Dr. Kavitha Sankar', role: 'Consultant Pediatrician', img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400' },
    { name: 'Dr. Vijay Raghavan', role: 'Dental Surgeon', img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400' },
    { name: 'Dr. Priya Mani', role: 'Mental Health Lead', img: 'https://images.unsplash.com/photo-1527613462330-14e3860213d2?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <div className="page-content">
      <section className="section-padding" style={{ background: 'var(--muted)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3.5rem' }}>Meet Our <span className="gradient-text">Experts</span></h1>
          <p style={{ color: 'var(--muted-foreground)', maxWidth: '700px', margin: '0 auto' }}>
            Our team consists of highly qualified and experienced medical 
            professionals dedicated to your well-being.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="team-grid">
            {doctors.map((doc, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="team-card"
              >
                <div className="team-image">
                  <img src={doc.img} alt={doc.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-xl)' }} />
                </div>
                <h3 style={{ marginBottom: '0.25rem' }}>{doc.name}</h3>
                <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem', marginBottom: '1rem' }}>{doc.role}</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <Globe size={18} className="nav-link" />
                  <Mail size={18} className="nav-link" />
                  <MessageSquare size={18} className="nav-link" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DoctorsPage;
