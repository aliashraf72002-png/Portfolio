
import React, { useState } from 'react';
import { AppState } from '../types';
import { Shield, Lock, Eye, EyeOff, Save, Check, Key, History } from 'lucide-react';

interface SecuritySettingsProps {
  onUpdate: (updater: (prev: AppState) => AppState) => void;
  addActivity: (type: any, desc: string) => void;
}

export const SecuritySettings: React.FC<SecuritySettingsProps> = ({ onUpdate, addActivity }) => {
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [twoFA, setTwoFA] = useState(false);

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.next !== passwords.confirm) return alert('New passwords do not match');
    addActivity('security', 'Changed admin account password');
    setSaveSuccess(true);
    setPasswords({ current: '', next: '', confirm: '' });
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const loginHistory = [
    { device: 'Chrome / Windows 11', location: 'Milan, Italy', time: 'Active now', ip: '192.168.1.1' },
    { device: 'Safari / iPhone 14', location: 'Milan, Italy', time: '2 hours ago', ip: '192.168.1.45' },
    { device: 'Chrome / Mac Studio', location: 'Rome, Italy', time: 'Yesterday', ip: '192.168.5.21' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-10 py-12 space-y-12 pb-32">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-black tracking-tighter">Security</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-2">Access Control & Credentials</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-10">
          <form onSubmit={handleUpdatePassword} className="bg-white p-12 rounded-[3rem] border border-gray-100 shadow-sm space-y-10">
            <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tight"><Lock size={20} className="text-purple-600" /> Change Credentials</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Current Password</label>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} required className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold" value={passwords.current} onChange={e => setPasswords(p => ({ ...p, current: e.target.value }))} />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300">{showPass ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">New Password</label>
                <input type={showPass ? 'text' : 'password'} required className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold" value={passwords.next} onChange={e => setPasswords(p => ({ ...p, next: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Confirm New Password</label>
                <input type={showPass ? 'text' : 'password'} required className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold" value={passwords.confirm} onChange={e => setPasswords(p => ({ ...p, confirm: e.target.value }))} />
              </div>
            </div>
            <button type="submit" className={`w-full py-5 ${saveSuccess ? 'bg-green-600' : 'bg-gray-900'} text-white rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl`}>
              {saveSuccess ? <Check size={20} className="inline mr-2" /> : <Key size={20} className="inline mr-2" />}
              {saveSuccess ? 'Updated' : 'Update Credentials'}
            </button>
          </form>

          <div className="bg-purple-900 text-white p-12 rounded-[3rem] shadow-2xl space-y-8">
            <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tight"><Shield size={24} /> Two-Factor Auth</h3>
            <div className="space-y-6">
              <p className="text-purple-200 text-sm font-medium">Add an extra layer of security to your account by requiring more than just a password to log in.</p>
              <label className="flex items-center justify-between p-6 bg-white/10 rounded-[2rem] border border-white/10 cursor-pointer hover:bg-white/20 transition-all">
                <span className="font-black uppercase tracking-widest text-sm">{twoFA ? 'Enabled' : 'Disabled'}</span>
                <input type="checkbox" checked={twoFA} onChange={e => { setTwoFA(e.target.checked); addActivity('security', 'Toggled 2FA state'); }} className="w-8 h-8 rounded-xl text-purple-400" />
              </label>
            </div>
          </div>
        </div>

        <div className="bg-white p-12 rounded-[3rem] border border-gray-100 shadow-sm space-y-10">
          <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tight"><History size={20} className="text-purple-600" /> Session History</h3>
          <div className="space-y-10">
            {loginHistory.map((login, i) => (
              <div key={i} className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                    <History size={16} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{login.device}</p>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{login.location} • {login.ip}</p>
                  </div>
                </div>
                <span className="text-[10px] font-black text-gray-300 uppercase">{login.time}</span>
              </div>
            ))}
          </div>
          <div className="pt-10 border-t border-gray-50">
            <button className="text-red-500 font-black uppercase tracking-widest text-xs hover:underline">Revoke All Other Sessions</button>
          </div>
        </div>
      </div>
    </div>
  );
};
