# Loupe: make it work without a mouse

**To fix.** Two parts of the Loupe tool only work with a mouse, so people who use a
keyboard or a screen reader can't get to them. This is a note of what to correct.
There is no code for it here yet, and the tool has not been changed.

It fails [WCAG 2.1.1, Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html),
which is Level A.

## What's wrong

Both are in `frontend/src/components/LoupeTool.vue`.

| Part | What happens now | What people miss |
| --- | --- | --- |
| **The blue box around a component** (`component-highlight`) | Its details open on `mouseenter` only. Tab can't reach it. | The component's name and path, and the links to the style guide, GitHub and Figma |
| **A row in the layout inspector's list** (`layout-item`) | It works on hover and click only. It's a `div` that Tab can't reach. | Seeing which grid or flex box on the page a row is about |

The ruler's widths already work with Tab, Enter and Space. Use them as the example to follow.

## What it should do

**Component details**

1. Tab reaches each blue box, and focus is easy to see.
2. A screen reader says what it is, such as "Breadcrumbs, show details, button".
3. Enter or Space opens the details and moves focus into them. Hovering still works too.
4. Tab goes through the three links.
5. Escape closes the details first, and focus goes back to the blue box. Pressing it again closes Loupe.

**Layout list**

6. Each row is a real `button`. Focusing it highlights the box on the page, as hovering does now.
7. Pressing it keeps the highlight on, and `aria-pressed` says so.

## Watch out for

- `hideInfo` closes the details unless the mouse is over them. Make it check for focus as well, or
  they will close while someone is using the keyboard.
- `updateInfoPosition` follows the mouse. When the details open from the keyboard, use the position
  that `showInfo` works out from the component.
- `handleKeyDown` closes all of Loupe on Escape. Close the details first if they're open.
- The X in the details closes all of Loupe, not only the details. Decide if that's what people expect.

## Check it

1. Put the mouse away. Press Ctrl+Shift+L, or Cmd+Shift+L on a Mac.
2. Open the details for Breadcrumbs, and follow its style guide link.
3. Press Escape twice. The details close, then Loupe does.
4. Do it again with a screen reader, and listen for each name.
5. Check that the mouse still works as before.
