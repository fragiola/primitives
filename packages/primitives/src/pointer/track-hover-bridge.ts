import { isNode } from "../layers/dom-node.ts";
import { isInHoverBridge } from "./hover-bridge.ts";
import { watchPointerExit } from "./watch-pointer-exit.ts";

export interface HoverBridgeCallbacks {
    /** The pointer moved over the trigger, the popup or the gap between them. */
    inside: () => void;
    /** The pointer moved anywhere else, or left the document (the window or the iframe). */
    outside: () => void;
}

/**
 * Follows the pointer while a hover-opened tooltip is open (spec/tooltip.md, "Pointer"): every
 * move of the document's pointer reports whether it is in the hover bridge of `trigger` and
 * `popup` (`isInHoverBridge`), or over the trigger alone while there is no popup yet; the pointer
 * leaving the document at once (`watchPointerExit`) is outside. It holds no
 * state: the framework decides what a move means (cancel or start the close delay). Returns the
 * cleanup.
 */
export function trackHoverBridge(
    trigger: Element,
    popup: Element | null,
    callbacks: HoverBridgeCallbacks,
): () => void {
    const doc = trigger.ownerDocument;
    const onMove = (event: PointerEvent) => {
        const point = { x: event.clientX, y: event.clientY };
        const inside =
            popup !== null
                ? isInHoverBridge(point, trigger, popup)
                : isNode(event.target) && trigger.contains(event.target);
        if (inside) {
            callbacks.inside();
        } else {
            callbacks.outside();
        }
    };
    doc.addEventListener("pointermove", onMove);
    const stopExit = watchPointerExit(doc, () => callbacks.outside());
    return () => {
        doc.removeEventListener("pointermove", onMove);
        stopExit();
    };
}
