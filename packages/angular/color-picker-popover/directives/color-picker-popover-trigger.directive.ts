import { type AfterViewInit, computed, Directive, inject } from "@angular/core";
import {
    dataValues,
    registerHost,
    writeRenderedId,
} from "@fragiola/primitives-angular/internal";
import {
    ColorPickerPopoverRoot,
    type ColorPickerPopoverState,
} from "./color-picker-popover-root.directive.ts";

/**
 * Opens the picker's popup; its content is the app's (a `[colorSwatch]` of the picker's color):
 * `<button colorPickerPopoverTrigger>`. Disabled while the picker is. Its id is the consumer's
 * (static or bound), else a generated one.
 */
@Directive({
    selector: "[colorPickerPopoverTrigger]",
    exportAs: "colorPickerPopoverTrigger",
    host: {
        type: "button",
        "aria-haspopup": "dialog",
        "data-primitives-part": "color-picker-popover-trigger",
        "[attr.disabled]": "data().disabled",
        "[attr.aria-expanded]": "String(state().open)",
        "[attr.aria-controls]": "state().open ? root.overlay.popupId : null",
        "[attr.data-popup-open]": "data().open",
        "[attr.data-disabled]": "data().disabled",
        "(click)": "onClick($event)",
    },
})
export class ColorPickerPopoverTrigger implements AfterViewInit {
    private readonly readId: () => void;
    protected readonly root = inject(ColorPickerPopoverRoot);
    readonly state = computed<ColorPickerPopoverState>(() => this.root.state());
    protected readonly data = computed(() => dataValues(this.state()));
    protected readonly String = String;

    constructor() {
        const { overlay } = this.root;
        this.readId = writeRenderedId(
            registerHost(overlay.singleTrigger),
            overlay.triggerId,
            overlay.singleTriggerId,
        );
    }

    /** Reads a bound id, applied by now (the relations name the rendered id). */
    ngAfterViewInit(): void {
        this.readId();
    }

    protected onClick(event: MouseEvent): void {
        if (this.root.disabled()) {
            return;
        }
        this.root.overlay.setOpen(!this.state().open, "trigger-press", event);
    }
}
