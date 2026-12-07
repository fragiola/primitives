import { Directive, signal } from "@angular/core";
import {
    injectHost,
    writeHostAttributes,
} from "@fragiola/primitives-angular/internal";

/** A `group` of items, named by its GroupLabel (spec/select.md): `<div selectGroup>`. */
@Directive({
    selector: "[selectGroup]",
    exportAs: "selectGroup",
    host: {
        role: "group",
        "data-primitives-part": "select-group",
    },
})
export class SelectGroup {
    readonly labelId = signal<string | undefined>(undefined);

    constructor() {
        writeHostAttributes(injectHost(), {
            "aria-labelledby": () => this.labelId() ?? null,
        });
    }
}
