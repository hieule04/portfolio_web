import React from 'react';
import { FileItem } from '../../types';
import { Folder, FileText, User, Code, Heart } from 'lucide-react';
import { USER_DATA } from '../../config';

const files: FileItem[] = [
  { name: 'biography.txt', type: 'file', size: '2 KB', date: 'Today' },
  { name: 'resume.pdf', type: 'file', size: '1.4 MB', date: 'Yesterday' },
  { name: 'Work', type: 'folder', date: 'Oct 24' },
  { name: 'Personal', type: 'folder', date: 'Oct 20' },
];

const Finder: React.FC = () => {
  return (
    <div className="flex h-full text-sm">
      {/* Sidebar */}
      <div className="w-48 bg-black/20 backdrop-blur-md p-4 flex flex-col gap-4 border-r border-white/5">
        <div>
          <h3 className="text-xs font-semibold text-gray-400 px-2 mb-2">Favorites</h3>
          <ul className="space-y-1">
            <li className="flex items-center gap-2 px-2 py-1.5 bg-white/10 rounded-md cursor-pointer text-white">
              <User size={16} className="text-blue-400" />
              <span>About Me</span>
            </li>
            <li className="flex items-center gap-2 px-2 py-1.5 hover:bg-white/5 rounded-md cursor-pointer text-gray-300">
              <Code size={16} className="text-blue-400" />
              <span>Skills</span>
            </li>
            <li className="flex items-center gap-2 px-2 py-1.5 hover:bg-white/5 rounded-md cursor-pointer text-gray-300">
              <Heart size={16} className="text-pink-400" />
              <span>Interests</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-[#1e1e1e] flex flex-col">
        {/* Toolbar */}
        <div className="h-10 border-b border-white/5 flex items-center px-4 gap-4 text-gray-400">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-gray-500"></div>
            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
          </div>
          <span className="text-sm font-semibold text-white">About Me</span>
        </div>

        {/* File View */}
        <div className="p-6 overflow-y-auto">
          <div className="flex flex-col gap-6">
             <div className="flex items-start gap-6">
                <img src={USER_DATA.avatar} alt="Profile" className="w-32 h-32 rounded-full object-cover shadow-lg border-2 border-white/10" />
                <div>
                   <h1 className="text-2xl font-bold mb-2">{USER_DATA.name}</h1>
                   <p className="text-gray-300 leading-relaxed max-w-lg">
                     {USER_DATA.bio}
                   </p>
                   <div className="mt-4 flex flex-wrap gap-2">
                      {USER_DATA.skills.slice(0, 4).map((skill, i) => {
                         const colors = [
                             'text-blue-300 bg-blue-500/20 border-blue-500/30',
                             'text-yellow-300 bg-yellow-500/20 border-yellow-500/30',
                             'text-green-300 bg-green-500/20 border-green-500/30',
                             'text-purple-300 bg-purple-500/20 border-purple-500/30'
                         ];
                         return (
                            <span key={i} className={`px-3 py-1 rounded-full text-xs border ${colors[i % colors.length]}`}>
                              {skill}
                            </span>
                         );
                      })}
                   </div>
                </div>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                {files.map((file, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer p-2 rounded-lg hover:bg-blue-500/20 transition-colors">
                     {file.type === 'folder' ? (
                       <Folder size={48} className="text-blue-400 fill-blue-400/20" />
                     ) : (
                       <FileText size={48} className="text-gray-300 fill-gray-100/10" />
                     )}
                     <span className="text-sm text-center truncate w-full px-1">{file.name}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
        
        {/* Status Bar */}
        <div className="h-6 bg-[#2d2d2d] border-t border-white/5 flex items-center px-4 text-xs text-gray-400">
           {files.length} items, 200 GB available
        </div>
      </div>
    </div>
  );
};

export default Finder;
