
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AppState, Project, ProjectCategory } from '../types';
import { Save, X, Sparkles, Image as ImageIcon, Link as LinkIcon, Trash2, Github, Layout, User, Clock } from 'lucide-react';
import { generateProjectDescription } from '../services/gemini';

interface ProjectEditorProps {
  onUpdate: (updater: (prev: AppState) => AppState) => void;
  state?: AppState;
  addActivity: (type: any, desc: string) => void;
}

export const ProjectEditor: React.FC<ProjectEditorProps> = ({ onUpdate, state, addActivity }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState<Partial<Project>>({
    title: '',
    category: 'Web Development',
    shortDescription: '',
    fullDescription: '',
    technologies: [],
    thumbnail: 'https://picsum.photos/800/600',
    gallery: [],
    liveUrl: '',
    githubUrl: '',
    status: 'Draft',
    isFeatured: false,
    clientName: '',
    duration: '',
    role: '',
  });

  const [techInput, setTechInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (isEditing && state) {
      const existing = state.projects.find(p => p.id === id);
      if (existing) setFormData(existing);
    }
  }, [id, state, isEditing]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return alert('Title is required');

    onUpdate(prev => {
      if (isEditing) {
        addActivity('project', `Updated project: ${formData.title}`);
        return {
          ...prev,
          projects: prev.projects.map(p => p.id === id ? { ...p, ...formData as Project } : p)
        };
      } else {
        const newProject: Project = {
          ...formData as Project,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: Date.now(),
        };
        addActivity('project', `Published new project: ${formData.title}`);
        return { ...prev, projects: [...prev.projects, newProject] };
      }
    });
    navigate('/admin/dashboard');
  };

  const addTech = () => {
    if (techInput.trim() && !formData.technologies?.includes(techInput.trim())) {
      setFormData(prev => ({ ...prev, technologies: [...(prev.technologies || []), techInput.trim()] }));
      setTechInput('');
    }
  };

  const removeTech = (tech: string) => {
    setFormData(prev => ({ ...prev, technologies: prev.technologies?.filter(t => t !== tech) }));
  };

  const handleAIDesc = async () => {
    if (!formData.title || !formData.technologies?.length) {
      alert("Please provide a title and some technologies first!");
      return;
    }
    setIsGenerating(true);
    const desc = await generateProjectDescription(formData.title, formData.technologies);
    setFormData(prev => ({ ...prev, fullDescription: desc }));
    setIsGenerating(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-10 py-12 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-16">
        <div className="flex items-center gap-6">
          <Link to="/admin/dashboard" className="p-4 bg-white text-gray-500 rounded-2xl hover:bg-gray-100 transition-colors shadow-sm">
            <X size={24} />
          </Link>
          <h1 className="text-5xl font-black tracking-tighter">{isEditing ? 'Refine Project' : 'New Showcase'}</h1>
        </div>
        <button onClick={handleSave} className="flex items-center gap-3 px-10 py-5 bg-purple-600 text-white rounded-3xl font-bold hover:bg-purple-700 transition-all shadow-2xl shadow-purple-200">
          <Save size={24} /> {isEditing ? 'Sync Changes' : 'Publish Project'}
        </button>
      </div>

      <form className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <div className="bg-white p-12 rounded-[3.5rem] border border-gray-100 shadow-sm space-y-10">
            <div className="space-y-6">
               <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] ml-2">Core Content</label>
               <input type="text" placeholder="Project Name" className="w-full text-5xl font-black border-none p-0 focus:ring-0 placeholder:text-gray-100 transition-all" value={formData.title} onChange={e => setFormData(p => ({ ...p, title: e.target.value }))} />
               <select className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-purple-200 font-bold text-gray-600 appearance-none" value={formData.category} onChange={e => setFormData(p => ({ ...p, category: e.target.value as ProjectCategory }))}>
                 <option value="Web Development">Web Development</option>
                 <option value="Mobile Apps">Mobile Apps</option>
                 <option value="Business Projects">Business Projects</option>
                 <option value="Design Projects">Design Projects</option>
                 <option value="Other">Other Category</option>
               </select>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center px-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">Deep Technical Breakdown</label>
                <button type="button" disabled={isGenerating} onClick={handleAIDesc} className="flex items-center gap-2 px-5 py-2.5 bg-purple-50 text-purple-600 text-[10px] font-black rounded-full hover:bg-purple-100 transition-colors disabled:opacity-50 uppercase tracking-widest shadow-sm">
                  <Sparkles size={14} /> {isGenerating ? 'Gemini is thinking...' : 'AI Assistant'}
                </button>
              </div>
              <textarea rows={12} placeholder="Project narrative, obstacles, and technical implementation details..." className="w-full px-8 py-6 bg-gray-50 border-none rounded-[2rem] focus:ring-2 focus:ring-purple-200 font-medium text-gray-600 leading-relaxed transition-all" value={formData.fullDescription} onChange={e => setFormData(p => ({ ...p, fullDescription: e.target.value }))} />
            </div>
          </div>

          <div className="bg-white p-12 rounded-[3.5rem] border border-gray-100 shadow-sm space-y-10">
            <h3 className="text-xl font-black uppercase tracking-tight ml-2">Showcase Assets</h3>
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Main Cover Image URL</p>
                  <div className="relative">
                    <input type="text" className="w-full pl-14 pr-8 py-5 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-purple-200 font-medium" value={formData.thumbnail} onChange={e => setFormData(p => ({ ...p, thumbnail: e.target.value }))} />
                    <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={24} />
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Short Description (Preview)</p>
                  <textarea rows={3} className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl focus:ring-2 focus:ring-purple-200 font-medium resize-none" value={formData.shortDescription} onChange={e => setFormData(p => ({ ...p, shortDescription: e.target.value }))} />
                </div>
              </div>
              <div className="aspect-video bg-gray-50 rounded-[2.5rem] overflow-hidden border border-gray-100 flex items-center justify-center shadow-inner">
                {formData.thumbnail ? <img src={formData.thumbnail} className="w-full h-full object-cover" /> : <ImageIcon size={64} className="text-gray-200" />}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-8">
            <h3 className="text-lg font-black uppercase tracking-tight ml-2">Launch Config</h3>
            <div className="space-y-6">
              <label className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl cursor-pointer hover:bg-gray-100 transition-all border border-transparent hover:border-purple-200">
                <div className="flex items-center gap-4">
                  <Layout size={24} className="text-purple-600" />
                  <span className="font-black text-gray-700 uppercase tracking-widest text-xs">Featured</span>
                </div>
                <input type="checkbox" checked={formData.isFeatured} onChange={e => setFormData(p => ({ ...p, isFeatured: e.target.checked }))} className="w-8 h-8 rounded-xl text-purple-600 focus:ring-purple-200" />
              </label>
              <div className="p-6 bg-gray-50 rounded-3xl space-y-4">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Visibility Status</p>
                 <div className="flex gap-2">
                   {['Published', 'Draft'].map(s => (
                     <button key={s} type="button" onClick={() => setFormData(p => ({ ...p, status: s as any }))} className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${formData.status === s ? 'bg-gray-900 text-white shadow-lg' : 'bg-white text-gray-400 border border-gray-100 hover:border-gray-300'}`}>
                       {s}
                     </button>
                   ))}
                 </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-8">
            <h3 className="text-lg font-black uppercase tracking-tight ml-2">Extra Details</h3>
            <div className="space-y-6">
               <div className="relative">
                 <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                 <input type="text" placeholder="Client Name" className="w-full pl-14 pr-8 py-5 bg-gray-50 border-none rounded-3xl text-sm font-bold" value={formData.clientName} onChange={e => setFormData(p => ({ ...p, clientName: e.target.value }))} />
               </div>
               <div className="relative">
                 <Clock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                 <input type="text" placeholder="Project Duration" className="w-full pl-14 pr-8 py-5 bg-gray-50 border-none rounded-3xl text-sm font-bold" value={formData.duration} onChange={e => setFormData(p => ({ ...p, duration: e.target.value }))} />
               </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-8">
            <h3 className="text-lg font-black uppercase tracking-tight ml-2">Stack & Links</h3>
            <div className="space-y-6">
              <div className="flex gap-2">
                <input type="text" className="flex-1 px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold" placeholder="Add Technology..." value={techInput} onChange={e => setTechInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTech())} />
                <button type="button" onClick={addTech} className="p-4 bg-gray-900 text-white rounded-2xl"><Save size={20} /></button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.technologies?.map(tech => (
                  <span key={tech} className="flex items-center gap-3 pl-4 pr-3 py-2 bg-purple-50 text-purple-600 text-[10px] font-black uppercase rounded-xl border border-purple-100">
                    {tech} <button type="button" onClick={() => removeTech(tech)} className="hover:text-red-500"><X size={14} /></button>
                  </span>
                ))}
              </div>
              <div className="pt-6 space-y-4 border-t border-gray-50">
                <div className="relative">
                  <LinkIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input type="text" placeholder="Live Demo Link" className="w-full pl-14 pr-8 py-5 bg-gray-50 border-none rounded-3xl text-xs font-bold" value={formData.liveUrl} onChange={e => setFormData(p => ({ ...p, liveUrl: e.target.value }))} />
                </div>
                <div className="relative">
                  <Github className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input type="text" placeholder="GitHub Repository" className="w-full pl-14 pr-8 py-5 bg-gray-50 border-none rounded-3xl text-xs font-bold" value={formData.githubUrl} onChange={e => setFormData(p => ({ ...p, githubUrl: e.target.value }))} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
