import { DestroyRef, effect, inject, signal, untracked } from "@angular/core";
import { ownAttribute } from "./own-attribute.ts";

/** The attributes a part writes on its host, each from a getter; `null` writes none. */
export type HostAttributes = Partial<Record<string, () => string | null>>;

export interface HostAttributesOptions {
    /**
     * The id-list attributes whose consumer value the part's joins instead of replacing it
     * (a Tooltip Trigger's `aria-describedby`: the consumer's description, then the tooltip).
     */
    join?: readonly string[];
}

interface Written {
    /** The consumer's static attribute, which is never followed. */
    fixed: boolean;
    /** The consumer's value, static or bound, `null` for none. */
    own: string | null;
    /** What this wrote last, `null` for nothing. */
    written: string | null;
}

/**
 * Writes a part's own attributes on its host (`role`, `type`, `aria-label`, `aria-labelledby`,
 * `aria-describedby`, ...), in its directive's injection context, so the consumer's own attribute
 * wins, as in React and Vue (their props merge: the consumer's win; spec/README.md). A host binding
 * cannot do it: when the consumer binds the same attribute (`[attr.role]`), Angular applies the
 * directive's host binding over the template's.
 *
 * A static attribute is the consumer's for good. A bound one is read live: a binding is applied
 * after the directive's first effect run and a later change is no input of the part's, so the
 * attributes are followed by a `MutationObserver` in the browser (as Slider's Thumb,
 * docs/decisions.md "A bound Thumb name"). A value other than the one this wrote is the consumer's,
 * but the part's own value (a server render wrote it before a hydration); a consumer's binding
 * that goes back to `null` gives the attribute back to the part. The effect also runs on a server,
 * so a server render carries the part's attributes.
 */
export function writeHostAttributes(
    host: HTMLElement,
    attributes: HostAttributes,
    options: HostAttributesOptions = {},
): void {
    const join = options.join ?? [];
    const states = new Map<string, Written>();
    for (const name of Object.keys(attributes)) {
        const own = ownAttribute(name);
        // a static attribute that replaces the part's: nothing to write
        if (own === null || join.includes(name)) {
            states.set(name, { fixed: own !== null, own, written: null });
        }
    }
    if (states.size === 0) {
        return;
    }
    const changes = signal(0);
    const Observer = host.ownerDocument.defaultView?.MutationObserver;
    if (Observer !== undefined) {
        const observer = new Observer(() =>
            changes.update((count) => count + 1),
        );
        observer.observe(host, {
            attributes: true,
            attributeFilter: [...states.keys()],
        });
        inject(DestroyRef).onDestroy(() => observer.disconnect());
    }
    effect(() => {
        changes();
        const values = [...states.keys()].map(
            (name) => [name, attributes[name]?.() ?? null] as const,
        );
        untracked(() => {
            for (const [name, part] of values) {
                const state = states.get(name) as Written;
                const current = host.getAttribute(name);
                if (!state.fixed && current !== state.written) {
                    state.own = current === part ? null : current;
                }
                const next = join.includes(name)
                    ? [state.own, part].filter(Boolean).join(" ") || null
                    : (state.own ?? part);
                // the same value is not written again: each write is a mutation the observer
                // reports
                if (next === null) {
                    if (current !== null) {
                        host.removeAttribute(name);
                    }
                } else if (current !== next) {
                    host.setAttribute(name, next);
                }
                state.written = next;
            }
        });
    });
}
