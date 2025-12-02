"use client";

import React, { useEffect, useRef } from 'react';
import { useSpring, animated } from '@react-spring/web';
import { createUseGesture, dragAction, pinchAction } from '@use-gesture/react';
import type { CanvasElement } from './canvas-types';

const useGesture = createUseGesture([dragAction, pinchAction]);

interface GestureElementProps {
    element: CanvasElement;
    isSelected: boolean;
    onSelect: () => void;
    onUpdate: (updates: Partial<CanvasElement>) => void;
}

export default function GestureElement({ element, isSelected, onSelect, onUpdate }: GestureElementProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isGesturingRef = useRef(false);
    const elementRef = useRef(element);

    // Keep elementRef in sync with latest element props
    useEffect(() => {
        console.log(`[${element.id}] Updating elementRef from:`, elementRef.current, 'to:', element);
        elementRef.current = element;
    }, [element]);

    // Prevent default gesture events to avoid browser zoom
    useEffect(() => {
        const handler = (e: Event) => e.preventDefault();
        document.addEventListener('gesturestart', handler);
        document.addEventListener('gesturechange', handler);
        document.addEventListener('gestureend', handler);
        return () => {
            document.removeEventListener('gesturestart', handler);
            document.removeEventListener('gesturechange', handler);
            document.removeEventListener('gestureend', handler);
        };
    }, []);

    const [style, api] = useSpring(() => ({
        x: element.x,
        y: element.y,
        scale: element.scale,
        rotateZ: element.rotation,
        config: { tension: 300, friction: 30 },
    }));

    // Only sync from props when not actively gesturing
    useEffect(() => {
        if (!isGesturingRef.current) {
            console.log(`[${element.id}] SYNCING from props:`, { x: element.x, y: element.y, scale: element.scale, rotation: element.rotation });
            console.log(`[${element.id}] Current spring values BEFORE sync:`, { x: style.x.get(), y: style.y.get() });
            api.start({
                x: element.x,
                y: element.y,
                scale: element.scale,
                rotateZ: element.rotation,
                immediate: true,
            });
            // Log after a brief delay to see if spring updated
            setTimeout(() => {
                console.log(`[${element.id}] Spring values AFTER sync:`, { x: style.x.get(), y: style.y.get() });
            }, 50);
        } else {
            console.log(`[${element.id}] SKIPPING sync (currently gesturing)`);
        }
    }, [element.x, element.y, element.scale, element.rotation, api, element.id]);

    useGesture(
        {
            onDrag: ({ pinching, cancel, offset: [x, y], first, last }) => {
                if (pinching) return cancel();

                if (first) {
                    isGesturingRef.current = true;
                    console.log(`[${element.id}] DRAG START - starting from:`, [elementRef.current.x, elementRef.current.y]);
                }

                api.start({ x, y, immediate: true });

                if (last) {
                    isGesturingRef.current = false;
                    console.log(`[${element.id}] DRAG END - calling onUpdate with:`, { x, y });
                    onUpdate({ x, y });
                }
            },
            onPinch: ({ origin: [ox, oy], first, movement: [ms], offset: [s, a], memo, last }) => {
                if (first) {
                    isGesturingRef.current = true;
                    const { width, height, x, y } = ref.current!.getBoundingClientRect();
                    const tx = ox - (x + width / 2);
                    const ty = oy - (y + height / 2);
                    memo = [elementRef.current.x, elementRef.current.y, tx, ty];
                }

                const x = memo[0] - (ms - 1) * memo[2];
                const y = memo[1] - (ms - 1) * memo[3];
                api.start({ scale: s, rotateZ: a, x, y, immediate: true });

                if (last) {
                    isGesturingRef.current = false;
                    onUpdate({ scale: s, rotation: a, x, y });
                }
                return memo;
            },
        },
        {
            target: ref,
            drag: {
                from: () => {
                    const from: [number, number] = [elementRef.current.x, elementRef.current.y];
                    console.log(`[${element.id}] drag.from() called, returning:`, from);
                    return from;
                },
                filterTaps: true
            },
            pinch: { scaleBounds: { min: 0.5, max: 3 }, rubberband: false },
        }
    );

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onSelect();
    };

    const baseStyle = {
        position: 'absolute' as const,
        left: 0,
        top: 0,
        touchAction: 'none',
        cursor: 'pointer',
        zIndex: element.zIndex,
    };

    if (element.type === 'image') {
        return (
            <animated.div
                ref={ref}
                style={{ ...baseStyle, ...style }}
                onClick={handleClick}
                className="transition-shadow hover:shadow-lg"
            >
                <img
                    src={element.content}
                    alt="Canvas element"
                    style={{
                        width: element.width ? `${element.width}px` : '200px',
                        height: 'auto',
                        pointerEvents: 'none',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                        border: isSelected ? '3px solid #4F46E5' : '2px solid transparent',
                    }}
                    draggable={false}
                />
            </animated.div>
        );
    }

    if (element.type === 'text') {
        return (
            <animated.div
                ref={ref}
                style={{ ...baseStyle, ...style }}
                onClick={handleClick}
                className="transition-shadow hover:shadow-lg"
            >
                <div
                    style={{
                        fontSize: '32px',
                        fontWeight: 'bold',
                        color: 'white',
                        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                        padding: '8px 16px',
                        whiteSpace: 'nowrap',
                        border: isSelected ? '3px solid #4F46E5' : '2px solid transparent',
                        borderRadius: '4px',
                    }}
                >
                    {element.content}
                </div>
            </animated.div>
        );
    }

    return null;
}
