"use client";

import { useGesture } from "@use-gesture/react";
import type { CanvasElement } from "./Canvas";

interface DraggableElementProps {
    element: CanvasElement;
    onUpdate: (id: string, updates: Partial<CanvasElement>) => void;
}

export default function DraggableElement({ element, onUpdate }: DraggableElementProps) {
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
            },
            pinch: {
                from: () => [element.scale, 0],
                scaleBounds: { min: 0.2, max: 3 },
                preventDefault: true,
            },
            eventOptions: { passive: false },
        }
    );

    const elementStyle = {
        position: "absolute" as const,
        left: 0,
        top: 0,
        transform: `translate(${element.x}px, ${element.y}px) rotate(${element.rotation}deg) scale(${element.scale})`,
        transformOrigin: "center",
        cursor: "grab",
        zIndex: element.zIndex,
        touchAction: "none",
    };

    if (element.type === "image") {
        return (
            <div
                {...bind()}
                style={elementStyle}
                className="transition-shadow hover:shadow-lg active:cursor-grabbing"
            >
                <img
                    src={element.content}
                    alt="Canvas element"
                    style={{
                        width: element.width ? `${element.width}px` : "auto",
                        height: element.height ? `${element.height}px` : "auto",
                        pointerEvents: "none",
                        borderRadius: "8px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                    }}
                    draggable={false}
                />
            </div>
        );
    }

    if (element.type === "text") {
        return (
            <div
                {...bind()}
                style={elementStyle}
                className="transition-shadow hover:shadow-lg active:cursor-grabbing"
            >
                <div
                    style={{
                        fontSize: "32px",
                        fontWeight: "bold",
                        color: "white",
                        textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                        padding: "8px 16px",
                        whiteSpace: "nowrap",
                    }}
                >
                    {element.content}
                </div>
            </div>
        );
    }

    return null;
}

