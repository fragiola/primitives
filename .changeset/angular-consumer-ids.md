---
"@fragiola/primitives-angular": patch
"@fragiola/primitives": patch
---

Angular: a picker's Trigger (DatePicker, DateRangePicker, the month and year pickers, DatePickerInput), ColorPickerPopover's Trigger and Menu's and ContextMenu's SubmenuTrigger keep the consumer's own id, static or bound, instead of overwriting it with a generated one; the field's label (`for`, `aria-labelledby`) and a submenu's `aria-labelledby` point at the rendered id, as in React and Vue. Inside a `[fieldRoot]`, a control's bound `[attr.aria-labelledby]` (and `aria-describedby`, `aria-invalid`) now wins over the field's value, as a static one did. Every framework: a Toast Provider takes a manager typed with the app's data (`createToastManager<Order>()`), which `update`'s function form made fail with TS2322.
