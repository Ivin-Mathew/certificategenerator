'use client';

import { useEffect, useState } from 'react';
import {
  Type,
  TypeOutline, 
  Palette,
  Trash2,
  Settings,
  CheckSquare,
} from 'lucide-react';
import { SketchPicker } from 'react-color';

export interface StyleProps {
  id: string;
  fontSize: number;
  color: string;
  fontFamily: string;
}

interface StyleEditorProps {
  style: StyleProps;
  onStyleChange: (style: StyleProps) => void;
  onIdChange: (oldId: string, newId: string) => void;
  onDelete: (id: string) => void;
  fonts: string[];
}

export default function StyleEditor({
  style,
  onStyleChange,
  onIdChange,
  onDelete,
  fonts,
}: StyleEditorProps) {
  const [internalStyle, setInternalStyle] = useState(style);
  const [showColorPicker, setShowColorPicker] = useState(false);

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
    <div className="w-full p-5 bg-gray-800 rounded-xl shadow-inner">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl font-bold flex items-center">
          <Settings className="w-6 h-6 mr-2 text-gray-400" />
          Text Properties
        </h3>
        <button onClick={() => onDelete(style.id)} className="text-red-500 hover:text-red-400">
          <Trash2 className="w-6 h-6" />
        </button>
      </div>
      <div className="space-y-5">
        <div className="flex items-center">
          <Type className="w-5 h-5 mr-3 text-gray-400" />
          <input
            type="text"
            value={internalStyle.id}
            onChange={(e) => onIdChange(style.id, e.target.value)}
            className="w-full p-2 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Unique ID (e.g., 'name')"
          />
        </div>
        <div className="flex items-center">
          <TypeOutline className="w-5 h-5 mr-3 text-gray-400" />
          <select
            value={internalStyle.fontFamily}
            onChange={(e) => handleStyleChange('fontFamily', e.target.value)}
            className="w-full p-2 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {fonts.map((font) => (
              <option key={font} value={font}>
                {font}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center">
          <input
            type="number"
            value={internalStyle.fontSize}
            onChange={(e) =>
              handleStyleChange('fontSize', parseInt(e.target.value, 10))
            }
            className="w-full p-2 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="relative flex items-center">
          <Palette className="w-5 h-5 mr-3 text-gray-400" />
          <div
            className="w-full p-2 bg-gray-700 rounded-md border border-gray-600 cursor-pointer flex items-center justify-between"
            onClick={() => setShowColorPicker(!showColorPicker)}
          >
            <span>{internalStyle.color}</span>
            <div
              className="w-6 h-6 rounded-full border border-gray-500"
              style={{ backgroundColor: internalStyle.color }}
            ></div>
          </div>
          {showColorPicker && (
            <div className="absolute z-10 top-full mt-2">
              <SketchPicker
                color={internalStyle.color}
                onChange={(color) => handleStyleChange('color', color.hex)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
