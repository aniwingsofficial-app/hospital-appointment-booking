import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Mail, Phone, MapPin, Globe, MessageSquare, Info, Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo" style={{ marginBottom: '1.5rem' }}>
              <HeartPulse size={32} />
              <span>VitaCare</span>
            </div>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Leading the way in medical excellence. We provide premium healthcare 
              services focused on patient comfort and recovery.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" className="nav-link"><Globe size={20} /></a>
              <a href="#" className="nav-link"><Mail size={20} /></a>
              <a href="#" className="nav-link"><MessageSquare size={20} /></a>
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--muted-foreground)', fontSize: '0.9rem' }}>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/doctors">Our Team</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Contact Info</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--muted-foreground)', fontSize: '0.9rem' }}>
              <li style={{ display: 'flex', gap: '0.75rem' }}><MapPin size={18} /> 12, Anna Salai, Thousand Lights, Chennai, TN 600006</li>
              <li style={{ display: 'flex', gap: '0.75rem' }}><Phone size={18} /> +91 (044) 2234-5678</li>
              <li style={{ display: 'flex', gap: '0.75rem' }}><Mail size={18} /> help@vitacare.in</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Newsletter</h4>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem', marginBottom: '1rem' }}>
              Subscribe to get latest health tips and news.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="email" 
                placeholder="Email" 
                style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', width: '100%' }}
              />
              <button className="btn btn-primary" style={{ padding: '0.5rem' }}>Join</button>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem', textAlign: 'center', color: 'var(--muted-foreground)', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} VitaCare Hospital. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
