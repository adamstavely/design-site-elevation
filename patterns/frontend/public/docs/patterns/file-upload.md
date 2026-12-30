::: key-points
- Show the rules before they pick
- A button first. Dropping files is an extra
- One bad file never loses the good ones
:::

## Do you need the file?

Finding, scanning and shrinking a file is hard work. Ask only when you can’t do without it.[^govuk]

- **Ask for it when**: The law or the decision needs it. You can’t check it any other way. Someone will really open it.
- **Don’t, when**: You could ask one question instead. You already have it. It’s “nice to have”.[^fileinput]

## The parts of a file upload

- **What it’s for**: “Proof of address”, not “Attachment 1”.
- **The rules, first**: Kinds and size, before they pick.[^fileinput]
- **A real button**: Works with a mouse, a keyboard and a voice.
- **Drop, as an extra**: Never the only way.[^drag]
- **Each file by itself**: Its name, how far along it is, and a way to remove it.

## Six moments

- **Waiting**: Others are going first.
- **Uploading**: How far along, and “Cancel”.
- **Checking**: It’s here, but not in yet.
- **In**: Say so in words.
- **Didn’t work**: Say what to do next.
- **Removed**: Let them put it back.

## One at a time, or several?

Some people don’t know how to pick several at once.[^fileinput]

- **Do**: Ask for each thing by name.
- **Don’t**: Ask for everything in one box, and hope.

## The parts of a failed upload

- **How many**: One message, not three.
- **What’s safe**: People worry about this first.
- **How to fix it**: What to use, not “invalid file”.
- **The next step**: Right there, on that file.

## When it doesn’t work

Say it next to the file, and say how to fix it.[^govuk]

| Problem | Say | Then |
| --- | --- | --- |
| Wrong kind | “Use a PDF, JPG or PNG” | Keep the other files |
| Too big | “Use a file under 10 MB” | Say how to make it smaller |
| Nothing in it | “That file is empty. Pick another” | Open the picker again |
| Has a password | “Take the password off, then try again” | Offer another way to send it |
| Has a virus | “We found a virus, so we didn’t keep it” | Say who can help |
| Too many | “You can add up to 5 files” | Keep the first 5 |
| The connection dropped | “We couldn’t upload this. Try again” | Keep the file’s name and a “Try again” button |

## Keep it safe

Work with your security team. The browser’s checks help people. They don’t stop attackers.

- **Allow only what you need**: A short list of kinds. Check the file itself, not only what its name says.[^owasp]
- **Set a limit**: How big a file can be.[^owasp]
- **Scan every file**: Before anyone can open it.[^owasp]
- **Store it apart**: Away from the website, under a name you make up.[^owasp]
- **Take out hidden details**: A photo can say where it was taken.[^owasp]

## Offer another way

**Not everyone can upload.** Say how to mail it, bring it in or call. Put it beside the button, not after the third error.

## Make it work for everyone

::: everyone
- {mouse-pointer-click} Never drag only | There’s always a button that does the same thing[^drag]
- {volume-2} Say how it’s going | “lease.pdf uploaded”. Not every percent[^status]
- {tag} Name each button | “Remove lease.pdf”, not three buttons called “Remove”
- {message-square-text} Keep the drop area’s words simple | “Drag file here or choose from folder” confused screen reader users in tests[^fileinput]
:::

## Before you ship

::: checklist File upload checklist
- [ ] Kinds and size are shown before people pick
- [ ] Everything works with only a keyboard
- [ ] Each file shows how it’s going, and can be removed
- [ ] One bad file doesn’t lose the good ones
- [ ] Files are checked on the server, too
- [ ] There’s another way to send it
:::

::: related aside
- [Form patterns](/patterns/forms)
- [Error handling](/guidelines/patterns/error-handling)
- [Feedback patterns](/patterns/feedback)
- [Privacy and sensitive data](/guidelines/privacy)
:::

[^govuk]: GOV.UK Design System, "File upload".
  https://design-system.service.gov.uk/components/file-upload/
  {accessed 2026-12-30}
[^fileinput]: U.S. Web Design System, "File input".
  https://designsystem.digital.gov/components/file-input/
  {accessed 2026-12-30}
[^drag]: W3C, "Understanding SC 2.5.7: Dragging Movements".
  https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
  {accessed 2026-12-30}
[^owasp]: OWASP, "File Upload Cheat Sheet".
  https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
