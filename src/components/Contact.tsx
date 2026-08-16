import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Linkedin, Github } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeInUp} className="mb-12 text-center">
            <span className="text-sm font-medium text-blue-400 tracking-widest uppercase">
              06 — Contact
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white mt-2">
              Let's Connect
            </h2>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">
              Have a project in mind or just want to say hello? I'd love to hear from you.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-6">
            {/* Contact info */}
            <motion.div variants={fadeInUp} className="md:col-span-2 space-y-4">
              {[
                { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
                { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
                { icon: MapPin, label: 'Location', value: profile.location, href: null },
                { icon: Github, label: 'GitHub', value: 'AbhiramSomalanka351', href: profile.github },
                { icon: Linkedin, label: 'LinkedIn', value: 'abhiramsomalanka-ml', href: profile.linkedin },
              ].map((item) => {
                const content = (
                  <div className="flex items-center gap-4 p-5 bg-slate-900/50 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-blue-500/30 transition-all duration-300 group">
                    <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 group-hover:scale-110 transition-transform">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">{item.label}</p>
                      <p className="text-white text-sm font-medium mt-0.5 break-all">{item.value}</p>
                    </div>
                  </div>
                );
                return item.href ? (
                  <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </motion.div>

            {/* Form */}
            <motion.form
              variants={fadeInUp}
              onSubmit={handleSubmit}
              className="md:col-span-3 p-8 bg-slate-900/50 border border-white/10 rounded-2xl backdrop-blur-sm space-y-5"
            >
              <div>
                <label className="block text-sm text-slate-400 mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-slate-500 outline-none transition-all duration-200 ${
                    focused === 'name'
                      ? 'border-blue-500/50 bg-blue-500/5'
                      : 'border-white/10'
                  }`}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-slate-500 outline-none transition-all duration-200 ${
                    focused === 'email'
                      ? 'border-blue-500/50 bg-blue-500/5'
                      : 'border-white/10'
                  }`}
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-slate-500 outline-none transition-all duration-200 resize-none ${
                    focused === 'message'
                      ? 'border-blue-500/50 bg-blue-500/5'
                      : 'border-white/10'
                  }`}
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={sent}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium text-white bg-gradient-to-r from-blue-500 to-violet-500 rounded-xl hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 hover:scale-[1.02] disabled:opacity-70"
              >
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.span
                      key="sent"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      Message Sent!
                    </motion.span>
                  ) : (
                    <motion.span
                      key="send"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
