import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Calendar, Clock, MapPin } from 'lucide-react';

const BookingPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-content">
      <section className="section-padding">
        <div className="container">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div 
                key="form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="booking-container glass"
              >
                <div className="booking-info">
                  <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'white' }}>Book Appointment</h2>
                  <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2.5rem' }}>
                    Take the first step towards better health. Our specialists are 
                    ready to provide you with the care you deserve.
                  </p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <Calendar size={20} />
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>Mon - Sat</div>
                        <div style={{ fontWeight: 700 }}>8:00 AM - 8:00 PM</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <MapPin size={20} />
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>Location</div>
                        <div style={{ fontWeight: 700 }}>Anna Salai, Chennai, TN</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="booking-form">
                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label>Full Name</label>
                      <input type="text" placeholder="Ram Kumar" required />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input type="email" placeholder="ram@example.com" required />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group">
                        <label>Department</label>
                        <select required>
                          <option value="">Select</option>
                          <option>Cardiology</option>
                          <option>Neurology</option>
                          <option>Pediatrics</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Preferred Date</label>
                        <input type="date" required />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Message (Optional)</label>
                      <textarea rows="3" placeholder="Symptoms or questions..."></textarea>
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                      Schedule Visit
                    </button>
                  </form>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', padding: '4rem', background: 'var(--card)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}
              >
                <div style={{ width: '80px', height: '80px', background: 'var(--secondary)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                  <CheckCircle size={40} />
                </div>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Booking Successful!</h2>
                <p style={{ color: 'var(--muted-foreground)', marginBottom: '2rem' }}>
                  We've received your appointment request. One of our team members 
                  will call you soon to confirm the time.
                </p>
                <button onClick={() => setSubmitted(false)} className="btn btn-primary">
                  Book Another
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

export default BookingPage;
