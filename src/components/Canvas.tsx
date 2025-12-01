"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw, Type, Image } from "lucide-react";

// Array of background images
const CANVAS_BACKGROUNDS = [
    "/peak-bg-1.png",
    "/peak-bg-2.png",
];

export default function Canvas() {
    const canvasRef = useRef<HTMLDivElement>(null);
    const [currentBgIndex, setCurrentBgIndex] = useState(0);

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

    return (
        <div className="w-full flex flex-col items-center justify-center py-8">
            {/* Toolbar Section */}
            <div className="w-full flex items-center justify-center gap-2 mb-4 px-8">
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
                }}
            >
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url(${CANVAS_BACKGROUNDS[currentBgIndex]})`,
                    }}
                />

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
