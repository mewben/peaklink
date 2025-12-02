"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { ImageIcon, Type, RefreshCw, Copy, MoveUp, MoveDown, Trash2 } from "lucide-react";
import GestureElement from "./GestureElement";
import type { CanvasElement } from "./canvas-types";

// Re-export for convenience
export type { CanvasElement };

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
        y: 150,
        rotation: -5,
        scale: 1,
        zIndex: 3,
    },
];

export default function Canvas2() {
    const canvasRef = useRef<HTMLDivElement>(null);
    const [currentBgIndex, setCurrentBgIndex] = useState(0);
    const [elements, setElements] = useState<CanvasElement[]>(INITIAL_ELEMENTS);
    const [selectedElementId, setSelectedElementId] = useState<string | null>(null);

    const handleChangeBackground = () => {
        setCurrentBgIndex((prev) => (prev + 1) % CANVAS_BACKGROUNDS.length);
    };

    const handleAddPhoto = () => {
        const newElement: CanvasElement = {
            id: Date.now().toString(),
            type: 'image',
            content: 'https://firebasestorage.googleapis.com/v0/b/shopshelf.firebasestorage.app/o/stickers%2Fgid%3A%2F%2Fshopify%2FMediaImage%2F27348368490548.png?alt=media&token=a454f1f4171446bebf28c60855255551',
            x: 150,
            y: 200,
            rotation: 0,
            scale: 1,
            zIndex: Math.max(...elements.map(el => el.zIndex), 0) + 1,
            width: 200,
        };
        setElements([...elements, newElement]);
        setSelectedElementId(newElement.id);
    };

    const handleAddText = () => {
        const newElement: CanvasElement = {
            id: Date.now().toString(),
            type: 'text',
            content: 'New Text',
            x: 150,
            y: 200,
            rotation: 0,
            scale: 1,
            zIndex: Math.max(...elements.map(el => el.zIndex), 0) + 1,
        };
        setElements([...elements, newElement]);
        setSelectedElementId(newElement.id);
    };

    const handleDuplicate = () => {
        if (!selectedElementId) return;

        const selectedElement = elements.find(el => el.id === selectedElementId);
        if (!selectedElement) return;

        const newElement: CanvasElement = {
            ...selectedElement,
            id: Date.now().toString(),
            x: selectedElement.x + 20,
            y: selectedElement.y + 20,
            zIndex: Math.max(...elements.map(el => el.zIndex), 0) + 1,
        };
        setElements([...elements, newElement]);
        setSelectedElementId(newElement.id);
    };

    const handleBringForward = () => {
        if (!selectedElementId) return;

        setElements(prev => {
            const sorted = [...prev].sort((a, b) => a.zIndex - b.zIndex);
            const currentIndex = sorted.findIndex(el => el.id === selectedElementId);

            if (currentIndex < sorted.length - 1) {
                // Swap zIndex with next element
                const temp = sorted[currentIndex].zIndex;
                sorted[currentIndex].zIndex = sorted[currentIndex + 1].zIndex;
                sorted[currentIndex + 1].zIndex = temp;
            }

            return sorted;
        });
    };

    const handleSendBackward = () => {
        if (!selectedElementId) return;

        setElements(prev => {
            const sorted = [...prev].sort((a, b) => a.zIndex - b.zIndex);
            const currentIndex = sorted.findIndex(el => el.id === selectedElementId);

            if (currentIndex > 0) {
                // Swap zIndex with previous element
                const temp = sorted[currentIndex].zIndex;
                sorted[currentIndex].zIndex = sorted[currentIndex - 1].zIndex;
                sorted[currentIndex - 1].zIndex = temp;
            }

            return sorted;
        });
    };

    const handleDelete = () => {
        if (!selectedElementId) return;
        setElements(prev => prev.filter(el => el.id !== selectedElementId));
        setSelectedElementId(null);
    };

    const handleUpdateElement = (id: string, updates: Partial<CanvasElement>) => {
        console.log(`[Canvas2] handleUpdateElement called for ${id}:`, updates);
        setElements(prev => {
            const updated = prev.map(el => (el.id === id ? { ...el, ...updates } : el));
            console.log(`[Canvas2] New state after update:`, updated.map(e => ({ id: e.id, x: e.x, y: e.y })));
            return updated;
        });
    };

    const handleSelectElement = (id: string) => {
        setSelectedElementId(id);
    };

    const handleCanvasClick = (e: React.MouseEvent) => {
        // Only deselect if clicking directly on the canvas background
        if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains("canvas-bg")) {
            setSelectedElementId(null);
        }
    };

    const selectedElement = elements.find(el => el.id === selectedElementId);

    return (
        <div className="w-full flex flex-col items-center justify-center py-8">
            {/* Toolbar Section */}
            <TooltipProvider>
                <div className="w-full flex items-center justify-center gap-3 mb-4 px-4">
                    {/* Always visible button group */}
                    <div className="inline-flex rounded-md shadow-sm" role="group">
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={handleAddPhoto}
                                    className="rounded-r-none"
                                >
                                    <ImageIcon className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Add Photo</p>
                            </TooltipContent>
                        </Tooltip>

                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={handleAddText}
                                    className="rounded-none border-l-0"
                                >
                                    <Type className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Add Text</p>
                            </TooltipContent>
                        </Tooltip>

                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={handleChangeBackground}
                                    className="rounded-l-none border-l-0"
                                >
                                    <RefreshCw className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Change Background</p>
                            </TooltipContent>
                        </Tooltip>
                    </div>

                    {/* Context-sensitive button group - only visible when element is selected */}
                    {selectedElement && (
                        <div className="inline-flex rounded-md shadow-sm" role="group">
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={handleDuplicate}
                                        className="rounded-r-none"
                                    >
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Duplicate</p>
                                </TooltipContent>
                            </Tooltip>

                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={handleBringForward}
                                        className="rounded-none border-l-0"
                                    >
                                        <MoveUp className="h-4 w-4" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Bring Forward</p>
                                </TooltipContent>
                            </Tooltip>

                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={handleSendBackward}
                                        className="rounded-none border-l-0"
                                    >
                                        <MoveDown className="h-4 w-4" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Send Backward</p>
                                </TooltipContent>
                            </Tooltip>

                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={handleDelete}
                                        className="rounded-l-none border-l-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Delete</p>
                                </TooltipContent>
                            </Tooltip>
                        </div>
                    )}
                </div>
            </TooltipProvider>

            {/* Canvas Container with 9:16 aspect ratio */}
            <div
                ref={canvasRef}
                className="relative w-[90%] max-w-md rounded-lg shadow-lg overflow-hidden"
                style={{
                    aspectRatio: "9 / 16",
                    maxHeight: "calc(100vh - 200px)",
                }}
                onClick={handleCanvasClick}
            >
                {/* Background Image */}
                <div
                    className="canvas-bg absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url(${CANVAS_BACKGROUNDS[currentBgIndex]})`,
                    }}
                />

                {/* Canvas Elements */}
                {elements.map((element) => (
                    <GestureElement
                        key={element.id}
                        element={element}
                        isSelected={selectedElementId === element.id}
                        onSelect={() => handleSelectElement(element.id)}
                        onUpdate={(updates) => handleUpdateElement(element.id, updates)}
                    />
                ))}

                {/* Grid overlay */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-20"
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
