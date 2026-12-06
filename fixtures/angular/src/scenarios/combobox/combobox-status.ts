import { Component, ViewEncapsulation } from "@angular/core";
import { combobox } from "examples-shared/recipes/combobox";
import { COMBOBOX_PARTS } from "./combobox-parts.ts";
import { asFruits, FRUITS } from "./fruits.ts";

let count = 0;

/** The Empty beside the input, outside the Portal: a status that exists while the list is closed. */
@Component({
    selector: "[scenario-combobox-status]",
    encapsulation: ViewEncapsulation.None,
    imports: [COMBOBOX_PARTS],
    template: `
        <ng-container comboboxRoot [items]="fruits">
            <div class="flex flex-col gap-1">
                <label [attr.for]="id" class="text-sm font-medium">Fruit</label>
                <div comboboxInputGroup [class]="styles['input-group']">
                    <input comboboxInput [id]="id" [class]="styles.input" />
                </div>
                <div comboboxEmpty [class]="styles.empty">No fruit found.</div>
            </div>
            <ng-container *comboboxPortal>
                <div comboboxPositioner [sideOffset]="4" [class]="styles.positioner">
                    <div comboboxPopup [class]="styles.popup">
                        <div comboboxList #list="comboboxList" [class]="styles.list">
                            @for (fruit of asFruits(list.entries()); track fruit.value) {
                                <div comboboxItem [value]="fruit" [disabled]="fruit.disabled ?? false" [class]="styles.item">{{ fruit.label }}</div>
                            }
                        </div>
                    </div>
                </div>
            </ng-container>
        </ng-container>
    `,
})
export class ComboboxStatus {
    protected readonly asFruits = asFruits;
    protected readonly styles = combobox;
    protected readonly id = `combobox-status-${++count}`;
    protected readonly fruits = FRUITS;
}
