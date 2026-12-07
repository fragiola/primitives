import { Directive, inject, signal } from "@angular/core";
import {
    injectHost,
    writeHostAttributes,
} from "@fragiola/primitives-angular/internal";
import { MenuRootBase } from "./menu-root-base.ts";

/** Groups items under its GroupLabel: `<div menuGroup>`. */
@Directive({
    selector: "[menuGroup]",
    exportAs: "menuGroup",
    host: {
        role: "group",
        "[attr.data-primitives-part]": "part",
    },
})
export class MenuGroup {
    readonly labelId = signal<string | undefined>(undefined);
    protected readonly part =
        inject(MenuRootBase, { optional: true })?.part("group") ?? "menu-group";

    constructor() {
        writeHostAttributes(injectHost(), {
            "aria-labelledby": () => this.labelId() ?? null,
        });
    }
}
