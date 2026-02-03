
import React from 'react';
import { Profile, Skill } from '../types';
import { Briefcase, MapPin, Award } from 'lucide-react';

interface AboutProps {
  profile: Profile;
  skills: Skill[];
}

export const About: React.FC<AboutProps> = ({ profile, skills }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid md:grid-cols-2 gap-20 items-start">
        <div className="space-y-12">
          <div className="space-y-6">
            <h1 className="text-6xl font-black tracking-tighter">About Me</h1>
            <p className="text-xl text-gray-500 leading-relaxed font-medium">
              Driven by curiosity and a passion for aesthetics, I create digital experiences that feel human.
            </p>
          </div>
          
          <div className="space-y-8 text-gray-600 leading-relaxed">
            <p>{profile.bio}</p>
            <p>I specialize in building modular, scalable frontend architectures that don't compromise on speed or visual fidelity. My process is deeply collaborative, bridging the gap between design vision and technical implementation.</p>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-8">
            <div className="space-y-2">
              <h4 className="text-4xl font-black tracking-tighter text-purple-600">{profile.yearsExperience}+</h4>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Years Experience</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-4xl font-black tracking-tighter text-purple-600">50+</h4>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Projects Completed</p>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <div className="bg-gray-50 rounded-3xl p-10 space-y-8 border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-bold">Skills & Technologies</h3>
            <div className="flex flex-wrap gap-3">
              {skills.filter(s => s.isVisible).map(skill => (
                <span key={skill.id} className="px-4 py-2 bg-white text-gray-900 font-bold rounded-xl border border-gray-100 shadow-sm">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-6">
             <h3 className="text-2xl font-bold">Quick Info</h3>
             <div className="space-y-4">
               <div className="flex items-center gap-4 text-gray-600">
                 <div className="p-3 bg-purple-50 text-purple-600 rounded-xl"><MapPin size={20} /></div>
                 <div>
                   <p className="text-xs font-bold text-gray-400 uppercase">Location</p>
                   <p className="font-bold">{profile.location}</p>
                 </div>
               </div>
               <div className="flex items-center gap-4 text-gray-600">
                 <div className="p-3 bg-purple-50 text-purple-600 rounded-xl"><Briefcase size={20} /></div>
                 <div>
                   <p className="text-xs font-bold text-gray-400 uppercase">Current Role</p>
                   <p className="font-bold">{profile.title}</p>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
