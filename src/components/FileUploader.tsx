"use client";
import { Upload } from "lucide-react";

interface FileUploaderProps {
  onFileUpload: (file: File) => void;
  title: string;
  acceptedFileTypes: string;
}

export default function FileUploader({ onFileUpload, title, acceptedFileTypes }: FileUploaderProps) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileUpload(file);
    }
  };

  return (
    <div className="w-full p-4 border-2 border-dashed border-gray-600 rounded-lg text-center">
      <Upload className="w-12 h-12 mx-auto text-gray-500" />
      <p className="mt-2 text-lg font-semibold">{title}</p>
      <input
        type="file"
        className="hidden"
        accept={acceptedFileTypes}
        onChange={handleFileChange}
        id={title}
      />
      <label
        htmlFor={title}
        className="mt-2 inline-block px-4 py-2 bg-gray-700 text-white rounded-md cursor-pointer hover:bg-gray-600"
      >
        Select File
      </label>
    </div>
  );
}
