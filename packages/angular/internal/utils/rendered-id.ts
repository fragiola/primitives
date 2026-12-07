import type { WritableSignal } from "@angular/core";

/**
 * A part's rendered id, the one its relations point at (a field's `<label for>` and
 * `aria-labelledby`, a popup's `aria-labelledby`): the consumer's own `id`, static or bound, else
 * `generated` (as React's "the trigger's rendered id: the consumer's, else the generated one").
 * With no id yet, the host takes `generated` at once (a static id is already there) and `target`
 * gets it. The directive calls the returned `read` from its `ngAfterViewInit`, once its view applied
 * a bound id (`[id]`, `[attr.id]`), in the browser and on a server alike: a server render's
 * relations already name a bound id, so a hydration keeps them. In its directive's injection
 * context.
 */
export function writeRenderedId(
    host: HTMLElement,
    generated: string,
    target: WritableSignal<string | undefined>,
): () => void {
    const read = () => {
        if (host.id === "") {
            host.id = generated;
        }
        target.set(host.id);
    };
    read();
    return read;
}
