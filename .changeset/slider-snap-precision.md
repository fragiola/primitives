---
"@fragiola/primitives": patch
---

A slider's values stay on `min + n × step` inside `[min, max]` when `min` has more decimals than `step` (`min` 0.5 with `step` 1 gave 2 for 1.5, 11 above a `max` of 10.5 and 1 at the start), and a `step` written with an exponent (`1e-7`) no longer snaps every value to 0. `snapToStep`, `valueAtFraction`, `thumbBounds` and `moveThumb` round to the decimals of the bounds and the step. No API change; Slider, ColorSlider and ColorArea in React, Vue and Angular inherit it.
