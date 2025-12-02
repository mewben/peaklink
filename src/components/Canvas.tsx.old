"use client";

import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw, Type, Image } from "lucide-react";
import DraggableElement from "./DraggableElement";
import Moveable, { OnDrag, OnScale, OnRotate } from "react-moveable";

export interface CanvasElement {
    id: string;
    type: 'image' | 'text';
    content: string; // URL for image, text content for text
    x: number;
    y: number;
    rotation: number;
    scale: number;
    zIndex: number;
    width?: number; // Optional, for initial sizing
    height?: number; // Optional, for initial sizing
}


// Array of background images
const CANVAS_BACKGROUNDS = [
    "/peak-bg-1.png",
    "/peak-bg-2.png",
];

const INITIAL_ELEMENTS: CanvasElement[] = [
    {
        id: '1',
        type: 'image',
        content: 'https://firebasestorage.googleapis.com/v0/b/shopshelf.firebasestorage.app/o/stickers%2Fgid%3A%2F%2Fshopify%2FMediaImage%2F27348368490548.png?alt=media&token=a454f1f4171446bebf28c60855255551',
        x: 50,
        y: 50,
        rotation: 0,
        scale: 1,
        zIndex: 1,
        width: 200,
    },
    {
        id: '2',
        type: 'image',
        content: 'https://firebasestorage.googleapis.com/v0/b/shopshelf.firebasestorage.app/o/stickers%2Fgid%3A%2F%2Fshopify%2FMediaImage%2F27349266268212.png?alt=media&token=60304b97c5f24063950fd7c2b2479c25',
        x: 200,
        y: 300,
        rotation: 10,
        scale: 1,
        zIndex: 2,
        width: 200,
    },
    {
        id: '3',
        type: 'text',
        content: 'Peak Story',
        x: 100,
        y: 100,
        rotation: -5,
        scale: 1,
        zIndex: 3,
    },
];

export default function Canvas() {
    const canvasRef = useRef<HTMLDivElement>(null);
    const [currentBgIndex, setCurrentBgIndex] = useState(0);
    const [elements, setElements] = useState<CanvasElement[]>(INITIAL_ELEMENTS);
    const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
    const elementRefs = useRef<Record<string, HTMLDivElement | null>>({});

    // Prevent default touch behavior on canvas to stop page zoom
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const preventZoom = (e: TouchEvent) => {
            if (e.touches.length > 1) {
                e.preventDefault();
            }
        };

        const preventGestureZoom = (e: Event) => {
            e.preventDefault();
        };

        // Prevent pinch zoom on the canvas
        canvas.addEventListener('touchstart', preventZoom, { passive: false });
        canvas.addEventListener('touchmove', preventZoom, { passive: false });
        canvas.addEventListener('gesturestart', preventGestureZoom);
        canvas.addEventListener('gesturechange', preventGestureZoom);
        canvas.addEventListener('gestureend', preventGestureZoom);

        return () => {
            canvas.removeEventListener('touchstart', preventZoom);
            canvas.removeEventListener('touchmove', preventZoom);
            canvas.removeEventListener('gesturestart', preventGestureZoom);
            canvas.removeEventListener('gesturechange', preventGestureZoom);
            canvas.removeEventListener('gestureend', preventGestureZoom);
        };
    }, []);

    const handleNextBackground = () => {
        setCurrentBgIndex((prev) => (prev + 1) % CANVAS_BACKGROUNDS.length);
    };

    const handleAddText = () => {
        // TODO: Implement add text functionality
        console.log("Add text clicked");
    };

    const handleAddPhoto = () => {
        // TODO: Implement add photo functionality
        console.log("Add photo clicked");
    };

    const handleUpdateElement = (id: string, updates: Partial<CanvasElement>) => {
        setElements((prev) =>
            prev.map((el) => (el.id === id ? { ...el, ...updates } : el))
        );
    };

    const handleSelectElement = (id: string) => {
        setSelectedElementId(id);
    };

    const selectedElement = elements.find(el => el.id === selectedElementId);

    const moveableRef = useRef<Moveable>(null);

    useEffect(() => {
        // Force Moveable to update its rect when the selected element's properties change
        // This ensures handles stay synced if the element is modified by internal gestures
        if (moveableRef.current) {
            moveableRef.current.updateRect();
        }
    }, [selectedElement]);

    const handleCanvasClick = (e: React.MouseEvent) => {
        // Only deselect if clicking directly on the background or grid
        if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains("absolute")) {
            setSelectedElementId(null);
        }
    };

    return (
        <div className="w-full flex flex-col items-center justify-center py-8">
            {/* Toolbar Section */}
            <div className="w-full flex items-center justify-center gap-2 mb-4 px-16">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleNextBackground}
                    className="flex items-center gap-2"
                >
                    <RefreshCw className="size-4" />
                    <span>Background</span>
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddText}
                    className="flex items-center gap-2"
                >
                    <Type className="size-4" />
                    <span>Add Text</span>
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddPhoto}
                    className="flex items-center gap-2"
                >
                    <Image className="size-4" />
                    <span>Add Photo</span>
                </Button>
            </div>

            {/* Canvas Container with 9:16 aspect ratio */}
            <div
                ref={canvasRef}
                className="relative w-[80%] rounded-lg shadow-lg" // Removed overflow-hidden
                style={{
                    aspectRatio: "9 / 16",
                    maxHeight: "calc(100vh - 200px)",
                }}
                onClick={handleCanvasClick}
            >
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat rounded-lg overflow-hidden" // Added rounded/overflow here to clip background only
                    style={{
                        backgroundImage: `url(${CANVAS_BACKGROUNDS[currentBgIndex]})`,
                    }}
                />

                {/* Canvas Elements */}
                {elements.map((element) => (
                    <DraggableElement
                        key={element.id}
                        ref={(el) => {
                            elementRefs.current[element.id] = el;
                        }}
                        element={element}
                        isSelected={selectedElementId === element.id}
                        onSelect={() => handleSelectElement(element.id)}
                    />
                ))}

                {/* Moveable Controller */}
                {selectedElement && elementRefs.current[selectedElement.id] && (
                    <Moveable
                        ref={moveableRef}
                        target={elementRefs.current[selectedElement.id]}
                        draggable={true}
                        throttleDrag={0}
                        startDragRotate={0}
                        throttleDragRotate={0}
                        zoom={1}
                        origin={false}
                        padding={{ left: 0, top: 0, right: 0, bottom: 0 }}
                        onDrag={({ beforeTranslate }) => {
                            handleUpdateElement(selectedElement.id, {
                                x: beforeTranslate[0],
                                y: beforeTranslate[1],
                            });
                        }}
                        scalable={true}
                        keepRatio={true}
                        throttleScale={0}
                        renderDirections={["nw", "n", "ne", "w", "e", "sw", "s", "se"]}
                        onScale={({ drag, scale }) => {
                            handleUpdateElement(selectedElement.id, {
                                scale: scale[0],
                                x: drag.beforeTranslate[0],
                                y: drag.beforeTranslate[1],
                            });
                        }}
                        rotatable={true}
                        throttleRotate={0}
                        rotationPosition={"top"}
                        onRotate={({ beforeRotate }) => {
                            handleUpdateElement(selectedElement.id, {
                                rotation: beforeRotate,
                            });
                        }}
                        pinchable={true}
                        snappable={true}
                    />
                )}

                {/* Grid overlay */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-30"
                    style={{
                        backgroundImage: `
                            linear-gradient(to right, #00000020 1px, transparent 1px),
                            linear-gradient(to bottom, #00000020 1px, transparent 1px)
                        `,
                        backgroundSize: "40px 40px",
                    }}
                />
            </div>
        </div>
    );
}
