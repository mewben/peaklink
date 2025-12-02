'use client'

import { Copy, ImageIcon, MoveDown, MoveUp, RefreshCw, Trash2, Type } from "lucide-react"
import { Button } from "./ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip"
import { useAtomValue } from "jotai"
import { selectedElementAtom } from "@/lib/canvas-atom"

export const ToolbarSection = ({
    handleAddPhoto,
    handleAddText,
    handleChangeBackground,
    handleDuplicate,
    handleBringForward,
    handleSendBackward,
    handleDelete,
}: {
    handleAddPhoto: () => void
    handleAddText: () => void
    handleChangeBackground: () => void
    handleDuplicate: (selectedElementId: string) => void
    handleBringForward: (selectedElementId: string) => void
    handleSendBackward: (selectedElementId: string) => void
    handleDelete: (selectedElementId: string) => void
}) => {
    const selectedElement = useAtomValue(selectedElementAtom)

    return (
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
                                    onClick={() => handleDuplicate(selectedElement.id)}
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
                                    onClick={() => handleBringForward(selectedElement.id)}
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
                                    onClick={() => handleSendBackward(selectedElement.id)}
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
                                    onClick={() => handleDelete(selectedElement.id)}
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
    )
}