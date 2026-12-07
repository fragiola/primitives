import { computed, Directive, inject } from "@angular/core";
import {
    injectHost,
    writeHostAttributes,
} from "@fragiola/primitives-angular/internal";
import { SelectRoot } from "./select-root.directive.ts";

/** The `listbox`, named by the trigger's labels (spec/select.md): `<div selectList>`. */
@Directive({
    selector: "[selectList]",
    exportAs: "selectList",
    host: {
        role: "listbox",
        "data-primitives-part": "select-list",
        "[attr.id]": "root.listId",
    },
})
export class SelectList {
    protected readonly root = inject(SelectRoot);
    readonly state = computed(() => ({ open: this.root.overlay.open() }));

    constructor() {
        writeHostAttributes(injectHost(), {
            "aria-labelledby": () => this.labelledBy(),
        });
    }

    /** The trigger's rendered id: the consumer's own, or the generated one. */
    protected labelledBy(): string | null {
        return (
            this.root.triggerElementId() ||
            this.root.overlay.trigger()?.id ||
            null
        );
    }
}
