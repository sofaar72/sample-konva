import React, { useRef, useState } from "react";
import { Stage, Layer, Rect } from "react-konva";

type RectShape = {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  stroke?: string;
};

const SimpleRectDrawer: React.FC = () => {
  const stageRef = useRef<any>(null);
  const isDrawing = useRef(false);
  const [rects, setRects] = useState<RectShape[]>([]);

  const handleMouseDown = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const pos = stage.getPointerPosition();
    if (!pos) return;

    isDrawing.current = true;
    const newRect: RectShape = {
      id: Date.now(),
      x: pos.x,
      y: pos.y,
      width: 0,
      height: 0,
      stroke: "#000",
    };

    setRects((r) => [...r, newRect]);
  };

  const handleMouseMove = () => {
    if (!isDrawing.current) return;
    const stage = stageRef.current;
    if (!stage) return;
    const pos = stage.getPointerPosition();
    if (!pos) return;

    setRects((oldRects) => {
      if (oldRects.length === 0) return oldRects;
      const rect = oldRects[oldRects.length - 1];
      // compute new width/height allowing dragging in any direction
      const newX = Math.min(rect.x, pos.x);
      const newY = Math.min(rect.y, pos.y);
      const newW = Math.abs(pos.x - rect.x);
      const newH = Math.abs(pos.y - rect.y);

      const updatedRect = {
        ...rect,
        x: newX,
        y: newY,
        width: newW,
        height: newH,
      };
      return [...oldRects.slice(0, -1), updatedRect];
    });
  };

  const handleMouseUp = () => {
    isDrawing.current = false;
  };

  return (
    <div style={{ width: "100%", height: "100%", minHeight: 300 }}>
      <Stage
        ref={stageRef}
        width={window.innerWidth}
        height={window.innerHeight}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        style={{ background: "#fff", cursor: "crosshair" }}
      >
        <Layer>
          {rects.map((r) => (
            <Rect
              key={r.id}
              x={r.x}
              y={r.y}
              width={r.width}
              height={r.height}
              stroke={r.stroke}
              dash={[0]}
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
};

export default SimpleRectDrawer;
