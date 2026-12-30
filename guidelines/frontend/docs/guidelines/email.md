::: hero
eyebrow: Guideline
title: Email
description: Pick the kind of email you’re sending. Each one has a job, and a shape.
spot: guidelines/email
reading-time: auto
:::

::: key-points
- Know which kind it is before you write
- One email does one job
- If it has two jobs, send two
:::

## Which kind is it?

::: tabs checks Kinds of email
### Receipt
<ExampleCard title="Your payment went through" text="You paid $25 on March 9 for permit 20418." wide />

**Receipt**

- Say what happened, and when
- Put the number they’ll need where they’ll see it
- No button, unless there’s something to do

People search for these later. Use the words they’d type.

### Reminder
<ExampleCard title="Your permit expires on April 3" text="Renewing takes about 5 minutes." wide :actions="['Renew it']" />

**Reminder**

- The date is in the subject
- Say how long it takes
- Say what happens if they miss it

Stop sending them once it’s done.

### Please act | open
<ExampleCard title="We need one more photo of your deck" text="Send it by April 3, so we can finish your review." wide :actions="['Add a photo']" />

**Please act**

- The action is the subject
- Say by when, and why
- One button. Nothing else to click

Send a reminder once, a few days before.

### Bad news
<ExampleCard title="We couldn’t approve your permit" text="The deck is too close to the fence. You can change the plan or appeal." wide :actions="['See your choices']" />

**Bad news**

- Say it plainly, in the first line
- Say why
- Say what they can do, and by when

Don’t call it “an update”.

### Newsletter
<ExampleCard title="Three changes to deck rules" text="New heights, new fees, and a new form." wide />

**Newsletter**

- Put the most useful thing first
- Keep it short, and link to the rest
- Always give a way to stop getting it

Never hide something they have to do in here.
:::

## The other four

::: cards 2 beside fit
### Receipt {receipt}
<ExampleCard title="Your payment went through" text="You paid $25 on March 9 for permit 20418." wide />

Everything they’d need if they called you

### Reminder {calendar-clock}
<ExampleCard title="Your permit expires on April 3" text="Renewing takes about 5 minutes." wide :actions="['Renew it']" />

The date is in the subject

### Bad news {circle-x}
<ExampleCard title="We couldn’t approve your permit" text="The deck is too close to the fence. You can change the plan or appeal." wide :actions="['See your choices']" />

Say it plainly, then say what they can do

### Newsletter {newspaper}
<ExampleCard title="Three changes to deck rules" text="New heights, new fees, and a new form." wide />

Always a way to stop getting it
:::

## Anatomy of an email

::: annotated An email that says a permit is approved
<EmailAnatomy />

1. Who it’s from: A name they know, and your own web address
2. The subject says it all: Someone could read only this, and be done
3. One heading: The same news as the subject
4. One button: What happens next, in words
5. Another way there: For people who don’t trust links in email[^phishing]
6. Why they got it: And how to stop it, if they can
:::

## Write the subject

::: swaps words
- “Important update regarding your account” | “Your permit expires on April 3”
- “Notification 20418-B” | “We need one more photo of your deck”
- “ACTION REQUIRED!!!” | “Pay $25 by Friday to keep your spot”
- “Hello from the Permits team” | “Your deck permit is approved”
:::

## Look like you, not like a trick

Fake emails rush people, and ask for private details.[^phishing] Yours shouldn’t.

::: do
<ExampleCard title="Your bill is ready" text="Sign in at example.gov to see it." wide />

Say what it’s about, and let them go there on their own.
:::
::: dont
<ExampleCard title="Final warning!" text="Reply with your Social Security number in 24 hours." wide />

Rush them, or ask for something private.
:::

## What works in email

Email programs are older than browsers, and each one is different.[^media]

| Part | Use it? | Instead |
| --- | --- | --- |
| One column | :check[Yes] | 600 pixels wide at most is a safe start |
| Live text | :check[Yes] | Many people have pictures turned off |
| Different layouts by screen size | :cross[Not alone] | Some programs ignore it. Make one that works everywhere[^media] |
| Your own fonts | :cross[Not alone] | Name a common one as backup |
| Forms and video | :cross[No] | Link to a page |
| Your components | :cross[No] | They’re made for the browser. Copy the colors and spacing |

## Pictures off, dark mode on

Check these three before you send.

::: cards 3 fit
### Pictures off
<EmailCheck kind="no-pictures" />

It still makes sense, because pictures have descriptions[^email]

### Dark mode
<EmailCheck kind="dark" />

The logo and button still show up

### Words only
<EmailCheck kind="words" />

Send a plain version, too
:::

## Make it work for everyone

::: everyone
- {image} Describe your pictures | And never put the message inside one[^email]
- {heading} Use real headings | Bold text isn’t a heading to a screen reader[^email]
- {link} Name where links go | “See your permit”, not “Click here”[^email]
- {palette} Don’t rely on color | “Overdue” in words, not only in red[^color]
:::

## Before you ship

::: checklist Email checklist
- [ ] The subject works on its own
- [ ] There’s one thing to do
- [ ] Nothing private is in the email
- [ ] It makes sense with pictures off
- [ ] You’ve sent a test to three email programs
- [ ] Replies go to a person, or it says where to write
:::

## Sources

::: related aside
- /voice-and-tone
- /patterns/notifications
- /guidelines/privacy
- /guidelines/print
:::

[^phishing]: CISA, "Recognize and Report Phishing".
  https://www.cisa.gov/secure-our-world/recognize-and-report-phishing
  {accessed 2026-12-30}
[^media]: Can I email, "@media".
  https://www.caniemail.com/features/css-at-media/
  {accessed 2026-12-30}
[^email]: Section508.gov, "Accessible Email Messages".
  https://www.section508.gov/create/email-messages/
  {accessed 2026-12-30}
[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
