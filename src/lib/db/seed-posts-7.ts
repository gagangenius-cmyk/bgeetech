// Two articles (AI agents in CRM, AI chatbot disclosure). Used both as built-in content when the database is
// unavailable (see content.ts) and added once to the database when it is (see index.ts).
type Seed = { slug: string; title: string; excerpt: string; category: string; date: string; body: string };

export const seedPostsV7: Seed[] = [
  {
    slug: "ai-agents-in-crm-what-to-hand-over",
    title: "AI agents in your CRM: what to hand over, and what to keep human",
    excerpt: "AI agents can now log calls, draft follow-ups and chase quiet leads. Here is how a small business can use them without losing the personal touch.",
    category: "Business software",
    date: "2026-12-30",
    body: `It is 9:40 on a Monday. A buyer messaged your business on Saturday night, and nobody has replied. The details are in someone's phone, the quote is in a spreadsheet, and the person who knows the history is on leave.

Most lost sales look like this. Nothing dramatic happens. A follow-up simply never gets sent.

That is why AI agents inside CRM systems are getting so much attention. The big CRM vendors have spent 2026 adding them, including to their small-business plans. The idea is simple: the software does not just store your leads, it helps you act on them.

## What is an AI agent, in plain words?

A chatbot answers a question. An agent carries out a job.

Ask a chatbot "what should I say to this lead?" and it writes you a reply. Give an agent the job of following up quiet leads and it can find them, read the last conversation, draft a message, set a reminder and update the record. Good setups stop and ask you before anything is sent.

## Five jobs worth handing over first

- **Logging the admin.** Call notes, meeting summaries and status updates, so your team stops typing the same thing twice.
- **First response.** An instant, honest acknowledgement that says when a person will reply.
- **Follow-up reminders.** Spotting the lead who went quiet ten days ago and drafting a polite nudge.
- **Sorting enquiries.** Tagging by service, budget or urgency so the right person sees them first.
- **Weekly summaries.** A short list of what moved, what stalled and what needs you.

None of these need clever judgement. They need consistency, which is exactly what busy people struggle with on a Friday afternoon.

## What should stay human

Some moments are too important to automate.

- Pricing exceptions and discounts.
- Complaints, especially from an upset customer.
- Advice with legal, financial or immigration consequences.
- Anything you would be uncomfortable explaining if the software got it wrong.

A useful rule: let the agent prepare, let a person decide.

## Fix the CRM before you add the AI

An agent reading messy data will make confident mistakes. Before you switch anything on, check four things.

- Every lead lives in one place, not across inboxes and phones.
- Each record has one owner.
- Pipeline stages mean the same thing to everyone.
- Old duplicates are cleaned out.

If that list made you wince, start there. A tidy CRM with no AI beats a clever agent working from chaos.

## A sensible 30-day trial

Pick one job, such as follow-ups. For the first two weeks, approve every draft before it goes out. In weeks three and four, note what you keep correcting. Then compare two numbers with last month: how fast leads got a reply, and how many went untouched. If both improved, expand. If not, you have learned something cheaply.

## Where BGeetech fits

BGeetech builds [custom CRM software](https://bgeetech.com/services/crm-software) around the way your team already sells, with AI and automation added where they earn their place. Custom CRM projects start from $1,200, and you get a written, fixed-scope proposal before any work begins.

Prefer to see it first? Explore the [Real Estate CRM demo](https://bgeetech.com/demos/real-estate-crm) or the [Immigration CRM demo](https://bgeetech.com/demos/immigration-crm).

When you are ready, [book a free 30-minute consultation](https://bgeetech.com/book). Bring the messiest part of your sales process. That is usually the best place to start.`,
  },
  {
    slug: "chatbot-disclosure-eu-ai-act-small-business",
    title: "Does your chatbot say it is a bot? The EU AI rule small businesses should know",
    excerpt: "Since August 2026, the EU AI Act expects people to be told when they are talking to AI. Here is what that means for your website, in plain English.",
    category: "AI",
    date: "2026-12-30",
    body: `"Hi, I'm Sara. How can I help you today?"

Friendly. But if Sara is software and your visitor thinks they are chatting with a person, you may have a problem.

Since 2 August 2026, the transparency rules in Article 50 of the [EU AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) have applied. Some other parts of the Act were pushed back this year, which left many owners thinking everything was delayed. The duty to tell people they are dealing with AI was not.

## Does this apply if you are not in Europe?

It can. The Act reaches businesses outside the EU when their AI system is offered in the EU, or when what it produces is used there. A company in Dubai, Delhi or Denver with European customers should not assume it is out of scope.

## What the rule asks, in plain words

- **Chatbots and voice assistants:** people should be told they are interacting with AI, unless it is already obvious. The duty sits mainly with whoever provides the system, so ask your supplier how they handle it.
- **Deepfakes:** realistic AI-made or AI-altered images, audio or video must be disclosed.
- **AI-written text on matters of public interest:** this needs a label, unless a person has reviewed it and someone takes editorial responsibility.
- **Machine-readable marking:** tools that generate content have their own marking duty, with extra time until 2 December 2026 for systems already on the market before August.

The penalties written into the Act are serious, so this is not something to leave to chance.

## A ten-minute check for your website

- Open your chat window as a stranger would. Is it clear within the first message that this is AI?
- Can a visitor reach a real person, and is it obvious how?
- Does your phone or WhatsApp assistant introduce itself as automated?
- Are any videos or voices on your site AI-generated but presented as real?
- Do you know what customer data the assistant stores, and where?

## Wording you can borrow

"Hi, I'm an AI assistant for our team. I can answer common questions and book a call. Type 'person' at any time to reach a human."

It is short, warm and honest. Just make sure the "person" option really works.

## Honesty is also good business

People rarely mind talking to a bot. They mind finding out later. When you say it upfront, customers ask simpler questions, expect the right thing and switch to a human without feeling tricked.

The same thinking applies behind the scenes. If an AI tool drafts replies or scores your leads, keep a record in your CRM of what it did and who approved it. When a customer asks "why did I get this message?", you will have an answer.

## Where BGeetech fits

BGeetech builds [AI chatbots and assistants](https://bgeetech.com/services/ai-solutions) with clear disclosure and a route to a human, connected to [your CRM](https://bgeetech.com/services/crm-software) so every conversation is on record. [Book a free 30-minute consultation](https://bgeetech.com/book) and we will look at your current setup together.

This article is general information, not legal advice. If you serve customers in the EU, ask a qualified adviser how the rules apply to you.`,
  },
];
