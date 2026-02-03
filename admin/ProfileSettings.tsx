
import React, { useState } from 'react';
import { AppState, Profile, SocialLink, CVInfo } from '../types';
import { Save, User, Link as LinkIcon, Camera, MapPin, Mail, Award, Check, FileText, Download, Trash2, Upload } from 'lucide-react';

interface ProfileSettingsProps {
  state: AppState;
  onUpdate: (updater: (prev: AppState) => AppState) => void;
  addActivity: (type: any, desc: string) => void;
}

export const ProfileSettings: React.FC<ProfileSettingsProps> = ({ state, onUpdate, addActivity }) => {
  const [formData, setFormData] = useState<Profile>(state.profile);
  const [socialData, setSocialData] = useState<SocialLink[]>(state.socials);
  const [cvData, setCvData] = useState<CVInfo>(state.cvInfo);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(prev => ({
      ...prev,
      profile: formData,
      socials: socialData,
      cvInfo: cvData
    }));
    addActivity('profile', 'Updated professional profile and CV info');
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleCVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCvData(prev => ({
        ...prev,
        fileName: file.name,
        fileSize: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
        uploadDate: Date.now()
      }));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-10 py-12 space-y-12 pb-32 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-black tracking-tighter">Profile Architect</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-2">Manage Bio & Resume</p>
        </div>
        <button onClick={handleSave} className={`flex items-center gap-3 px-10 py-4 ${saveSuccess ? 'bg-green-600' : 'bg-gray-900'} text-white rounded-2xl font-bold transition-all shadow-xl`}>
          {saveSuccess ? <Check size={20} /> : <Save size={20} />}
          {saveSuccess ? 'Profile Updated' : 'Push Profile Updates'}
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-10">
          <div className="bg-white p-12 rounded-[3.5rem] border border-gray-100 shadow-sm space-y-10">
            <h2 className="text-2xl font-black tracking-tight uppercase flex items-center gap-3">
              <User size={24} className="text-purple-600" /> Identity Details
            </h2>
            <div className="flex flex-col md:flex-row gap-12 items-start">
               <div className="relative group shrink-0">
                 <div className="w-48 h-48 rounded-full overflow-hidden border-8 border-gray-50 shadow-inner">
                   <img src={formData.avatar} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 </div>
                 <button className="absolute bottom-2 right-2 p-4 bg-gray-900 text-white rounded-[1.5rem] opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 shadow-lg">
                   <Camera size={20} />
                 </button>
               </div>
               <div className="flex-1 space-y-8 w-full">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Public Full Name</label>
                    <input type="text" className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl font-bold text-lg focus:ring-2 focus:ring-purple-200 transition-all" value={formData.fullName} onChange={e => setFormData(p => ({ ...p, fullName: e.target.value }))} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Professional Title</label>
                    <input type="text" className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl font-bold text-lg text-purple-600 focus:ring-2 focus:ring-purple-200 transition-all" value={formData.title} onChange={e => setFormData(p => ({ ...p, title: e.target.value }))} />
                  </div>
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Elevator Pitch (Tagline)</label>
               <textarea rows={2} className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl font-medium text-gray-600 leading-relaxed resize-none focus:ring-2 focus:ring-purple-200 transition-all" value={formData.tagline} onChange={e => setFormData(p => ({ ...p, tagline: e.target.value }))} />
            </div>

            <div className="space-y-2">
               <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Detailed Biography</label>
               <textarea rows={6} className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl font-medium text-gray-600 leading-relaxed resize-none focus:ring-2 focus:ring-purple-200 transition-all" value={formData.bio} onChange={e => setFormData(p => ({ ...p, bio: e.target.value }))} />
            </div>
          </div>

          <div className="bg-white p-12 rounded-[3.5rem] border border-gray-100 shadow-sm space-y-10">
            <h2 className="text-2xl font-black tracking-tight uppercase flex items-center gap-3">
              <FileText size={24} className="text-purple-600" /> Resume Management
            </h2>
            <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 space-y-8">
               <div className="flex items-start justify-between">
                 <div className="flex items-center gap-6">
                   <div className="p-5 bg-white text-purple-600 rounded-3xl shadow-sm border border-gray-100">
                     <FileText size={32} />
                   </div>
                   <div>
                     <p className="font-black text-gray-900 text-xl">{cvData.fileName}</p>
                     <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Size: {cvData.fileSize} • Uploaded: {new Date(cvData.uploadDate).toLocaleDateString()}</p>
                   </div>
                 </div>
                 <div className="flex gap-3">
                    <button className="p-3 bg-white text-gray-400 rounded-xl border border-gray-100 hover:text-purple-600 transition-all"><Download size={20} /></button>
                    <button onClick={() => setCvData({ ...cvData, fileName: 'No file uploaded', fileSize: '0 KB', uploadDate: 0 })} className="p-3 bg-white text-red-400 rounded-xl border border-gray-100 hover:bg-red-50 hover:text-red-600 transition-all"><Trash2 size={20} /></button>
                 </div>
               </div>
               <div className="border-2 border-dashed border-gray-200 rounded-[2rem] p-12 flex flex-col items-center justify-center space-y-4 hover:border-purple-200 hover:bg-purple-50/30 transition-all cursor-pointer relative">
                  <Upload size={32} className="text-gray-300" />
                  <p className="font-bold text-gray-400">Click to upload or drag & drop new PDF</p>
                  <input type="file" accept=".pdf" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleCVUpload} />
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-10">
            <h3 className="text-xl font-black uppercase tracking-tight">Vitals</h3>
            <div className="space-y-8">
              <div className="space-y-2">
                <label className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2"><Award size={14} /> Years Experience</label>
                <input type="number" className="w-full px-8 py-5 bg-gray-50 border-none rounded-2xl font-bold" value={formData.yearsExperience} onChange={e => setFormData(p => ({ ...p, yearsExperience: parseInt(e.target.value) }))} />
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2"><MapPin size={14} /> Location Base</label>
                <input type="text" className="w-full px-8 py-5 bg-gray-50 border-none rounded-2xl font-bold" value={formData.location} onChange={e => setFormData(p => ({ ...p, location: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2"><Mail size={14} /> Primary Email</label>
                <input type="email" className="w-full px-8 py-5 bg-gray-50 border-none rounded-2xl font-bold" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} />
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-10">
            <h3 className="text-xl font-black uppercase tracking-tight">Socials</h3>
            <div className="space-y-4">
              {socialData.map((social, index) => (
                <div key={social.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-[1.5rem] border border-gray-100">
                  <div className="flex-1 space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">{social.platform}</p>
                    <input type="text" className="w-full bg-transparent border-none p-0 text-xs font-bold focus:ring-0" value={social.url} onChange={e => {
                        const newSocials = [...socialData];
                        newSocials[index].url = e.target.value;
                        setSocialData(newSocials);
                      }} />
                  </div>
                  <button onClick={() => setSocialData(prev => prev.map(s => s.id === social.id ? { ...s, isVisible: !s.isVisible } : s))} className={`px-4 py-2 rounded-xl text-[8px] font-black uppercase transition-all ${social.isVisible ? 'bg-purple-600 text-white' : 'bg-white text-gray-400 border border-gray-200'}`}>
                    {social.isVisible ? 'Live' : 'Hidden'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
