---
"@fragiola/primitives-angular": patch
---

Angular's `[comboboxEmpty]` renders on a server: it took its fragment from the global `document`, so a Combobox whose Empty is rendered outside the Portal threw `ReferenceError: document is not defined` in a server render. It uses its host's own document now, as Autocomplete's Empty.
