---
"@fragiola/primitives": patch
---

The `/date` math is right for the years 0 to 99: `plainDate`, `fromIsoDate`, `addDays`, `addMonths`, `daysInMonth`, `dayOfWeek`, `monthGrid` and `toLocalDate` no longer read them as 1900–1999 (`0026-11-23` came back as 1926, with 1926's weekdays and month lengths). A date field already takes a typed year 26 as the year 26; its calendar now agrees. No API change.
