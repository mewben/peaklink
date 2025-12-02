export interface CanvasElement {
    id: string;
    type: 'image' | 'text';
    content: string; // URL for image, text content for text
    x: number;
    y: number;
    rotation: number;
    scale: number;
    zIndex: number;
    width?: number; // Optional, for initial sizing
    height?: number; // Optional, for initial sizing
}
