import { useId } from "react";
import { Combobox } from "../../kit/ui/combobox.tsx";
import { FRUITS, type Fruit } from "./fruits.ts";

/** The Empty beside the input, outside the Portal: a status that exists while the list is closed. */
export function ComboboxStatus() {
    const id = useId();
    return (
        <Combobox.Root items={FRUITS}>
            <div className="flex flex-col gap-1">
                <label htmlFor={id} className="text-sm font-medium">
                    Fruit
                </label>
                <Combobox.InputGroup>
                    <Combobox.Input id={id} />
                </Combobox.InputGroup>
                <Combobox.Empty>No fruit found.</Combobox.Empty>
            </div>
            <Combobox.Portal>
                <Combobox.Positioner sideOffset={4}>
                    <Combobox.Popup>
                        <Combobox.List>
                            {(fruit: Fruit) => (
                                <Combobox.Item
                                    key={fruit.value}
                                    value={fruit}
                                    disabled={fruit.disabled}
                                >
                                    {fruit.label}
                                </Combobox.Item>
                            )}
                        </Combobox.List>
                    </Combobox.Popup>
                </Combobox.Positioner>
            </Combobox.Portal>
        </Combobox.Root>
    );
}
