
import React, { useState } from 'react';
import { AppState, Skill, SkillLevel } from '../types';
import { Plus, Trash2, Edit3, Target, Save, Check, X } from 'lucide-react';

interface SkillsManagerProps {
  state: AppState;
  onUpdate: (updater: (prev: AppState) => AppState) => void;
  addActivity: (type: any, desc: string) => void;
}

export const SkillsManager: React.FC<SkillsManagerProps> = ({ state, onUpdate, addActivity }) => {
  const [skills, setSkills] = useState<Skill[]>(state.skills);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newSkill, setNewSkill] = useState<Partial<Skill>>({
    name: '', category: 'Frontend', level: 'Intermediate', years: 1, isVisible: true
  });

  const handleSave = () => {
    onUpdate(prev => ({ ...prev, skills }));
    addActivity('profile', 'Updated professional skills inventory');
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleAdd = () => {
    if (!newSkill.name) return;
    const skill: Skill = {
      ...newSkill as Skill,
      id: Math.random().toString(36).substr(2, 9)
    };
    setSkills(prev => [...prev, skill]);
    setIsAdding(false);
    setNewSkill({ name: '', category: 'Frontend', level: 'Intermediate', years: 1, isVisible: true });
  };

  const removeSkill = (id: string) => {
    setSkills(prev => prev.filter(s => s.id !== id));
  };

  const categories = Array.from(new Set(skills.map(s => s.category)));

  return (
    <div className="max-w-7xl mx-auto px-10 py-12 space-y-12 pb-32 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-black tracking-tighter">Skill Inventory</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-2">Manage Proficiency & Technologies</p>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setIsAdding(true)} className="flex items-center gap-3 px-8 py-4 bg-white border border-gray-200 rounded-2xl font-bold hover:bg-gray-50 transition-all shadow-sm">
            <Plus size={20} /> New Skill
          </button>
          <button onClick={handleSave} className={`flex items-center gap-3 px-10 py-4 ${saveSuccess ? 'bg-green-600' : 'bg-gray-900'} text-white rounded-2xl font-bold transition-all shadow-xl`}>
            {saveSuccess ? <Check size={20} /> : <Save size={20} />}
            {saveSuccess ? 'Changes Saved' : 'Sync Inventory'}
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-[3rem] p-12 max-w-xl w-full shadow-2xl space-y-8 animate-in zoom-in duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-black tracking-tight uppercase">Define Skill</h2>
              <button onClick={() => setIsAdding(false)} className="p-2 bg-gray-50 rounded-xl"><X size={20} /></button>
            </div>
            <div className="grid gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Skill Name</label>
                <input autoFocus type="text" className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold" placeholder="e.g. Docker" value={newSkill.name} onChange={e => setNewSkill(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Category</label>
                  <input type="text" className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold" value={newSkill.category} onChange={e => setNewSkill(p => ({ ...p, category: e.target.value }))} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Years Exp</label>
                  <input type="number" className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold" value={newSkill.years} onChange={e => setNewSkill(p => ({ ...p, years: parseInt(e.target.value) }))} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Level</label>
                <div className="grid grid-cols-4 gap-2">
                  {['Beginner', 'Intermediate', 'Advanced', 'Expert'].map(l => (
                    <button key={l} onClick={() => setNewSkill(p => ({ ...p, level: l as SkillLevel }))} className={`py-3 rounded-xl text-[10px] font-black uppercase transition-all ${newSkill.level === l ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-50 text-gray-400'}`}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={handleAdd} className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-gray-200">
              Add to Inventory
            </button>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-10">
        {categories.length > 0 ? categories.map(cat => (
          <div key={cat} className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-10 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
              <h3 className="text-xl font-black tracking-tight uppercase flex items-center gap-3"><Target className="text-purple-600" size={20} /> {cat}</h3>
              <span className="px-3 py-1 bg-white border border-gray-100 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-400">{skills.filter(s => s.category === cat).length} Skills</span>
            </div>
            <div className="divide-y divide-gray-50">
              {skills.filter(s => s.category === cat).map(skill => (
                <div key={skill.id} className="p-8 flex items-center justify-between group">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center font-black text-gray-400 group-hover:bg-purple-50 group-hover:text-purple-600 transition-colors">
                      {skill.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{skill.name}</p>
                      <div className="flex gap-3 items-center">
                        <span className="text-[10px] font-black uppercase tracking-widest text-purple-600">{skill.level}</span>
                        <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{skill.years}Y Exp</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setSkills(p => p.map(s => s.id === skill.id ? { ...s, isVisible: !s.isVisible } : s))} className={`p-3 rounded-xl transition-all ${skill.isVisible ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-300'}`}>
                      <Edit3 size={16} />
                    </button>
                    <button onClick={() => removeSkill(skill.id)} className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )) : (
          <div className="col-span-full py-32 text-center space-y-6">
            <div className="p-8 bg-gray-100 text-gray-400 rounded-full w-24 h-24 flex items-center justify-center mx-auto">
              <Plus size={40} />
            </div>
            <p className="text-gray-400 font-bold uppercase tracking-widest">Your skill inventory is empty.</p>
            <button onClick={() => setIsAdding(true)} className="text-purple-600 font-black uppercase tracking-widest text-sm underline">Add your first skill</button>
          </div>
        )}
      </div>
    </div>
  );
};
