import { Directive, signal } from "@angular/core";
import {
    injectHost,
    writeHostAttributes,
} from "@fragiola/primitives-angular/internal";

/** A `group` of items, named by its GroupLabel (spec/listbox.md): `<div listboxGroup>`. */
@Directive({
    selector: "[listboxGroup]",
    exportAs: "listboxGroup",
    host: {
        role: "group",
        "data-primitives-part": "listbox-group",
    },
})
export class ListboxGroup {
    readonly labelId = signal<string | undefined>(undefined);

    constructor() {
        writeHostAttributes(injectHost(), {
            "aria-labelledby": () => this.labelId() ?? null,
        });
    }
}
