'use client'

import { useEffect, useRef, useState } from "react";
import { DraggableElement4 } from "./DraggableElement4";
import { CanvasElement } from "./canvas-types";
import { ToolbarSection } from "./ToolbarSection";
import { useSetAtom } from "jotai";
import { selectedElementAtom } from "@/lib/canvas-atom";
import { Button } from "./ui/button";
import html2canvas from "html2canvas-pro";

// Array of background images
const CANVAS_BACKGROUNDS = [
    "/peak-bg-1.png",
    "/peak-bg-2.png",
];

const PRODUCTS = [
    '/1.png',
    '/2.png',
    '/3.png',
    '/4.png',
    '/5.png',
]


const INITIAL_ELEMENTS: CanvasElement[] = [
    {
        id: '1',
        type: 'image',
        content: PRODUCTS[0],
        x: 50,
        y: 160,
        rotation: 0,
        scale: 1,
        zIndex: 1,
        width: 100,
    },
    {
        id: '2',
        type: 'image',
        content: PRODUCTS[1],
        x: 70,
        y: 180,
        rotation: 10,
        scale: 1,
        zIndex: 2,
        width: 100,
    },
    {
        id: '3',
        type: 'text',
        content: 'Peak Story',
        x: 70,
        y: 70,
        rotation: -5,
        scale: 1,
        zIndex: 3,
    }, {
        id: '4',
        type: 'image',
        content: PRODUCTS[2],
        x: 70,
        y: 180,
        rotation: 10,
        scale: 1,
        zIndex: 4,
        width: 100,
    }, {
        id: '5',
        type: 'image',
        content: PRODUCTS[3],
        x: 70,
        y: 180,
        rotation: 10,
        scale: 1,
        zIndex: 5,
        width: 100,
    }
    , {
        id: '6',
        type: 'image',
        content: PRODUCTS[4],
        x: 70,
        y: 180,
        rotation: 10,
        scale: 1,
        zIndex: 6,
        width: 100,
    },
];

export const Canvas4 = () => {
    const canvasRef = useRef<HTMLDivElement>(null);
    const [elements, setElements] = useState<CanvasElement[]>(INITIAL_ELEMENTS);
    const [currentBgIndex, setCurrentBgIndex] = useState(0);
    const setSelectedElement = useSetAtom(selectedElementAtom);

    useEffect(() => {
        const handler = (e: Event) => e.preventDefault()
        document.addEventListener('gesturestart', handler)
        document.addEventListener('gesturechange', handler)
        document.addEventListener('gestureend', handler)
        return () => {
            document.removeEventListener('gesturestart', handler)
            document.removeEventListener('gesturechange', handler)
            document.removeEventListener('gestureend', handler)
        }
    }, [])

    const handleUpdateElement = (id: string, updates: Partial<CanvasElement>) => {
        setElements((prev) =>
            prev.map((el) => (el.id === id ? { ...el, ...updates } : el))
        );
    };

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
            width: 100,
        };
        setElements([...elements, newElement]);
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
    };

    const handleDuplicate = (selectedElementId: string) => {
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
        setSelectedElement(newElement);
    };

    const handleBringForward = (selectedElementId: string) => {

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

    const handleSendBackward = (selectedElementId: string) => {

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

    const handleDelete = (selectedElementId: string) => {
        if (!selectedElementId) return;
        setElements(prev => prev.filter(el => el.id !== selectedElementId));
    };

    const handleCanvasClick = (e: React.MouseEvent) => {
        // Only deselect if clicking directly on the canvas background
        if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains("canvas-bg")) {
            setSelectedElement(null);
        }
    };

    const handleClickNext = () => {
        if (!canvasRef.current) return;

        setSelectedElement(null);

        setTimeout(async () => {
            if (!canvasRef.current) return;
            try {
                const canvas = await html2canvas(canvasRef.current, {
                    useCORS: true,
                    backgroundColor: null,
                });

                const link = document.createElement('a');
                link.download = 'canvas-export.png';
                link.href = canvas.toDataURL();
                link.click();
            } catch (error) {
                console.error('Export failed:', error);
                alert('error');
            } finally {
                // setIsExporting(false);
            }

        }, 100);
    };

    return (
        <>
            <div className="w-full flex flex-col items-center justify-center py-4">
                <ToolbarSection
                    handleAddPhoto={handleAddPhoto}
                    handleAddText={handleAddText}
                    handleChangeBackground={handleChangeBackground}
                    handleDuplicate={handleDuplicate}
                    handleBringForward={handleBringForward}
                    handleSendBackward={handleSendBackward}
                    handleDelete={handleDelete}
                />
                <div
                    ref={canvasRef}
                    className="relative w-[70%] rounded-lg shadow-lg max-w-md overflow-hidden"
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
                    {/* Canvas Container with 9:16 aspect ratio */}
                    {/* Canvas Elements */}
                    {elements.map((element) => (
                        <DraggableElement4
                            key={element.id}
                            element={element}
                            onUpdate={handleUpdateElement}
                            maxZIndex={Math.max(...elements.map(el => el.zIndex), 0)}
                        />
                    ))}
                </div>

            </div>
            <div className="absolute bottom-6 left-0 right-0 w-full p-6">
                <Button variant="default" className="w-full rounded-full" size="lg" onClick={handleClickNext}>Next</Button>
            </div>
        </>
    )
}