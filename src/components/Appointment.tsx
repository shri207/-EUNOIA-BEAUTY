import { motion } from 'motion/react';
import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, Sparkles, MessageSquare } from 'lucide-react';

export default function Appointment() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Hair Studio',
    date: '',
    time: '',
    messageText: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, phone, email, service, date, time, messageText } = formData;
    
    const message = `Hello, I would like to book an appointment.

Name: ${name}
Phone: ${phone}
Email: ${email}
Service: ${service}
Date: ${date}
Time: ${time}
Message: ${messageText}

Please confirm my appointment.`;

    window.open(
      `https://wa.me/96565763661?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section className="py-32 relative" id="appointment">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8"
        >
          <div>
            <h2 className="text-[10px] tracking-[0.3em] text-blue-400 uppercase mb-4">Instant Booking</h2>
            <h3 className="text-4xl md:text-5xl font-light mb-4">
              Book Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-white">Experience</span>
            </h3>
            <p className="text-slate-400 text-sm font-light max-w-md leading-relaxed">
              Ready to transform? Secure your spot with our beauty experts today. We'll confirm your appointment via WhatsApp.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-6 flex items-start gap-5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <h4 className="font-light text-base tracking-wide mb-1">Direct Booking</h4>
              <p className="text-[11px] text-slate-400 font-light leading-relaxed">
                Filling this form will open a direct WhatsApp chat with our reception team with all your details pre-filled.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <form onSubmit={handleSubmit} className="bg-gradient-to-br from-indigo-600/20 to-transparent backdrop-blur-2xl border border-white/20 p-8 rounded-[3rem] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 blur-3xl pointer-events-none" />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 flex items-center gap-1.5"><User className="w-3 h-3" /> Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors" placeholder="Jane Doe" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 flex items-center gap-1.5"><Phone className="w-3 h-3" /> Phone</label>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors" placeholder="+965 1234 5678" />
              </div>
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 flex items-center gap-1.5"><Mail className="w-3 h-3" /> Email</label>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors" placeholder="jane@example.com" />
              </div>
              
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 flex items-center gap-1.5"><Sparkles className="w-3 h-3" /> Service</label>
                <select name="service" value={formData.service} onChange={handleChange} className="w-full h-11 bg-black/50 backdrop-blur-md border border-white/10 rounded-xl px-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors appearance-none">
                  <option>Hair Studio</option>
                  <option>Nail Bar</option>
                  <option>Beauty Treatments</option>
                  <option>Relaxation</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 flex items-center gap-1.5"><Calendar className="w-3 h-3" /> Date</label>
                <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors" style={{ colorScheme: 'dark' }} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 flex items-center gap-1.5"><Clock className="w-3 h-3" /> Time</label>
                <input required type="time" name="time" value={formData.time} onChange={handleChange} className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors" style={{ colorScheme: 'dark' }} />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500">Message (Optional)</label>
                <textarea name="messageText" value={formData.messageText} onChange={handleChange} rows={2} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors resize-none" placeholder="Any special requests..." />
              </div>
            </div>

            <button type="submit" className="relative z-10 w-full h-12 mt-6 bg-blue-500 hover:bg-blue-400 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2">
              Generate WhatsApp
              <MessageSquare className="w-4 h-4" />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
