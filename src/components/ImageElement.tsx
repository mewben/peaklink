'use client'

import { animated } from "@react-spring/web"
import { CanvasElement } from "./canvas-types"
import { useAtomValue } from "jotai"
import { selectedElementAtom } from "@/lib/canvas-atom"
import { cn } from "@/lib/utils"

export const ImageElement = ({ element, ref, style }: { element: CanvasElement, ref: React.RefObject<HTMLDivElement | null>, style: any }) => {
    const selectedElement = useAtomValue(selectedElementAtom)
    const isSelected = selectedElement?.id === element.id
    return (
        <animated.div
            ref={ref} style={style} className={cn({
                'select-none touch-none border border-dashed border-transparent rounded cursor-pointer': true,
                'border-blue-700': isSelected
            })}>
            <img
                src={element.content}
                alt="Canvas element"
                style={{
                    width: element.width ? `${element.width}px` : "200px",
                    height: "auto",
                    pointerEvents: "none",
                }}
                className="select-none touch-none cursor-pointer"
                draggable={false}
            />
        </animated.div>
    )
}