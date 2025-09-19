"use client";
import { Upload, File, ShieldCheck } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <div className="flex items-center space-x-2">
        <ShieldCheck className="w-8 h-8 text-green-400" />
        <h1 className="text-2xl font-bold">Certificate Generator</h1>
      </div>
      <div className="flex items-center space-x-4">
        <Upload className="w-6 h-6" />
        <File className="w-6 h-6" />
      </div>
    </header>
  );
}
