import {
    afterRenderEffect,
    computed,
    Directive,
    inject,
    input,
    untracked,
} from "@angular/core";
import { focusInitial, trapFocus } from "@fragiola/primitives/focus";
import { inertOutside } from "@fragiola/primitives/inert";
import { openOverlaySession } from "@fragiola/primitives/overlay";
import { lockScroll } from "@fragiola/primitives/scroll-lock";
import {
    dataValues,
    type FocusTarget,
    injectHost,
    registerHost,
    resolveFocusTarget,
    writeHostAttributes,
} from "@fragiola/primitives-angular/internal";
import { DIALOG_NESTING } from "../utils/dialog-nesting.ts";
import { DialogRootBase } from "./dialog-root-base.ts";

export interface DialogPopupState {
    open: boolean;
    nested: boolean;
    nestedDialogOpen: boolean;
}

// a press on the backdrop or the viewport blurs the page: focus returns once the press has ended
const RETURNS_FOCUS_UNFOCUSED = new Set(["outside-press"]);

/** An AlertDialog's default initial focus: its first Close (spec/alert-dialog.md, "Focus"). */
function firstClose(popup: HTMLElement, part: string): HTMLElement | null {
    return popup.querySelector<HTMLElement>(
        `[data-primitives-part="${part}"]:not([disabled])`,
    );
}

/**
 * The modal dialog (spec/dialog.md): focus trap, inert page, scroll lock, its own layer.
 * `<div dialogPopup [initialFocus]="cancel">`. A `[dialogRoot]` inside it is a nested dialog;
 * its inline `--nested-dialogs` counts the open dialogs nested below it.
 */
@Directive({
    selector: "[dialogPopup]",
    exportAs: "dialogPopup",
    providers: [
        {
            provide: DIALOG_NESTING,
            useFactory: () => inject<DialogRootBase>(DialogRootBase).nesting,
        },
    ],
    host: {
        "aria-modal": "true",
        tabindex: "-1",
        "[attr.data-primitives-part]": "root.part('popup')",
        "[attr.id]": "root.overlay.popupId",
        "[attr.hidden]": "root.overlay.presence.mounted() ? null : ''",
        "[style.--nested-dialogs]":
            "root.nestsDrawers ? null : root.nestedDialogs()",
        "[style.--nested-drawers]":
            "root.nestsDrawers ? root.nestedDialogs() : null",
        "[attr.data-open]": "data().open",
        "[attr.data-closed]": "data().closed",
        "[attr.data-nested]": "data().nested",
        "[attr.data-nested-dialog-open]":
            "root.nestsDrawers ? null : data()['nested-dialog-open']",
        "[attr.data-nested-drawer-open]":
            "root.nestsDrawers ? data()['nested-dialog-open'] : null",
        "[attr.data-starting-style]": "data()['starting-style']",
        "[attr.data-ending-style]": "data()['ending-style']",
    },
})
export class DialogPopup {
    protected readonly root = inject<DialogRootBase>(DialogRootBase);
    /**
     * Focused on open (default: the first tabbable element, else the popup; an AlertDialog's
     * first Close first).
     */
    readonly initialFocus = input<FocusTarget>(undefined);
    /** Focused on close (default: the active trigger, else the element focused before opening). */
    readonly finalFocus = input<FocusTarget>(undefined);
    readonly state = computed<DialogPopupState>(() => {
        const { open, nested, nestedDialogOpen } = this.root.state();
        return { open, nested, nestedDialogOpen };
    });
    protected readonly data = computed(() => {
        const status = this.root.overlay.presence.status();
        const state = this.state();
        return dataValues({
            open: state.open,
            closed: !state.open,
            nested: state.nested,
            "nested-dialog-open": state.nestedDialogOpen,
            "starting-style": status === "starting",
            "ending-style": status === "ending",
        });
    });

    constructor() {
        writeHostAttributes(injectHost(), {
            role: () =>
                this.root.component === "alert-dialog"
                    ? "alertdialog"
                    : "dialog",
            "aria-labelledby": () => this.root.titleId() ?? null,
            "aria-describedby": () => this.root.descriptionId() ?? null,
        });
        const popup = registerHost(this.root.overlay.popup);
        const root = this.root;
        const overlay = root.overlay;
        afterRenderEffect((onCleanup) => {
            const open = overlay.open();
            // an alert dialog is never dismissed from outside (spec/alert-dialog.md)
            const alert = root.component === "alert-dialog";
            const backdrop = root.backdrop();
            const viewport = root.viewport();
            if (!open) {
                return;
            }
            untracked(() => {
                const doc = popup.ownerDocument;
                const previous =
                    doc.activeElement instanceof HTMLElement
                        ? doc.activeElement
                        : null;
                // the triggers are read when the session needs them: a trigger registered later,
                // or the active one moving, never restarts it
                const session = openOverlaySession(doc, {
                    elements: () => [popup],
                    owner: () => untracked(overlay.triggers),
                    // a press on the backdrop or the viewport is outside this dialog, inside its
                    // parent
                    backdrops: () => [backdrop, viewport],
                    // the page under it is inert: a press outside it lands in the overlay it was opened
                    // from, which stays open (spec/dialog.md, "Dismissal and layering")
                    modal: true,
                    dismiss: (reason, event) => {
                        if (alert && reason === "outside-press") {
                            return;
                        }
                        overlay.setOpen(false, reason, event);
                    },
                    returnFocus: {
                        whenUnfocused: RETURNS_FOCUS_UNFOCUSED,
                        reason: () => overlay.lastReason.current ?? "none",
                        to: () => {
                            const final = resolveFocusTarget(
                                untracked(this.finalFocus),
                            );
                            return final === false
                                ? false
                                : (final ??
                                      untracked(overlay.trigger) ??
                                      previous);
                        },
                    },
                });
                const initial = resolveFocusTarget(this.initialFocus());
                focusInitial(
                    popup,
                    initial === false
                        ? popup
                        : (initial ??
                              (alert
                                  ? firstClose(popup, root.part("close"))
                                  : null)),
                );
                // an alert dialog's outside press keeps the focus where it is
                const release = trapFocus(popup, session.elementsAbove, {
                    holdOutsidePress: alert,
                });
                const unlock = lockScroll(doc);
                const restoreInert = inertOutside(
                    backdrop ? [popup, backdrop] : [popup],
                );
                onCleanup(() => {
                    release();
                    unlock();
                    restoreInert();
                    session.end();
                });
            });
        });
    }
}
