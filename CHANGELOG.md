# Changelog

## 1.9.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.8.3 - 2026-12-27

### Fixes
- **Icon**: the card has its own icon in the Updates tab of System Hub, instead of the generic one.

## 1.8.2 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.8.1 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.
- The panel no longer jumps back to its top when it is drawn again.
- The keyboard focus stays on its button when the card is drawn again.

## 1.8.0 - 2026-12-25

### Features
- **Cards**: with the sidebar panel in the configuration, a round button at the top right of the header opens it.

## 1.7.0 - 2026-12-22

### Features
- Each tab of the panel has its own illustrated header, drawn from your data by day and by night: the lockers, the departure board of the day's lessons, the pencil case and the homework note, the gym scoreboard with the average against the class, the school life office.
- The title of the Timetable, Homework, Grades and School life tabs is the tab's name, with its result beside it; Today keeps the student's name, class and school.
- With several students, the choice stays under the title of every tab; with one, the name is written there, or beside the title on a phone.
- On a phone, the most telling part of the picture stays beside the text, and the tall header (`phone_header: tall`) shows all of it.
- The picture turns grey when none of the student's sensors can be read.

## 1.6.0 - 2026-12-22

### Features
- The illustrated header is redrawn as a middle school corridor: the lockers, one of them open, the timetable, the schoolbag and the classroom door.
- The homework, the new grade, the message and the finished homework keep their animations; a badge now counts the homework left, and the books are put away with an apple when there is none.
- During the school holidays a suitcase waits with a decorated fir tree, a snowman, tulips, a parasol, a pumpkin, or bunting and balloons on a public holiday; what is waiting stays shown over it.
- The picture fades in right of the text, whatever the length of the title and the width of the card; the panel shows it too, on the tall phone header as well.

## 1.5.0 - 2026-12-22

### Features
- Add `phone_header: tall` to the panel's configuration: a 118 px header on phones, with the scene under the title and the buttons.
- Draw the header, the tabs and the folded bar up to the edges of the screen on phones with a status bar, a camera or a status capsule, their content staying clear of it.

## 1.4.0 - 2026-12-22

### Features
- Add detail to the schoolbag and books in the illustrated header.

## 1.3.0 - 2026-12-22

### Features
- School closures are drawn in the illustrated header instead of a plain bar above it, on the cards and the panel: the schoolbag becomes a suitcase with a picture of the season (fir tree, snowman, blossom, parasol, autumn leaves, bunting for public holidays and bridge days), and the closure's name joins the subtitle. The status pill stays, and whatever is waiting (homework, new grade, unread information) stays in the picture.

### Fixes
- The closure no longer disappears while the open data is read again, nor when it cannot be reached.

## 1.2.1 - 2026-12-21

### Fixes
- During a long school break, the timetable stays on **Today** instead of opening on the first day back, and the summary shows **School break** with the date and time of the first lesson. The day back stays one click away.

## 1.2.0 - 2026-12-21

### Features
- Show active school breaks, French public holidays and school bridge days in a status banner.

## 1.1.0 - 2026-12-13

### Features
- New icon, in the shared style of the ha-* integrations: a rounded tile in the colour of its family, a white pictogram that says what it does and a round badge for the detail (mdi:school + mdi:calendar-check).

## 1.0.6 - 2026-12-10

### Fixes
- Translations: a card built before its language had loaded — masonry view, a view kept in cache, a cold start of the mobile app — is now redrawn in that language once it is in, attached to the page or not; a language file that fails to load is fetched again (after 1, 2, 4, 8 then 16 s); the language picked in Home Assistant is fetched at start-up as well as the page's. The visual editor's labels and options follow too.
- Buttons follow the ha-* charter: outlined on a see-through face with no fill (day and period choices, the popup's Close button), the chosen one with an accent outline and accent text; the folded panel bar's active tab is outlined instead of filled; the overall average block uses the 10 px tile radius.
- Folded top bar: the tab pills and the round buttons look as in the other ha-* panels — a thin grey outline at rest, the selected tab and the active button outlined in the accent (1.5 px) with the icon in the accent, without a tinted fill.

## 1.0.5 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.
- Status pill: a title or a label cut by less than a pixel is now seen — their whole widths are measured from their text (fractional), not from the whole-pixel scroll and client widths.

## 1.0.4 - 2026-12-09

### Fixes
- The page background a theme sets behind every page (`ha-panel-background`, e.g. the ha-christmas scenery) now really shows behind the panel: Home Assistant paints the custom panel's wrapper with the page color, which hid it; the panel makes that wrapper transparent.

## 1.0.3 - 2026-12-09

### Fixes
- The panel page is transparent, so the background a theme sets behind every page (`ha-panel-background`, Home Assistant 2026.12+, e.g. the ha-christmas scenery) shows behind the panel instead of being hidden by a flat color. Unchanged with themes that set no such background.

## 1.0.2 - 2026-11-29

### Fixes
- Contrast: the panel's cards stand out from the page with a deeper soft shadow (raised cards with a thin edge in a dark theme) and their rows from the cards, as in the other ha-* panels.

## 1.0.1 - 2026-11-27

### Fixes
- Idle states use the theme's secondary text colour (`--secondary-text-color`), like every ha-* card.
- Opening a document: the new tab no longer keeps a link back to the Home Assistant page (`opener` cut).

## 1.0.0 - 2026-11-24

### Features
- First release: Skolengo Card (`custom:skolengo-card`) and Skolengo Mini Card (`custom:skolengo-mini-card`) for the community Skolengo integration (infernalK/ha-skolengo), with entities discovered from the registries by `translation_key`, one or several students.
- Timetable of today and of the next school day (canceled lessons struck through, lesson going on with its progress, lunch break), read in Home Assistant's time zone.
- Homework grouped by due day, done or to do, with a popup showing its text and teacher.
- Grades per term: overall average, latest grades with coefficient and class average, averages per subject with the class marker, skill-based evaluations by mastery level, period buttons.
- School life: absences and late arrivals (justified or not), exemptions, observations, punishments and the school news, whose attachments open through a signed Home Assistant link.
- Illustrated header following the student's day (homework, new grade, recent news, done), animated school picture, light and dark themes, 22 languages.
- Optional sidebar panel (`panel_custom`): Today, Timetable, Homework, Grades and School life tabs, illustrated top bar folding on scroll, student choice remembered, refresh button and a sidebar badge with the homework still to do.
