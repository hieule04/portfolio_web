import React from 'react';
import { USER_DATA } from '../../config';
import { ArrowLeft, ArrowRight, RotateCw, Lock, ExternalLink, Github } from 'lucide-react';

const Safari: React.FC = () => {
  const projects = USER_DATA.projects;

  return (
    <div className="flex flex-col h-full bg-[#fbfbfb] text-black rounded-b-lg overflow-hidden">
      {/* Safari Toolbar */}
      <div className="bg-[#f3f3f3] border-b border-[#d1d1d1] p-3 flex items-center gap-4 shrink-0">
        <div className="flex gap-2 text-gray-500">
          <ArrowLeft size={18} className="cursor-pointer hover:text-black" />
          <ArrowRight size={18} className="cursor-pointer hover:text-black" />
          <RotateCw size={18} className="cursor-pointer hover:text-black" />
        </div>
        <div className="flex-1 bg-white rounded-md border border-[#d1d1d1] h-8 flex items-center px-3 justify-center gap-2 shadow-sm text-sm text-gray-600">
          <Lock size={12} className="text-gray-400" />
          <span>{USER_DATA.socials.website}/projects</span>
        </div>
        <div className="w-10"></div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8 bg-white">
         <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold mb-2 tracking-tight">Featured Projects</h2>
            <p className="text-gray-500 mb-8 text-lg">A selection of my recent work in web engineering.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {projects.map((project, idx) => (
                 <div key={idx} className="group rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 bg-white">
                    <div className="h-48 overflow-hidden relative">
                       <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                       <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <a href={project.link} className="bg-white text-black px-4 py-2 rounded-full font-medium flex items-center gap-2 hover:bg-gray-100 transform translate-y-4 group-hover:translate-y-0 transition-all">
                            View Project <ExternalLink size={14} />
                          </a>
                       </div>
                    </div>
                    <div className="p-6">
                       <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                       <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
                       <div className="flex flex-wrap gap-2">
                          {project.tags.map(tag => (
                            <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-md uppercase tracking-wide">
                              {tag}
                            </span>
                          ))}
                       </div>
                    </div>
                 </div>
               ))}
            </div>
            
            <div className="mt-12 p-8 bg-gray-50 rounded-2xl flex items-center justify-between border border-gray-200">
                <div>
                   <h3 className="text-xl font-bold mb-1">Open Source</h3>
                   <p className="text-gray-600">Check out my contributions on GitHub.</p>
                </div>
                <a href={`https://${USER_DATA.socials.github}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors">
                   <Github size={20} />
                   <span>@{USER_DATA.socials.github.split('/').pop()}</span>
                </a>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Safari;
