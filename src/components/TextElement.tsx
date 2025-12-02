'use client'

import { animated } from "@react-spring/web"
import { CanvasElement } from "./canvas-types"
import { useAtomValue } from "jotai"
import { selectedElementAtom } from "@/lib/canvas-atom"
import { cn } from "@/lib/utils"

export const TextElement = ({ element, ref, style }: { element: CanvasElement, ref: React.RefObject<HTMLDivElement | null>, style: any }) => {
    const selectedElement = useAtomValue(selectedElementAtom)
    const isSelected = selectedElement?.id === element.id
    return (
        <animated.div
            ref={ref} style={style} className={cn({
                'select-none touch-none border border-dashed border-transparent rounded': true,
                'border-blue-700': isSelected
            })}>
            <div className="text-4xl font-extrabold tracking-tight text-balance rounded-md cursor-pointer">
                {element.content}
            </div>

        </animated.div>
    )
}