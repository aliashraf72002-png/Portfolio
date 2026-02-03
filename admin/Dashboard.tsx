
import React from 'react';
import { AppState, Activity } from '../types';
import { Link } from 'react-router-dom';
import { Plus, Edit3, Trash2, Eye, EyeOff, LayoutGrid, BarChart3, Clock, ArrowUpRight, Shield, Globe } from 'lucide-react';

interface DashboardProps {
  state: AppState;
  onUpdate: (updater: (prev: AppState) => AppState) => void;
}

const ActivityIcon = ({ type }: { type: Activity['type'] }) => {
  switch (type) {
    case 'project': return <LayoutGrid size={14} />;
    case 'profile': return <ArrowUpRight size={14} />;
    case 'security': return <Shield size={14} />;
    case 'settings': return <Globe size={14} />;
    default: return <Clock size={14} />;
  }
};

export const Dashboard: React.FC<DashboardProps> = ({ state, onUpdate }) => {
  const stats = [
    { name: 'Total Projects', value: state.projects.length, icon: <LayoutGrid />, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Live Projects', value: state.projects.filter(p => p.status === 'Published').length, icon: <Eye />, color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'Total Downloads', value: state.cvInfo.downloads, icon: <BarChart3 />, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const handleDelete = (id: string) => {
    if (window.confirm('Delete project? This is permanent.')) {
      onUpdate(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-10 py-12 space-y-12 bg-gray-50 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-5xl font-black tracking-tighter">Command Center</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-2">Authenticated: {state.profile.fullName}</p>
        </div>
        <div className="flex gap-4">
          <Link to="/admin/projects/new" className="flex items-center gap-2 px-8 py-4 bg-purple-600 text-white rounded-2xl font-bold hover:bg-purple-700 transition-all shadow-xl shadow-purple-900/10">
            <Plus size={18} /> New Project
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {stats.map(stat => (
          <div key={stat.name} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-center gap-8">
            <div className={`p-5 ${stat.bg} ${stat.color} rounded-3xl`}>{stat.icon}</div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{stat.name}</p>
              <p className="text-4xl font-black">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-10 border-b border-gray-50 flex justify-between items-center">
            <h2 className="text-2xl font-black tracking-tight">Project Management</h2>
            <Link to="/admin/projects/new" className="text-sm font-bold text-purple-600 hover:underline">See all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                  <th className="px-10 py-5">Project</th>
                  <th className="px-10 py-5">Status</th>
                  <th className="px-10 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {state.projects.slice(0, 5).map(project => (
                  <tr key={project.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-5">
                        <img src={project.thumbnail} className="w-14 h-14 rounded-2xl object-cover bg-gray-100 shadow-sm" />
                        <div>
                          <p className="font-bold text-gray-900 text-lg">{project.title}</p>
                          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{project.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <span className={`inline-flex items-center gap-2 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${project.status === 'Published' ? 'text-green-600 bg-green-50' : 'text-gray-400 bg-gray-100'}`}>
                        {project.status === 'Published' ? <Eye size={12} /> : <EyeOff size={12} />}
                        {project.status}
                      </span>
                    </td>
                    <td className="px-10 py-6 text-right">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                        <Link to={`/admin/projects/edit/${project.id}`} className="p-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-purple-600 hover:text-white transition-all shadow-sm">
                          <Edit3 size={16} />
                        </Link>
                        <button onClick={() => handleDelete(project.id)} className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10 flex flex-col">
          <h2 className="text-2xl font-black tracking-tight mb-8">Recent Activity</h2>
          <div className="flex-1 space-y-8 overflow-y-auto max-h-[500px] pr-2">
            {state.activities.length > 0 ? state.activities.map(activity => (
              <div key={activity.id} className="flex gap-5">
                <div className="p-3 bg-gray-50 text-gray-400 rounded-2xl shrink-0 h-fit">
                  <ActivityIcon type={activity.type} />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-gray-700 leading-tight">{activity.description}</p>
                  <p className="text-[10px] font-black text-gray-300 uppercase">{new Date(activity.timestamp).toLocaleString()}</p>
                </div>
              </div>
            )) : (
              <p className="text-gray-400 text-sm italic">No recent logs.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
