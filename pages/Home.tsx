
import React from 'react';
import { Link } from 'react-router-dom';
import { Profile, Project, SocialLink, Skill } from '../types';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';

interface HomeProps {
  profile: Profile;
  projects: Project[];
  socials: SocialLink[];
  skills: Skill[];
}

export const Home: React.FC<HomeProps> = ({ profile, projects, socials, skills }) => {
  const featured = projects.filter(p => p.isFeatured && p.status === 'Published').slice(0, 3);

  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section - Matching Reference */}
      <section className="max-w-7xl mx-auto px-6 min-h-[80vh] flex flex-col md:flex-row items-center justify-between gap-12 pt-20">
        <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
          <div className="space-y-4">
            <p className="text-xl font-medium text-gray-700">Hey, I'm {profile.fullName.split(' ')[0]} 👋</p>
            <h1 className="text-7xl md:text-8xl font-black tracking-tighter leading-tight">
              <span className="block text-purple-600">Frontend</span>
              <span className="block text-gray-900">Developer</span>
            </h1>
            <p className="text-xl text-gray-500 max-w-lg leading-relaxed">
              {profile.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/contact" className="px-8 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-all shadow-xl shadow-gray-200 hover:-translate-y-1">
              Get In Touch
            </Link>
            <Link to="/portfolio" className="px-8 py-4 bg-gray-100 text-gray-900 font-bold rounded-xl hover:bg-gray-200 transition-all hover:-translate-y-1">
              Browse Projects
            </Link>
          </div>
        </div>

        <div className="relative flex-1 flex justify-center items-center animate-in fade-in slide-in-from-right-8 duration-700">
          {/* Circular image with purple border matching UI ref */}
          <div className="relative w-80 h-80 md:w-[450px] md:h-[450px] rounded-full p-4 border border-purple-100 flex items-center justify-center">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-2xl">
              <img 
                src={profile.avatar} 
                alt={profile.fullName} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 scale-110"
              />
            </div>
            {/* Background blob accent */}
            <div className="absolute -z-10 w-[120%] h-[120%] bg-gradient-to-tr from-purple-50 to-pink-50 rounded-full blur-3xl opacity-50"></div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-gray-50 py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-4xl font-black tracking-tight">Selected Work</h2>
              <p className="text-gray-500 max-w-md">A collection of projects I'm particularly proud of.</p>
            </div>
            <Link to="/portfolio" className="group flex items-center gap-2 text-purple-600 font-bold hover:gap-4 transition-all">
              View all portfolio <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featured.map((project) => (
              <div key={project.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100">
                <div className="h-64 overflow-hidden relative">
                  <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <button className="bg-white p-3 rounded-full text-black"><ExternalLink size={20} /></button>
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-purple-600">{project.category}</span>
                  <h3 className="text-2xl font-bold text-gray-900">{project.title}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2">{project.shortDescription}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.slice(0, 3).map(t => (
                      <span key={t} className="text-[10px] font-bold px-2 py-1 bg-gray-50 rounded-md border border-gray-100 uppercase">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Marquee (Simple implementation) */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-wrap justify-center gap-8 opacity-40 hover:opacity-100 transition-opacity">
          {skills.filter(s => s.isVisible).map(skill => (
            <span key={skill.id} className="text-3xl font-black tracking-tighter text-gray-400">{skill.name.toUpperCase()}</span>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-6">
        <div className="bg-purple-600 rounded-[3rem] p-16 md:p-24 text-center text-white space-y-10 shadow-2xl shadow-purple-200">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
            Have a project in mind?<br /> Let's build it together.
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/contact" className="px-10 py-5 bg-white text-purple-600 font-bold rounded-2xl hover:scale-105 transition-transform">
              Send a Message
            </Link>
            <a href={profile.cvUrl} className="flex items-center gap-3 px-10 py-5 bg-purple-700/50 text-white font-bold rounded-2xl border border-white/20 hover:bg-purple-700 transition-all">
              <Download size={20} /> Download CV
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
