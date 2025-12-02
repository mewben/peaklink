"use client";

import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw, Type, Image } from "lucide-react";
import DraggableElement from "./DraggableElement";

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
        width: 300,
        height: 200,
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
        width: 300,
        height: 200,
    },
    {
        id: '3',
        type: 'text',
        content: 'My New Finds',
        x: 100,
        y: 100,
        rotation: -5,
        scale: 1.2,
        zIndex: 3,
    },
];

export default function Canvas() {
    const canvasRef = useRef<HTMLDivElement>(null);
    const [currentBgIndex, setCurrentBgIndex] = useState(0);
    const [elements, setElements] = useState<CanvasElement[]>(INITIAL_ELEMENTS);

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
                className="relative w-[80%] rounded-lg shadow-lg overflow-hidden"
                style={{
                    aspectRatio: "9 / 16",
                    maxHeight: "calc(100vh - 200px)",
                    touchAction: "none",
                }}
            >
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url(${CANVAS_BACKGROUNDS[currentBgIndex]})`,
                    }}
                />

                {/* Canvas Elements */}
                {elements.map((element) => (
                    <DraggableElement
                        key={element.id}
                        element={element}
                        onUpdate={handleUpdateElement}
                    />
                ))}

                {/* Grid overlay for design guidance (optional) */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-10"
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
