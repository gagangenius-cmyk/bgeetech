// Starter articles added once per database (tracked in the Settings table). Edit or unpublish them from /admin/posts.
export const seedPostsV5 = [
  {
    slug: "how-to-answer-scenario-based-coding-interview-questions",
    title: "How to answer scenario-based coding interview questions",
    excerpt: "A simple four-step method for 'what would you do if' questions, with a worked example and the mistakes to avoid.",
    category: "Guides",
    date: "2026-11-30",
    body: `Answer a scenario question in four steps: say what you think is happening, how you would confirm it, how you would fix it, and what trade-off the fix brings. Interviewers use these questions to hear how you reason, so a clear method matters more than a memorised answer.

## Step 1: Restate the problem and ask questions
Repeat the situation in your own words and ask what you need to know. How big is the data? Did anything change recently? Does it happen every time? Good questions show experience and stop you solving the wrong problem.

## Step 2: Say what could be causing it
Name the most likely cause first, then one or two others. Explain why you rank them that way.

## Step 3: Explain how you would confirm it
This is the step many candidates skip. Mention logs, a profiler, an execution plan, a memory snapshot or a small test that reproduces the issue.

## Step 4: Fix it and name the trade-off
Describe the change, how you would check that it worked, and what it costs. A cache makes reads faster but can serve old data. An index speeds up searches but slows down writes.

## A worked example
Question: a page that was fast now takes ten seconds. A strong answer starts by asking what changed and whether it is slow for everyone. It suspects a database query as the data grew, checks the query log and execution plan, adds a suitable index or removes repeated queries, then measures again and notes that the index adds a little cost to writes.

## Mistakes to avoid
- Jumping to a solution before understanding the problem.
- Naming tools without saying what you would look for.
- Pretending to know. It is better to say how you would find out.
- Giving a five-minute answer when two minutes would do.

## Practise
Our interview questions page has scenario questions with model answers for 20 programming languages. Cover the answer, say yours aloud, then compare.`,
  },
  {
    slug: "does-your-website-need-a-care-plan",
    title: "Does your website need a care plan? How to decide",
    excerpt: "What a monthly care plan covers, when it is worth paying for, and when you can manage without one.",
    category: "Support",
    date: "2026-11-30",
    body: `A care plan is worth it when your website brings in enquiries or sales and nobody in your business is responsible for keeping it updated, backed up and online. If your site is a simple page that rarely changes and someone can maintain it, you may not need one.

## What a care plan usually covers
- Software and security updates.
- Backups, and checking that they can be restored.
- Uptime monitoring, so you hear about problems early.
- A set number of hours each month for fixes and small changes.
- A clear way to ask for help and a stated response time.

## Signs you need one
- Your site takes orders, bookings or enquiries.
- It runs on software with plugins or dependencies that need updating.
- You do not know when it was last backed up.
- Small changes wait for weeks because there is nobody to ask.
- The original developer is no longer available.

## When you can manage without one
A static page with no forms, no logins and no payments carries little risk. If someone on your team is comfortable updating it and keeping copies, an occasional paid fix may be cheaper.

## Questions to ask before you sign up
1. How many hours are included, and do unused hours carry over?
2. How quickly will you reply, and does that include weekends?
3. Where are backups stored, and how often are restores tested?
4. What counts as a fix and what is quoted as new work?
5. Can I cancel monthly, and do I keep my files?

## What it costs to skip
Fixing a site after it breaks or is hacked is usually more stressful and more expensive than looking after it, and you may lose enquiries while it is down.

See our care plans page to compare monthly options, or book a free 30-minute consultation and we will tell you honestly whether you need one.`,
  },
];
