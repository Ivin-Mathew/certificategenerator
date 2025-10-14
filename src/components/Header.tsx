'use client';
import { ShieldCheck } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex items-center justify-center p-4 bg-gray-900 border-b border-gray-700 text-white">
      <div className="flex items-center space-x-3">
        <ShieldCheck className="w-10 h-10 text-green-500" />
        <h1 className="text-3xl font-bold tracking-tight">Certificate Generator</h1>
      </div>
    </header>
  );
}
