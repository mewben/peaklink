"use client";

import { useGesture } from "@use-gesture/react";
import { forwardRef } from "react";
import type { CanvasElement } from "./Canvas";

interface DraggableElementProps {
    element: CanvasElement;
    onUpdate: (id: string, updates: Partial<CanvasElement>) => void;
    isSelected: boolean;
    onSelect: () => void;
}

const DraggableElement = forwardRef<HTMLDivElement, DraggableElementProps>(
    ({ element, onUpdate, isSelected, onSelect }, ref) => {
        const bind = useGesture(
            {
                onDrag: ({ offset: [x, y] }) => {
                    onUpdate(element.id, { x, y });
                },
                onPinch: ({ offset: [scale] }) => {
                    onUpdate(element.id, { scale });
                },
            },
            {
                drag: {
                    from: () => [element.x, element.y],
                    enabled: !isSelected, // Disable internal drag when selected (Moveable handles it)
                },
                pinch: {
                    from: () => [element.scale, 0],
                    scaleBounds: { min: 0.2, max: 3 },
                    preventDefault: true,
                },
                eventOptions: { passive: false },
            }
        );

        const handleClick = (e: React.MouseEvent) => {
            e.stopPropagation();
            onSelect();
        };

        const elementStyle = {
            position: "absolute" as const,
            left: 0,
            top: 0,
            transform: `translate(${element.x}px, ${element.y}px) rotate(${element.rotation}deg) scale(${element.scale})`,
            transformOrigin: "center",
            cursor: isSelected ? "default" : "grab", // Moveable handles cursor when selected
            zIndex: element.zIndex,
            touchAction: "none",
        };

        if (element.type === "image") {
            return (
                <div
                    ref={ref}
                    {...bind()}
                    onClick={handleClick}
                    style={elementStyle}
                    className="transition-shadow hover:shadow-lg active:cursor-grabbing"
                >
                    <div style={{ position: "relative" }}>
                        <img
                            src={element.content}
                            alt="Canvas element"
                            style={{
                                width: element.width ? `${element.width}px` : "200px",
                                height: "auto",
                                pointerEvents: "none",
                                borderRadius: "8px",
                                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                                border: isSelected ? "2px solid #4F46E5" : "none",
                            }}
                            draggable={false}
                        />
                    </div>
                </div>
            );
        }

        if (element.type === "text") {
            return (
                <div
                    ref={ref}
                    {...bind()}
                    onClick={handleClick}
                    style={elementStyle}
                    className="transition-shadow hover:shadow-lg active:cursor-grabbing"
                >
                    <div
                        style={{
                            position: "relative",
                            fontSize: "32px",
                            fontWeight: "bold",
                            color: "white",
                            textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                            padding: "8px 16px",
                            whiteSpace: "nowrap",
                            border: isSelected ? "2px solid #4F46E5" : "none",
                            borderRadius: "4px",
                        }}
                    >
                        {element.content}
                    </div>
                </div>
            );
        }

        return null;
    }
);

DraggableElement.displayName = "DraggableElement";

export default DraggableElement;
