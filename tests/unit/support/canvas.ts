import { vi } from "vitest";

type Pixel = (x: number, y: number, text: string) => number;

/**
 * A stand-in for the browser canvas the drawing scripts trace. `ink` says how covered a device
 * pixel is (0 to 1) once text has been drawn; images come out as a warm, left-to-right gradient.
 */
export function stubCanvas(ink: Pixel) {
  const measure = (text: string) => text.length * 50;
  const canvas = () => {
    const el = { width: 0, height: 0, getContext: () => context };
    let text: string | null = null;
    const nothing = () => {};
    const context = {
      fillRect: nothing,
      save: nothing,
      restore: nothing,
      translate: nothing,
      scale: nothing,
      measureText: (t: string) => ({ width: measure(t) }),
      fillText: (t: string) => void (text = t),
      drawImage: nothing,
      getImageData: (_x: number, _y: number, w: number, h: number) => {
        const data = new Uint8ClampedArray(w * h * 4);
        for (let y = 0; y < h; y++)
          for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            if (text === null) {
              const v = (x / (w - 1)) * 255;
              data.set([v, v * 0.6, v * 0.3, 255], i);
            } else data.fill(ink(x, y, text) * 255, i, i + 4);
          }
        return { data };
      },
    };
    return el;
  };
  vi.stubGlobal("document", { createElement: canvas });
  vi.stubGlobal("window", globalThis);
}
