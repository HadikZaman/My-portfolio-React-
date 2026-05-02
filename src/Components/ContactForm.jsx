import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill all fields.');
      return;
    }
    setStatus('Sending...');
    // Simulate API Call
    setTimeout(() => {
      setStatus('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-white text-dark">
      <div className="mb-3">
        <label className="form-label fw-bold">Name</label>
        <input 
          type="text" 
          className="form-control" 
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required 
        />
      </div>
      <div className="mb-3">
        <label className="form-label fw-bold">Email</label>
        <input 
          type="email" 
          className="form-control" 
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          required 
        />
      </div>
      <div className="mb-3">
        <label className="form-label fw-bold">Message</label>
        <textarea 
          className="form-control" 
          rows="4" 
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          required
        ></textarea>
      </div>
      <button type="submit" className="btn btn-primary w-100 py-2">Send Message</button>
      {status && <div className={`mt-3 alert ${status.includes('success') ? 'alert-success' : 'alert-info'}`}>{status}</div>}
    </form>
  );
}