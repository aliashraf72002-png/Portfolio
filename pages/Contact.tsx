
import React, { useState } from 'react';
import { Profile, SocialLink } from '../types';
import { Mail, Phone, Send, CheckCircle } from 'lucide-react';

interface ContactProps {
  profile: Profile;
  socials: SocialLink[];
}

export const Contact: React.FC<ContactProps> = ({ profile, socials }) => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-24">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-black tracking-tighter">Let's Connect</h1>
        <p className="text-gray-500 max-w-xl mx-auto text-lg font-medium">Have a specific inquiry or just want to say hi? My inbox is always open.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        <div className="space-y-12">
          <div className="space-y-8">
            <h3 className="text-3xl font-black tracking-tight">Contact Details</h3>
            <div className="space-y-6">
              <a href={`mailto:${profile.email}`} className="group flex items-center gap-6 p-6 bg-white border border-gray-100 rounded-3xl hover:border-purple-200 hover:shadow-xl transition-all">
                <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase mb-1">Email</p>
                  <p className="text-lg font-bold text-gray-900">{profile.email}</p>
                </div>
              </a>
              <a href={`tel:${profile.phone}`} className="group flex items-center gap-6 p-6 bg-white border border-gray-100 rounded-3xl hover:border-purple-200 hover:shadow-xl transition-all">
                <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase mb-1">Phone</p>
                  <p className="text-lg font-bold text-gray-900">{profile.phone}</p>
                </div>
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-black tracking-tight">Socials</h3>
            <div className="flex flex-wrap gap-4">
              {socials.filter(s => s.isVisible).map(s => (
                <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="px-6 py-3 bg-gray-50 text-gray-900 font-bold rounded-xl border border-gray-100 hover:bg-gray-100 transition-colors">
                  {s.platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-[2.5rem] p-10 md:p-14 border border-gray-100">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20 animate-in fade-in zoom-in duration-500">
              <div className="p-6 bg-green-100 text-green-600 rounded-full"><CheckCircle size={48} /></div>
              <h3 className="text-3xl font-black">Message Sent!</h3>
              <p className="text-gray-500 font-medium">Thanks for reaching out. I'll get back to you as soon as possible.</p>
              <button onClick={() => setSent(false)} className="text-purple-600 font-bold hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase ml-1">Full Name</label>
                  <input required type="text" className="w-full px-6 py-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-purple-200 shadow-sm" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase ml-1">Email Address</label>
                  <input required type="email" className="w-full px-6 py-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-purple-200 shadow-sm" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">Subject</label>
                <input required type="text" className="w-full px-6 py-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-purple-200 shadow-sm" placeholder="Project Discussion" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">Your Message</label>
                <textarea required rows={5} className="w-full px-6 py-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-purple-200 shadow-sm resize-none" placeholder="Tell me about your project..."></textarea>
              </div>
              <button type="submit" className="w-full py-5 bg-purple-600 text-white font-bold rounded-2xl shadow-xl shadow-purple-200 hover:bg-purple-700 transition-all flex items-center justify-center gap-3">
                <Send size={20} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
