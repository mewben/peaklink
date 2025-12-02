import { useRef } from "react";
import { useGesture } from "@use-gesture/react";
import { useSpring, animated } from '@react-spring/web';
import type { CanvasElement } from "./Canvas";

interface DraggableElement3Props {
    element: CanvasElement;
    onUpdate: (id: string, updates: Partial<CanvasElement>) => void;
    maxZIndex: number;
}

export default function DraggableElement3({ element, onUpdate, maxZIndex }: DraggableElement3Props) {
    const elementRef = useRef<HTMLDivElement>(null);

    const [style, api] = useSpring(() => ({
        x: element.x,
        y: element.y,
        scale: element.scale,
        rotateZ: element.rotation,
        config: { tension: 300, friction: 30 },
    }));

    const bind = useGesture(
        {
            onDrag: ({ offset: [x, y], first }) => {
                if (first) {
                    // Bring element to front when starting to drag
                    onUpdate(element.id, { zIndex: maxZIndex + 1 });
                }

                api.start({ x, y, immediate: true });

                onUpdate(element.id, { x, y });
            },
            onPinch: ({ offset: [scale, angle], first }) => {
                if (first) {
                    // Bring element to front when starting to pinch
                    onUpdate(element.id, { zIndex: maxZIndex + 1 });
                }

                onUpdate(element.id, {
                    scale: scale,
                    rotation: angle
                });
            },
        },
        {
            drag: {
                from: () => [element.x, element.y],
                bounds: { left: -200, right: 600, top: -200, bottom: 800 },
            },
            pinch: {
                from: () => [element.scale, element.rotation],
                scaleBounds: { min: 0.5, max: 3 },
                rubberband: true,
            },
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
        userSelect: "none" as const,
    };

    const baseStyle = {
        position: 'absolute' as const,
        left: 0,
        top: 0,
        touchAction: 'none',
        cursor: 'pointer',
        zIndex: element.zIndex,
    };

    if (element.type === "image") {
        return (
            <animated.div
                ref={elementRef}
                {...bind()}
                // style={elementStyle}
                style={{ ...baseStyle, ...style }}
                className="transition-shadow hover:shadow-lg active:cursor-grabbing"
            >
                <img
                    src={element.content}
                    alt="Canvas element"
                    style={{
                        width: element.width ? `${element.width}px` : "200px",
                        height: "auto",
                        pointerEvents: "none",
                        borderRadius: "8px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                    }}
                    draggable={false}
                />
            </animated.div>
        );
    }

    if (element.type === "text") {
        return (
            <div
                ref={elementRef}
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
