import React from 'react';
import { AppConfig, AppID } from './types';
import { Folder, Globe, Terminal as TerminalIcon, Mail, Sparkles } from 'lucide-react';
import Finder from './components/apps/Finder';
import Safari from './components/apps/Safari';
import Terminal from './components/apps/Terminal';
import Genie from './components/apps/Genie';
import { USER_DATA } from './config';

// Helper to wrap Mail content (simplified)
const MailApp = () => (
  <div className="flex items-center justify-center h-full bg-white text-gray-800 flex-col gap-4">
    <Mail size={64} className="text-blue-500" />
    <h2 className="text-xl font-semibold">Contact Me</h2>
    <p>{USER_DATA.email}</p>
    <a href={`mailto:${USER_DATA.email}`} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">Send Email</a>
  </div>
);

export const APPS: AppConfig[] = [
  {
    id: AppID.FINDER,
    title: 'Finder',
    icon: Folder,
    color: 'bg-gradient-to-b from-blue-400 to-blue-600',
    component: <Finder />,
    width: 800,
    height: 500
  },
  {
    id: AppID.SAFARI,
    title: 'Safari',
    icon: Globe,
    color: 'bg-gradient-to-b from-blue-400 to-blue-500', // Safari blue
    component: <Safari />,
    width: 900,
    height: 600
  },
  {
    id: AppID.TERMINAL,
    title: 'Terminal',
    icon: TerminalIcon,
    color: 'bg-gradient-to-b from-gray-700 to-black',
    component: <Terminal />,
    width: 600,
    height: 400
  },
  {
    id: AppID.GENIE,
    title: 'Genie AI',
    icon: Sparkles,
    color: 'bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500',
    component: <Genie />,
    width: 400,
    height: 600
  },
  {
    id: AppID.MAIL,
    title: 'Mail',
    icon: Mail,
    color: 'bg-gradient-to-b from-blue-400 to-blue-600',
    component: <MailApp />,
    width: 600,
    height: 400
  }
];
