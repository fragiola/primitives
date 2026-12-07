import { afterNextRender, type WritableSignal } from "@angular/core";

/**
 * A part's rendered id, the one its relations point at (a field's `<label for>` and
 * `aria-labelledby`, a popup's `aria-labelledby`): the consumer's own `id`, static or bound, else
 * `generated` (as React's "the trigger's rendered id: the consumer's, else the generated one").
 * With no id yet, the host takes `generated` at once (a static id is already there, so a server
 * render has the right one); it is read again after the first render, where a bound id (`[id]`,
 * `[attr.id]`) has been applied. `target` gets the rendered id. In its directive's injection
 * context.
 */
export function writeRenderedId(
    host: HTMLElement,
    generated: string,
    target: WritableSignal<string | undefined>,
): void {
    if (host.id === "") {
        host.id = generated;
    }
    target.set(host.id);
    afterNextRender(() => {
        if (host.id === "") {
            host.id = generated;
        }
        target.set(host.id);
    });
}
