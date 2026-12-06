import { afterEach, describe, expect, it, vi } from "vitest";
import { trapFocus } from "../src/focus/focus-trap.ts";
import { inertOutside } from "../src/inert/inert-outside.ts";
import { isElement, isHTMLElement, isNode } from "../src/layers/dom-node.ts";
import { watchFocusOutside } from "../src/layers/focus-outside.ts";
import { interceptEscape } from "../src/layers/intercept-escape.ts";
import { pushLayer } from "../src/layers/layer-stack.ts";
import { startDrag } from "../src/pointer/drag-session.ts";

// Issue #141, site/docs/api/toolkit.mdx: the toolkit works on the elements of an iframe or of a
// popup window while its own code runs in the host page. The test's globals (`Node`, `Element`,
// `KeyboardEvent`, `window`) are the host window's; every element here belongs to another one.

const cleanups: (() => void)[] = [];
afterEach(() => {
    for (const cleanup of cleanups.splice(0).reverse()) {
        cleanup();
    }
});

function page(): { view: Window; doc: Document; popup: HTMLElement } {
    // an iframe's window has constructors of its own
    const frame = document.createElement("iframe");
    document.body.append(frame);
    cleanups.push(() => frame.remove());
    const view = frame.contentWindow as Window;
    const doc = view.document;
    doc.body.innerHTML = `
        <main><button id="page">page</button></main>
        <div id="popup"><button id="first">first</button><button id="last">last</button></div>
    `;
    return { view, doc, popup: byId(doc, "popup") };
}

function byId(doc: Document, id: string): HTMLElement {
    const element = doc.getElementById(id);
    if (element === null) {
        throw new Error(`no #${id}`);
    }
    return element;
}

/** An event made by the other window, as the browser makes the ones it dispatches there. */
function eventOf(view: Window, type: string, init: object = {}): Event {
    const Constructor = (view as unknown as { Event: typeof Event }).Event;
    return Object.assign(
        new Constructor(type, { bubbles: true, cancelable: true }),
        init,
    );
}

describe("elements of another window", () => {
    it("are not instances of this window's constructors (what the test stands on)", () => {
        const { doc, popup } = page();
        expect(popup instanceof Node).toBe(false);
        expect(popup instanceof HTMLElement).toBe(false);
        expect(doc).not.toBe(document);
    });

    it("are told apart by what they are", () => {
        const { doc, popup } = page();
        expect(isNode(popup)).toBe(true);
        expect(isNode(doc.createTextNode("text"))).toBe(true);
        expect(isElement(popup)).toBe(true);
        expect(isElement(doc.createTextNode("text"))).toBe(false);
        expect(isHTMLElement(popup)).toBe(true);
        const svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
        expect(isElement(svg)).toBe(true);
        expect(isHTMLElement(svg)).toBe(false);
        for (const other of [null, undefined, "div", 1, {}, doc.defaultView]) {
            expect(isNode(other)).toBe(false);
        }
        // and the same for this window's own
        expect(isHTMLElement(document.createElement("div"))).toBe(true);
    });

    it("a press inside a layer is not an outside press; one outside is", () => {
        const { view, doc, popup } = page();
        const onOutsidePress = vi.fn();
        const layer = pushLayer(doc, {
            elements: () => [popup],
            onOutsidePress,
        });
        cleanups.push(() => layer.remove());
        byId(doc, "first").dispatchEvent(eventOf(view, "pointerdown"));
        expect(onOutsidePress).not.toHaveBeenCalled();
        byId(doc, "page").dispatchEvent(eventOf(view, "pointerdown"));
        expect(onOutsidePress).toHaveBeenCalledTimes(1);
    });

    it("the page outside a modal is made inert, and restored", () => {
        const { doc, popup } = page();
        const main = doc.querySelector("main") as HTMLElement;
        const restore = inertOutside([popup]);
        expect(main.hasAttribute("inert")).toBe(true);
        expect(popup.hasAttribute("inert")).toBe(false);
        restore();
        expect(main.hasAttribute("inert")).toBe(false);
    });

    it("focus leaving the watched elements is reported, focus inside them is not", () => {
        const { doc, popup } = page();
        const onFocusOutside = vi.fn();
        cleanups.push(watchFocusOutside(doc, () => [popup], onFocusOutside));
        byId(doc, "first").focus();
        expect(onFocusOutside).not.toHaveBeenCalled();
        byId(doc, "page").focus();
        expect(onFocusOutside).toHaveBeenCalledTimes(1);
    });

    it("a focus trap keeps focus that moves inside it, and takes back focus that escapes", () => {
        const { doc, popup } = page();
        cleanups.push(trapFocus(popup));
        byId(doc, "first").focus();
        byId(doc, "last").focus();
        expect(doc.activeElement?.id).toBe("last");
        byId(doc, "page").focus();
        expect(popup.contains(doc.activeElement)).toBe(true);
    });

    it("Escape is intercepted before the layers", () => {
        const { view, doc, popup } = page();
        const onEscape = vi.fn();
        const layerEscape = vi.fn();
        const layer = pushLayer(doc, {
            elements: () => [popup],
            onEscape: layerEscape,
        });
        cleanups.push(() => layer.remove());
        cleanups.push(interceptEscape(doc, onEscape));
        doc.dispatchEvent(eventOf(view, "keydown", { key: "Escape" }));
        expect(onEscape).toHaveBeenCalledTimes(1);
        expect(layerEscape).not.toHaveBeenCalled();
    });

    it("a drag follows the pointer through the element's own window", () => {
        const { view, doc } = page();
        const thumb = byId(doc, "first");
        const onMove = vi.fn();
        const onEnd = vi.fn();
        const down = eventOf(view, "pointerdown", { pointerId: 7 });
        cleanups.push(
            startDrag(thumb, down as PointerEvent, { onMove, onEnd }),
        );
        // on this window, nothing: the drag listens where the element lives
        window.dispatchEvent(
            Object.assign(new Event("pointermove"), { pointerId: 7 }),
        );
        expect(onMove).not.toHaveBeenCalled();
        view.dispatchEvent(eventOf(view, "pointermove", { pointerId: 7 }));
        expect(onMove).toHaveBeenCalledTimes(1);
        view.dispatchEvent(eventOf(view, "pointerup", { pointerId: 7 }));
        expect(onEnd).toHaveBeenCalledTimes(1);
    });
});
