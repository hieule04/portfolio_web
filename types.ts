import { LucideIcon } from 'lucide-react';
import React from 'react';

export enum AppID {
  FINDER = 'finder',
  SAFARI = 'safari',
  TERMINAL = 'terminal',
  MAIL = 'mail',
  GENIE = 'genie',
  SETTINGS = 'settings',
  PHOTOS = 'photos'
}

export interface AppConfig {
  id: AppID;
  title: string;
  icon: LucideIcon;
  color: string; // Tailwind color class for icon background
  component: React.ReactNode;
  width?: number;
  height?: number;
}

export interface WindowState {
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface FileItem {
  name: string;
  type: 'folder' | 'file';
  size?: string;
  date: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  image: string;
}
