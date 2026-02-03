
import React, { useState } from 'react';
import { Project, ProjectCategory } from '../types';
import { ExternalLink, Github, Search } from 'lucide-react';

interface PortfolioProps {
  projects: Project[];
}

export const Portfolio: React.FC<PortfolioProps> = ({ projects }) => {
  const [filter, setFilter] = useState<ProjectCategory | 'All'>('All');
  const [search, setSearch] = useState('');

  const categories: (ProjectCategory | 'All')[] = ['All', 'Web Development', 'Mobile Apps', 'Business Projects', 'Design Projects'];

  const filtered = projects
    .filter(p => p.status === 'Published')
    .filter(p => filter === 'All' || p.category === filter)
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.technologies.some(t => t.toLowerCase().includes(search.toLowerCase())));

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-16">
      <div className="space-y-6 text-center">
        <h1 className="text-6xl font-black tracking-tighter">Portfolio</h1>
        <p className="text-gray-500 max-w-xl mx-auto text-lg">Exploring the intersection of design, code, and user experience.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-white p-2 rounded-2xl shadow-sm border border-gray-100 sticky top-24 z-40 backdrop-blur-md bg-white/90">
        <div className="flex flex-wrap gap-2 overflow-x-auto p-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${filter === cat ? 'bg-purple-600 text-white shadow-lg shadow-purple-200' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-purple-200 text-sm font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.length > 0 ? filtered.map((project) => (
          <div key={project.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100 flex flex-col h-full">
            <div className="h-56 overflow-hidden relative">
              <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="mb-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-purple-600 px-2 py-1 bg-purple-50 rounded-full">{project.category}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h3>
              <p className="text-gray-500 text-sm mb-6 flex-1">{project.shortDescription}</p>
              
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.technologies.map(t => (
                  <span key={t} className="text-[10px] font-bold px-2 py-1 bg-gray-50 text-gray-500 rounded-lg border border-gray-100">{t}</span>
                ))}
              </div>

              <div className="flex gap-4 pt-6 border-t border-gray-50 mt-auto">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-purple-600">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-purple-600">
                    <Github size={16} /> Source
                  </a>
                )}
              </div>
            </div>
          </div>
        )) : (
          <div className="col-span-full py-20 text-center space-y-4">
            <p className="text-xl font-bold text-gray-400">No projects found matching your criteria.</p>
            <button onClick={() => {setFilter('All'); setSearch('');}} className="text-purple-600 font-bold underline">Clear all filters</button>
          </div>
        )}
      </div>
    </div>
  );
};
