
import React, { useState } from 'react';
import { AppState, SiteSettings } from '../types';
import { Save, Globe, Palette, Search, ShieldAlert, Check, X } from 'lucide-react';

interface WebsiteSettingsProps {
  state: AppState;
  onUpdate: (updater: (prev: AppState) => AppState) => void;
  addActivity: (type: any, desc: string) => void;
}

export const WebsiteSettings: React.FC<WebsiteSettingsProps> = ({ state, onUpdate, addActivity }) => {
  const [formData, setFormData] = useState<SiteSettings>(state.settings);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    onUpdate(prev => ({ ...prev, settings: formData }));
    addActivity('settings', 'Updated global website settings');
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const addKeyword = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && e.currentTarget.value.trim()) {
      const val = e.currentTarget.value.trim();
      if (!formData.keywords.includes(val)) {
        setFormData(p => ({ ...p, keywords: [...p.keywords, val] }));
      }
      e.currentTarget.value = '';
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-10 py-12 space-y-12 pb-32">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-black tracking-tighter">Site Settings</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-2">Branding, SEO & Maintenance</p>
        </div>
        <button onClick={handleSave} className={`flex items-center gap-3 px-10 py-4 ${saveSuccess ? 'bg-green-600' : 'bg-gray-900'} text-white rounded-2xl font-bold transition-all shadow-xl`}>
          {saveSuccess ? <Check size={20} /> : <Save size={20} />}
          {saveSuccess ? 'Settings Saved' : 'Push Global Updates'}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-10">
          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-8">
            <h3 className="text-xl font-black flex items-center gap-3"><Search size={20} /> Search Engine Optimization</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Website Title</label>
                <input type="text" className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold" value={formData.siteTitle} onChange={e => setFormData(p => ({ ...p, siteTitle: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Meta Description</label>
                <textarea rows={3} className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-medium resize-none" value={formData.siteDescription} onChange={e => setFormData(p => ({ ...p, siteDescription: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Keywords (Press Enter)</label>
                <input type="text" onKeyDown={addKeyword} className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold" placeholder="e.g. react, design..." />
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.keywords.map(kw => (
                    <span key={kw} className="px-3 py-1 bg-purple-50 text-purple-600 rounded-lg text-[10px] font-black uppercase flex items-center gap-2">
                      {kw} <button onClick={() => setFormData(p => ({ ...p, keywords: p.keywords.filter(k => k !== kw) }))}><X size={12} /></button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-8">
            <h3 className="text-xl font-black flex items-center gap-3"><Palette size={20} /> Visual Identity</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Primary Brand Color</label>
                <div className="flex gap-4">
                  <input type="color" className="w-16 h-16 rounded-2xl border-none cursor-pointer p-0 bg-transparent" value={formData.primaryColor} onChange={e => setFormData(p => ({ ...p, primaryColor: e.target.value }))} />
                  <input type="text" className="flex-1 px-6 py-4 bg-gray-50 rounded-2xl border-none font-mono font-bold" value={formData.primaryColor} onChange={e => setFormData(p => ({ ...p, primaryColor: e.target.value }))} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Default Theme</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['light', 'dark', 'auto'] as const).map(t => (
                    <button key={t} onClick={() => setFormData(p => ({ ...p, theme: t }))} className={`py-3 rounded-xl text-xs font-black uppercase transition-all ${formData.theme === t ? 'bg-gray-900 text-white shadow-lg' : 'bg-gray-50 text-gray-400'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="bg-red-50 p-10 rounded-[3rem] border border-red-100 shadow-sm space-y-8">
            <h3 className="text-xl font-black flex items-center gap-3 text-red-600"><ShieldAlert size={20} /> Maintenance Mode</h3>
            <div className="space-y-4">
              <p className="text-sm text-red-500 font-medium">When active, public visitors will see a maintenance screen. Admin area remains accessible.</p>
              <label className="flex items-center justify-between p-6 bg-white rounded-[2rem] border border-red-100 cursor-pointer hover:shadow-md transition-all">
                <span className="font-black uppercase tracking-widest text-sm text-red-600">{formData.maintenanceMode ? 'Enabled' : 'Disabled'}</span>
                <input type="checkbox" checked={formData.maintenanceMode} onChange={e => setFormData(p => ({ ...p, maintenanceMode: e.target.checked }))} className="w-8 h-8 rounded-xl text-red-600 focus:ring-red-200" />
              </label>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-8">
            <h3 className="text-xl font-black flex items-center gap-3"><Globe size={20} /> Extra Controls</h3>
            <div className="space-y-6">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm font-bold text-gray-700">Interface Animations</span>
                <input type="checkbox" checked={formData.enableAnimations} onChange={e => setFormData(p => ({ ...p, enableAnimations: e.target.checked }))} className="w-6 h-6 rounded-lg text-purple-600" />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
