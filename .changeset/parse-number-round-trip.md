---
"@fragiola/primitives": patch
---

`parseNumber` reads back the text its own locale and format wrote. The group and decimal separators no longer depend on the format's fraction digits (de-DE `1.235 %`, `1.235 ¥` and `maximumFractionDigits: 0` read the point as the group), a currency's name or a unit is read as a whole before any sign or separator (`1.234,50 US-Dollar`, `1234,50 лв.`, `1’234.5 Std.`), every plural form of a unit or a currency's name is accepted (`7 cali`), and a number a locale writes with no digit (Arabic's one hour) is read. No API change; NumberField in React, Vue and Angular inherits it.
