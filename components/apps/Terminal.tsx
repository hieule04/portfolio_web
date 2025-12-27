import React, { useState, useEffect, useRef } from 'react';
import { USER_DATA } from '../../config';

const Terminal: React.FC = () => {
  const [lines, setLines] = useState<string[]>([
    "Last login: " + new Date().toDateString() + " on ttys000",
    `Welcome to ${USER_DATA.name.split(' ')[0]}'s Terminal.`,
    "Type 'help' for a list of commands.",
    "",
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const handleCommand = (cmd: string) => {
    let output: string[] = [];
    switch (cmd.toLowerCase().trim()) {
      case 'help':
        output = [
          "Available commands:",
          "  help     - Show this help message",
          "  skills   - List technical skills",
          "  contact  - Show contact information",
          "  clear    - Clear the terminal",
          "  whoami   - Display current user",
        ];
        break;
      case 'skills':
        output = [
          "Technical Skills:",
          ...USER_DATA.skills.map(s => `  - ${s}`)
        ];
        break;
      case 'contact':
        output = [
          `Email: ${USER_DATA.email}`,
          `GitHub: ${USER_DATA.socials.github}`,
          `LinkedIn: ${USER_DATA.socials.linkedin}`,
        ];
        break;
      case 'whoami':
        output = ["visitor@portfolio"];
        break;
      case 'clear':
        setLines([]);
        return;
      case '':
        break;
      default:
        output = [`command not found: ${cmd}`];
    }
    setLines(prev => [...prev, `visitor@mac:~$ ${cmd}`, ...output, ""]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div className="h-full bg-[#1e1e1e] text-[#33ff00] font-mono p-4 text-sm overflow-y-auto" onClick={() => document.getElementById('term-input')?.focus()}>
      {lines.map((line, i) => (
        <div key={i} className="whitespace-pre-wrap leading-tight mb-1">{line}</div>
      ))}
      <div className="flex">
        <span className="mr-2 text-[#33ff00]">visitor@mac:~$</span>
        <input
          id="term-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="bg-transparent border-none outline-none flex-1 text-[#33ff00] caret-gray-400"
          autoFocus
          autoComplete="off"
        />
      </div>
      <div ref={bottomRef} />
    </div>
  );
};

export default Terminal;
