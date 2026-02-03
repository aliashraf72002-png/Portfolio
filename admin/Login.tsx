
import React, { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';

export const AdminLogin: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      onLogin();
    } else {
      setError('Invalid admin credentials.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200 border border-gray-100 p-12 space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex p-4 bg-purple-50 text-purple-600 rounded-2xl mb-4">
            <Lock size={32} />
          </div>
          <h1 className="text-3xl font-black tracking-tighter text-gray-900 uppercase">Admin Portal</h1>
          <p className="text-gray-400 font-medium">Secure content management system</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'} 
                className={`w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 transition-all ${error ? 'ring-2 ring-red-200' : 'focus:ring-purple-200'}`}
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => {setPassword(e.target.value); setError('');}}
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {error && <p className="text-xs text-red-500 font-bold ml-1">{error}</p>}
          </div>

          <button type="submit" className="w-full py-5 bg-gray-900 text-white font-bold rounded-2xl hover:bg-black transition-all shadow-xl shadow-gray-200">
            Authorize Access
          </button>
        </form>

        <p className="text-center text-xs text-gray-300 font-medium">
          Protected by AES-256 Encryption & OAuth 2.0 (Simulated)
        </p>
      </div>
    </div>
  );
};
