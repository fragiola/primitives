<script setup lang="ts">
import { useId } from "vue";
import { Combobox } from "../../kit/ui/combobox.ts";
import { FRUITS } from "./fruits.ts";

// The Empty beside the input, outside the Portal: a status that exists while the list is closed.
const id = useId();
</script>

<template>
    <Combobox.Root :items="FRUITS">
        <div class="flex flex-col gap-1">
            <label :for="id" class="text-sm font-medium">Fruit</label>
            <Combobox.InputGroup>
                <Combobox.Input :id="id" />
            </Combobox.InputGroup>
            <Combobox.Empty>No fruit found.</Combobox.Empty>
        </div>
        <Combobox.Portal>
            <Combobox.Positioner :side-offset="4">
                <Combobox.Popup>
                    <Combobox.List v-slot="{ entry: fruit }">
                        <Combobox.Item :key="fruit.value" :value="fruit" :disabled="fruit.disabled">{{ fruit.label }}</Combobox.Item>
                    </Combobox.List>
                </Combobox.Popup>
            </Combobox.Positioner>
        </Combobox.Portal>
    </Combobox.Root>
</template>
