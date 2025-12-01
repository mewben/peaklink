"use client";

import { useRef } from "react";

export default function Canvas() {
    const canvasRef = useRef<HTMLDivElement>(null);

    return (
        <div className="w-full flex items-center justify-center py-4">
            {/* Canvas Container with 9:16 aspect ratio */}
            <div
                ref={canvasRef}
                className="relative w-full bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-lg shadow-lg overflow-hidden m-8"
                style={{
                    aspectRatio: "9 / 16",
                    maxHeight: "calc(100vh - 200px)",
                }}
            >
                {/* Canvas Content Area */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-gray-400 dark:text-gray-600">
                        <svg
                            className="w-16 h-16 mx-auto mb-4 opacity-50"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                        </svg>
                        <p className="text-sm font-medium">Your canvas is ready</p>
                        <p className="text-xs mt-1">9:16 aspect ratio</p>
                    </div>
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
