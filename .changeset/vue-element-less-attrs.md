---
"@fragiola/primitives-vue": patch
---

The parts that render no element (the Roots of Dialog, AlertDialog, Drawer, Popover, HoverCard, Tooltip, Menu and its SubmenuRoot, ContextMenu, Autocomplete, Combobox, Select, CascadeSelect, ColorPickerPopover, the pickers and CalendarView; Tooltip's and Toast's Providers; every Portal; Autocomplete's and Combobox's Value; `DirectionProvider`) declare `inheritAttrs: false`: the attributes given to one go nowhere, as in React, instead of landing on the single element its slot renders, and several children no longer log Vue's "Extraneous non-props attributes" warning. No API change.
