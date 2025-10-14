'use client';
import { Rnd } from 'react-rnd';
// import { useRef, useEffect } from 'react';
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
  containerSize?: { width: number; height: number };
  otherBoxes?: Array<{ id: string; position: { x: number; y: number }; size: { width: number; height: number } }>;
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
  containerSize,
  otherBoxes,
}: DraggableTextBoxProps) {
  // Snap threshold in px
  const SNAP = 20;

  // Snap logic for drag
  const handleDragStop = (_e: unknown, d: { x: number; y: number }) => {
    let { x, y } = d;
    // Snap to container center
    if (containerSize) {
      const centerX = (containerSize.width - size.width) / 2;
      const centerY = (containerSize.height - size.height) / 2;
      if (Math.abs(x - centerX) < SNAP) x = centerX;
      if (Math.abs(y - centerY) < SNAP) y = centerY;
      // Snap to left/right/top/bottom
      if (Math.abs(x) < SNAP) x = 0;
      if (Math.abs(y) < SNAP) y = 0;
      if (Math.abs(x + size.width - containerSize.width) < SNAP) x = containerSize.width - size.width;
      if (Math.abs(y + size.height - containerSize.height) < SNAP) y = containerSize.height - size.height;
    }
    // Snap to other boxes
    if (otherBoxes) {
      otherBoxes.forEach(box => {
        if (box.id === id) return;
        // Snap left/right
        if (Math.abs(x - box.position.x) < SNAP) x = box.position.x;
        if (Math.abs(x + size.width - (box.position.x + box.size.width)) < SNAP) x = box.position.x + box.size.width - size.width;
        // Snap top/bottom
        if (Math.abs(y - box.position.y) < SNAP) y = box.position.y;
        if (Math.abs(y + size.height - (box.position.y + box.size.height)) < SNAP) y = box.position.y + box.size.height - size.height;
      });
    }
    onDragStop(id, x, y);
  };

  return (
    <Rnd
      size={{ width: size.width, height: size.height }}
      position={{ x: position.x, y: position.y }}
      onDragStop={handleDragStop}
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
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          textAlign: 'center',
        }}
        className="p-2 w-full h-full"
      >
        {text}
      </div>
    </Rnd>
  );
}
