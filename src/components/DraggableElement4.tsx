import { animated, useSpring } from "@react-spring/web";
import { CanvasElement } from "./canvas-types";
import { createUseGesture, dragAction, pinchAction } from "@use-gesture/react";
import { useEffect, useRef, useState } from "react";
import { useAtom, useSetAtom } from "jotai";
import { selectedElementAtom } from "@/lib/canvas-atom";
import { ImageElement } from "./ImageElement";
import { TextElement } from "./TextElement";

const useGesture = createUseGesture([dragAction, pinchAction])

interface DraggableElement4Props {
    element: CanvasElement;
    onUpdate: (id: string, updates: Partial<CanvasElement>) => void;
    maxZIndex: number;
}

export const DraggableElement4 = ({ element, onUpdate, maxZIndex }: DraggableElement4Props) => {
    const elementRef = useRef<HTMLDivElement>(null);
    const setSelectedElement = useSetAtom(selectedElementAtom);

    const [style, api] = useSpring(() => ({
        key: element.id,
        x: element.x,
        y: element.y,
        scale: element.scale,
        rotateZ: element.rotation,
        // config: { tension: 300, friction: 30 },
    }), [element.x, element.y, element.scale, element.rotation]);


    useGesture(
        {
            // onHover: ({ active, event }) => console.log('hover', event, active),
            // onMove: ({ event }) => console.log('move', event),
            onDrag: ({ pinching, cancel, offset: [x, y], last, ...rest }) => {
                if (pinching) return cancel()
                api.start({ x, y, immediate: true })
                if (last) {
                    onUpdate(element.id, { x, y })
                }
            },
            onPinch: ({ origin: [ox, oy], first, movement: [ms], offset: [s, a], last, memo }) => {
                if (first) {
                    const { width, height, x, y } = elementRef.current!.getBoundingClientRect()
                    const tx = ox - (x + width / 2)
                    const ty = oy - (y + height / 2)
                    memo = [style.x.get(), style.y.get(), tx, ty]
                }

                const x = memo[0] - (ms - 1) * memo[2]
                const y = memo[1] - (ms - 1) * memo[3]
                api.start({ scale: s, rotateZ: a, x, y, immediate: true })

                if (last) {
                    onUpdate(element.id, { scale: s, rotation: a, x, y })
                }
                return memo
            },
            onClick: ({ event }) => {
                event.stopPropagation()
                event.preventDefault()
                setSelectedElement(element)
            },
        },
        {
            target: elementRef,
            drag: { from: () => [style.x.get(), style.y.get()] },
            pinch: { scaleBounds: { min: 0.1, max: 3 }, rubberband: false },
        }
    )

    const baseStyle = {
        zIndex: element.zIndex,
        position: 'absolute' as const,
        top: 0,
        left: 0,
    }

    if (element.type === "image") {
        return <ImageElement element={element} ref={elementRef} style={{ ...baseStyle, ...style }} />
    }

    if (element.type === "text") {
        return <TextElement element={element} ref={elementRef} style={{ ...baseStyle, ...style }} />
    }

    return null
}