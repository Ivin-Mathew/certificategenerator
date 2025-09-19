'use client';
import { UploadCloud } from 'lucide-react';

interface FileUploaderProps {
  onFileUpload: (file: File) => void;
  title: string;
  acceptedFileTypes: string;
  icon: React.ReactNode;
}

export default function FileUploader({
  onFileUpload,
  title,
  acceptedFileTypes,
  icon,
}: FileUploaderProps) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileUpload(file);
    }
  };

  return (
    <div className="w-full p-6 border-2 border-dashed border-gray-600 rounded-xl text-center hover:bg-gray-700 transition-colors">
      <div className="text-gray-400">{icon}</div>
      <p className="mt-3 text-lg font-semibold">{title}</p>
      <input
        type="file"
        className="hidden"
        accept={acceptedFileTypes}
        onChange={handleFileChange}
        id={title}
      />
      <label
        htmlFor={title}
        className="mt-4 inline-block px-5 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-500 transition-colors"
      >
        Select File
      </label>
    </div>
  );
}
