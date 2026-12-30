# Choosing and designing charts

## Choosing a chart

Start with the question people are asking. Then pick the simplest chart that answers it.

<table>
<caption class="sr-only">Which chart to use</caption>
<thead>
<tr><th scope="col">To show</th><th scope="col">Use</th><th scope="col">Keep in mind</th></tr>
</thead>
<tbody>
<tr><td>How values compare</td><td>A bar chart</td><td>Sort the bars, and start at zero</td></tr>
<tr><td>Change over time</td><td>A line chart</td><td>Put time along the bottom</td></tr>
<tr><td>Parts of a whole</td><td>A stacked bar</td><td>Use a pie only for two or three parts</td></tr>
<tr><td>How values are spread out</td><td>A histogram or box plot</td><td>Say what each bar or box covers</td></tr>
<tr><td>One number</td><td>A large figure, with its label and its change</td><td>Skip the gauge</td></tr>
</tbody>
</table>

If a table answers the question just as well, use the table.

## Making it clear

<table>
<caption class="sr-only">Dos and don’ts for clear charts</caption>
<thead>
<tr><th scope="col">Do</th><th scope="col">Don't</th></tr>
</thead>
<tbody>
<tr><td>Say what the chart shows in its title: "Sign-ups per week, last 12 weeks"</td><td>Leave people to work it out</td></tr>
<tr><td>Label the axes and the units</td><td>Assume people know the units</td></tr>
<tr><td>Label the lines themselves</td><td>Make people look back and forth to a legend</td></tr>
<tr><td>Color what matters, and make the rest gray</td><td>Give everything its own bright color</td></tr>
<tr><td>Use the design system's chart colors, so the same thing looks the same everywhere</td><td>Pick new colors for each chart</td></tr>
<tr><td>Start bars at zero</td><td>Cut the axis short, which makes small differences look big</td></tr>
<tr><td>Draw the data as it is</td><td>Add 3D effects, or smooth a line until it hides real changes</td></tr>
</tbody>
</table>

## Being honest about the data

- **Show the gaps.** Say when data is missing, incomplete or still loading. Don't draw a zero where there's no data.
- **Say where it's from.** Name the source, and when it was last updated.
- **Show how sure you are.** Give the range or the number of people asked, if it would change what someone decides.

## Make it work for everyone

- **Say it in words.** Give every chart a text alternative that states the main finding. Offer the data as a table too.
- **Make it easy to see.** Lines, bars and other shapes people need to read the chart have at least 3:1 contrast with the colors next to them.
- **Don't rely on color.** Add labels, patterns or markers, so people who can't tell the colors apart can still read it.
- **Make it work with a keyboard.** If people can explore the chart, they can do it without a mouse. Anything that shows on hover also shows on focus.

## Next steps

- [Chart builder](/tools/chart-builder): make a chart and copy the code.
- [Color scale generator](/tools/color-scale): make chart colors with enough contrast.
- [Dashboard patterns](/data-viz/dashboard-patterns): put charts together on one screen.

## Sources

- W3C, [Understanding SC 1.1.1: Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html). Accessed December 30, 2026.
- W3C, [Understanding SC 1.4.1: Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html). Accessed December 30, 2026.
- W3C, [Understanding SC 1.4.11: Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Accessed December 30, 2026.
- W3C, [Understanding SC 1.4.13: Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html). Accessed December 30, 2026.
- W3C, [Understanding SC 2.1.1: Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html). Accessed December 30, 2026.
