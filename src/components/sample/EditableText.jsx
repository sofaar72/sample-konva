import React, { useEffect, useRef, useState } from "react";
import { Text, Transformer } from "react-konva";

export default function EditableText({
  shapeProps,
  isSelected,
  onSelect,
  onChange,
}) {
  const shapeRef = useRef(null);
  const trRef = useRef(null);
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(shapeProps.text);

  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  const startEditing = () => {
    setIsEditing(true);
    setValue(shapeProps.text);
  };

  const finishEditing = () => {
    setIsEditing(false);
    onChange({ ...shapeProps, text: value });
  };

  return (
    <>
      {/* The Konva text stays in the tree but hidden while editing */}
      <Text
        ref={shapeRef}
        {...shapeProps}
        text={shapeProps.text}
        visible={!isEditing}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDblClick={startEditing}
        onDragEnd={(e) =>
          onChange({ ...shapeProps, x: e.target.x(), y: e.target.y() })
        }
        onTransformEnd={() => {
          const node = shapeRef.current;
          onChange({
            ...shapeProps,
            x: node.x(),
            y: node.y(),
            scaleX: node.scaleX(),
            scaleY: node.scaleY(),
          });
        }}
      />
      {isSelected && !isEditing && <Transformer ref={trRef} />}

      {isEditing && (
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={finishEditing}
          onKeyDown={(e) => {
            if (e.key === "Enter") finishEditing();
            if (e.key === "Escape") setIsEditing(false);
          }}
          style={{
            position: "absolute",
            top: `${shapeProps.y || 0}px`,
            left: `${shapeProps.x || 0}px`,
            fontSize: `${shapeProps.fontSize || 20}px`,
            padding: 0,
            margin: 0,
            background: "transparent",
            border: "1px solid #ccc",
            outline: "none",
            resize: "none",
          }}
          autoFocus
        />
      )}
    </>
  );
}
