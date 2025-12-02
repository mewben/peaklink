import { CanvasElement } from "@/components/canvas-types";
import { atom } from "jotai";

export const selectedElementAtom = atom<CanvasElement | null>(null);