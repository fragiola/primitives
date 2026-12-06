// Checks of what a value is that hold for a node of any window. `instanceof Node` asks whether
// the value was made by this window's `Node`, which a node of an iframe or of a popup window was
// not: a press inside a popup rendered there would count as a press outside it.

/** Whether `value` is a DOM node, of this window or of another. */
export function isNode(value: unknown): value is Node {
    return (
        typeof value === "object" &&
        value !== null &&
        typeof (value as { nodeType?: unknown }).nodeType === "number"
    );
}

/** Whether `value` is an element, of this window or of another. */
export function isElement(value: unknown): value is Element {
    return isNode(value) && value.nodeType === 1;
}

/** Whether `value` is an HTML element (not an SVG or a MathML one), of this window or of another. */
export function isHTMLElement(value: unknown): value is HTMLElement {
    return (
        isElement(value) &&
        value.namespaceURI === "http://www.w3.org/1999/xhtml"
    );
}
