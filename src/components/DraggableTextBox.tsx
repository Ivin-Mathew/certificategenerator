'use client';
import { Rnd } from 'react-rnd';
import { StyleProps } from './StyleEditor';

interface DraggableTextBoxProps {
  id: string;
  text: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  style: StyleProps;
  onDragStop: (id: string, x: number, y: number) => void;
  onResizeStop: (
    id: string,
    x: number,
    y: number,
    width: number,
    height: number
  ) => void;
  onSelect: (id: string) => void;
  isSelected: boolean;
}

export default function DraggableTextBox({
  id,
  text,
  position,
  size,
  style,
  onDragStop,
  onResizeStop,
  onSelect,
  isSelected,
}: DraggableTextBoxProps) {
  return (
    <Rnd
      size={{ width: size.width, height: size.height }}
      position={{ x: position.x, y: position.y }}
      onDragStop={(e, d) => {
        onDragStop(id, d.x, d.y);
      }}
      onResizeStop={(e, direction, ref, delta, position) => {
        onResizeStop(
          id,
          position.x,
          position.y,
          ref.offsetWidth,
          ref.offsetHeight
        );
      }}
      onClick={() => onSelect(id)}
      className={`border-2 ${isSelected ? 'border-blue-500 ring-2 ring-blue-500' : 'border-dashed border-gray-400'} flex items-center justify-center transition-all duration-200`}
    >
      <div
        style={{
          fontSize: `${style.fontSize}px`,
          color: style.color,
          fontFamily: style.fontFamily,
        }}
        className="p-2 w-full h-full text-center"
      >
        {text}
      </div>
    </Rnd>
  );
}
