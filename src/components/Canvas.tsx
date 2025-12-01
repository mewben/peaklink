"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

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

    return (
        <div className="w-full flex items-center justify-center py-4">
            {/* Canvas Container with 9:16 aspect ratio */}
            <div
                ref={canvasRef}
                className="relative w-full rounded-lg shadow-lg overflow-hidden m-8"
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

                {/* Background Change Button */}
                <div className="absolute top-4 right-4 z-10">
                    <Button
                        variant="secondary"
                        size="icon"
                        onClick={handleNextBackground}
                        className="bg-white/80 hover:bg-white/90 dark:bg-black/80 dark:hover:bg-black/90 backdrop-blur-sm shadow-md"
                    >
                        <RefreshCw className="size-4" />
                    </Button>
                </div>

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
