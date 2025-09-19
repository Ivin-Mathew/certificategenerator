'use client';

import { useEffect, useState } from "react";
import { Text, ALargeSmallIcon, Palette, X, Trash2 } from "lucide-react";

export interface StyleProps {
  id: string;
  fontSize: number;
  color: string;
  fontFamily: string;
}

interface StyleEditorProps {
  style: StyleProps;
  onStyleChange: (style: StyleProps) => void;
  onDelete: (id: string) => void;
  fonts: string[];
}

export default function StyleEditor({
  style,
  onStyleChange,
  onDelete,
  fonts,
}: StyleEditorProps) {
  const [internalStyle, setInternalStyle] = useState(style);

  useEffect(() => {
    setInternalStyle(style);
  }, [style]);

  const handleStyleChange = (
    key: keyof StyleProps,
    value: string | number
  ) => {
    const newStyle = { ...internalStyle, [key]: value };
    setInternalStyle(newStyle);
    onStyleChange(newStyle);
  };

  return (
    <div className="w-full p-4 bg-gray-800 rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Edit Style</h3>
        <button onClick={() => onDelete(style.id)} className="text-red-500">
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
      <div className="space-y-4">
        <div className="flex items-center">
          <Text className="w-5 h-5 mr-2" />
          <select
            value={internalStyle.fontFamily}
            onChange={(e) => handleStyleChange("fontFamily", e.target.value)}
            className="w-full p-2 bg-gray-700 rounded-md"
          >
            {fonts.map((font) => (
              <option key={font} value={font}>
                {font}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center">
          <ALargeSmallIcon className="w-5 h-5 mr-2" />
          <input
            type="number"
            value={internalStyle.fontSize}
            onChange={(e) =>
              handleStyleChange("fontSize", parseInt(e.target.value, 10))
            }
            className="w-full p-2 bg-gray-700 rounded-md"
          />
        </div>
        <div className="flex items-center">
          <Palette className="w-5 h-5 mr-2" />
          <input
            type="color"
            value={internalStyle.color}
            onChange={(e) => handleStyleChange("color", e.target.value)}
            className="w-full p-2 bg-gray-700 rounded-md"
          />
        </div>
      </div>
    </div>
  );
}
