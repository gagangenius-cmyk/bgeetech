// Starter articles added once per database (tracked in the Settings table). Edit or unpublish them from /admin/posts.
// Topics fill gaps found in the December 2026 SEO audit: "custom CRM vs off-the-shelf" and "website security audit checklist".
// Note: the blog renderer supports ## headings, "- " lists, **bold** and [links](/path). Numbered lists are not supported.
export const seedPostsV6 = [
  {
    slug: "custom-crm-vs-off-the-shelf-crm",
    title: "Custom CRM vs off-the-shelf CRM: how to choose",
    excerpt: "When a ready-made CRM is the smart choice, when a custom build pays off, and the questions that settle it for your business.",
    category: "Business software",
    date: "2026-12-12",
    body: `Choose an off-the-shelf CRM when your sales process looks like most other businesses' and you want to start this week. Choose a custom CRM when your process is specific to your industry, when per-user fees keep climbing as your team grows, or when you need the CRM to work closely with other systems you already run. Many businesses start with a ready-made tool and move to a custom one once they know exactly what they need.

## What "off-the-shelf" and "custom" really mean
An **off-the-shelf CRM** is a product you subscribe to. You get a working system on day one, regular updates and a large set of features, and you adapt your way of working to fit it. You usually pay per user, per month.

A **custom CRM** is built around your process. It has the screens, fields, stages and reports your team actually uses, and nothing else. You pay to build it, then for hosting and support. You own the code and the data, and you decide what changes next.

There is also a middle path: a ready-made CRM heavily configured with add-ons and integrations. It can work well, but the cost and complexity of the add-ons often end up close to a custom build.

## When an off-the-shelf CRM is the better choice
- Your sales process is standard: lead, contact, proposal, won or lost.
- You need something working immediately and cannot wait for a build.
- Your team is small and likely to stay small, so per-user fees stay low.
- You want features you would never build yourself, such as built-in calling, email campaigns or a mobile app, and you will actually use them.
- You are still working out how you sell. A subscription lets you learn before you commit.

## When a custom CRM pays off
- **Your process is specific.** An immigration consultancy tracks visa types, document checklists and deadlines per country. A real estate agency tracks listings, site visits and commission splits. Generic CRMs can be forced to do this, but staff end up keeping the real information in spreadsheets.
- **Per-user fees keep growing.** If you add people every year, a monthly fee per seat becomes a large, permanent cost. A custom system usually costs the same whether five or fifty people log in.
- **You need deep integrations.** Your CRM may need to talk to your accounting software, WhatsApp, a booking system, an ERP or a client portal. Custom software can connect to exactly what you run.
- **Data ownership matters.** Some businesses must control where client data is stored, who can see it and how long it is kept.
- **Staff avoid the current tool.** If people skip the CRM because it is slow or confusing, the data in it is incomplete, and incomplete data is worse than none.

## How to compare the cost fairly
Do not compare a monthly subscription with a one-off build price. Compare the total over three years.

- **Off-the-shelf:** per-user fee × number of users × 36 months, plus paid add-ons, integration tools, set-up help and training.
- **Custom:** build price, plus hosting and a support or care plan for 36 months, plus any new features you expect to add.

Then add the cost you cannot see on an invoice: time lost to workarounds, double entry and spreadsheets kept "on the side". For a growing team this is often the deciding number.

At BGeetech, [custom CRM software](/services/crm-software) starts from $1,200 for a defined scope, and you receive a fixed-scope proposal before any work begins. Use the [project estimator](/estimate) for a planning range.

## Questions that settle the decision
- How many people will use the CRM now, and in two years?
- Which steps of our process does no ready-made tool handle well?
- Which systems must the CRM exchange data with?
- Who must be able to see, edit and export client data, and where must it be stored?
- What do we do today in spreadsheets that should live in the CRM?
- If we outgrow a subscription, can we export all our data in a usable format?

If most answers point to a standard process and a small team, start with a subscription. If several answers point to a specific process, many users or important integrations, a custom build is worth pricing.

## Mistakes to avoid
- Buying the tool with the longest feature list and using a fraction of it.
- Building custom software before you have written down your process.
- Forgetting data migration. Moving years of contacts, notes and files needs planning in either case.
- Skipping training. Any CRM fails if the team does not trust it.
- Ignoring support. A custom CRM needs someone to keep it updated, backed up and secure after launch.

## See it before you decide
You can try working examples in our [live demos](/demos), including CRMs for real estate and immigration firms, then compare them with the subscription tools you are considering. If your business is in a specific sector, our [industry pages](/industries) show what we usually build for it.

Still unsure? [Book a free 30-minute consultation](/book) and we will tell you honestly whether a ready-made CRM or a custom one fits your business better.`,
  },
  {
    slug: "website-security-audit-checklist",
    title: "Website security audit checklist for small businesses",
    excerpt: "A practical checklist to review your website's security yourself: access, updates, HTTPS, forms, backups and monitoring.",
    category: "Security",
    date: "2026-12-12",
    body: `A website security audit checks who can get into your site, whether its software is up to date, how data travels and is stored, and whether you could recover quickly if something went wrong. You can run the basic checks below yourself in an afternoon. Anything you cannot answer confidently is worth handing to a specialist.

## Before you start
Write down everything your website depends on: the domain registrar, the hosting account, the content management system or framework, plugins and extensions, the database, payment and email services, and any third-party scripts such as chat widgets or analytics. Note who has a login to each. Most security problems hide in a service nobody remembered.

## 1. Accounts and access
- Remove logins for former staff, agencies and freelancers.
- Give each person their own account. Shared passwords cannot be traced or revoked cleanly.
- Turn on two-factor authentication for the hosting panel, domain registrar, admin area and email.
- Give people only the access they need. Not everyone needs to be an administrator.
- Check that the admin login page limits repeated failed attempts.

## 2. Software and updates
- Update the core platform, themes, plugins and libraries to supported versions.
- Delete plugins and themes you no longer use. Inactive code can still be attacked.
- Check that the server's language version, such as PHP or Node.js, still receives security fixes.
- Replace any component that is no longer maintained by its author.

## 3. HTTPS and security headers
- Every page should load over HTTPS, and plain http addresses should redirect to it.
- Check that the SSL certificate renews automatically and is not close to expiry.
- Confirm the site sends basic security headers, such as Strict-Transport-Security, X-Content-Type-Options and a Content-Security-Policy.
- Make sure only one version of your site is live. The www and non-www addresses should redirect to the same one.

Our free [website audit tool](/audit) checks HTTPS, security headers and other basics for any public site in a few seconds.

## 4. Forms, logins and user data
- Contact, booking and sign-up forms should have spam protection and rate limits.
- Validate everything users send on the server, not only in the browser.
- Store passwords only as strong hashes, never in plain text.
- Collect only the personal data you need, and know where it is stored and for how long.
- Check that error messages do not reveal technical details such as file paths or database errors.

## 5. Files and server configuration
- Directory listing should be switched off.
- Configuration files, backups and database dumps must never be publicly downloadable.
- Secret keys and passwords belong in environment settings, not in code or public files.
- File uploads should be limited by type and size, and stored where they cannot run as code.

## 6. Backups and recovery
- Back up both files and the database automatically, at least daily for active sites.
- Keep copies somewhere other than the server that hosts the site.
- Test a restore. A backup you have never restored is only a hope.
- Write down who to call and what to do if the site is hacked or goes offline.

Our article on [website backups](/blog/website-backups-explained) explains how to set this up properly.

## 7. Monitoring
- Set up uptime monitoring so you hear about outages before your customers do.
- Watch for unexpected new admin users, changed files or sudden traffic spikes.
- Review the hosting and admin logs after any suspicious event.
- Register your site with Google Search Console, which warns you if it detects malware or hacked content.

## 8. Third-party scripts and services
- List every external script on your pages and remove the ones you no longer use.
- Load scripts only from trusted providers.
- Check the security settings of connected services such as payment gateways, email providers and CRMs.

## How often to audit
Run this checklist at least twice a year, and again after any major change: a redesign, a new plugin, a new payment method or a change of developer. Sites that take payments or store personal data deserve a professional review at least once a year.

## When to call a professional
Get help if you find something you do not understand, if the site was built by someone who is no longer available, or if you handle payments or sensitive client data. A professional [security audit](/services/security-audit) goes further than a checklist: it tests for known vulnerabilities, reviews the code and server set-up, fixes the problems and gives you a prioritised report. Ours starts from $400 per audit.

If you would rather not think about updates, backups and monitoring at all, a monthly [care plan](/care) covers them for you. And if you are not sure where to start, [book a free 30-minute consultation](/book) and we will help you decide what matters most for your site.`,
  },
];
