export default [
  {
    date: '2027-03-02',
    slug: 'trust-signals-customers-check-first',
    section: 'Trust',
    title: 'The trust signals customers check in the first ten seconds',
    crumb: 'Trust signals',
    description: 'What makes a stranger decide your business is safe to call, and the cheap details that quietly do the work.',
    lead: 'Trust is not a feeling. It is a list of small facts a customer checks without noticing, and most of them cost nothing to add.',
    body: `
<p>When someone lands on a <a href="/websites-for-tradies/">trade website</a>, they are running a silent checklist: is this a real business, will they turn up, will they rip me off. Ten seconds later they have either tapped the number or gone back to Google.</p>
<p>Here is what they are checking.</p>

<h2>A phone number they can see and tap</h2>
<p>A business that hides its number is a business with something to hide. A number at the top, tappable, with the area code visible, answers the first question instantly.</p>

<h2>An address or a stated service area</h2>
<p>Not necessarily a street address — plenty of trades work from a van. But "Parramatta and the Hills, up to 30km" tells the customer you are local, which is most of what they wanted to know.</p>

<h2>Reviews with names and dates</h2>
<p>Three reviews from the last few months, with first names and suburbs, beat a page of testimonials attributed to "Satisfied Customer, Sydney". Recency is the part that reads as real.</p>

<h2>Licence, insurance and registration</h2>
<p>Whatever applies to your trade. An <a href="/website-design-for/electricians/">electrician</a>'s licence number, a builder's insurance, a <a href="/who-we-build-for/">health practitioner</a>'s registration. These are checkable facts, and checkable facts are the strongest kind.</p>

<h2>Photos of actual work</h2>
<p>A stock photo of a smiling man in a hard hat says nothing. A slightly imperfect photo of a real switchboard in a real house says everything: this business does this work, here, now.</p>

<h2>Plain language</h2>
<p>Jargon reads as evasion to a customer who does not know the words. Plain language reads as confidence — you do not need to hide behind terminology.</p>

<h2>An obvious way to pay</h2>
<p>Not on the website, but on the quote. If a customer cannot tell whether you take card, they start wondering about everything else. Say it once, somewhere.</p>

<h2>What does not build trust</h2>
<p>Badges nobody recognises, "as seen in" logos from a 2017 directory, counters of jobs completed, and any claim with a round number attached to nothing. Every unverifiable claim makes the verifiable ones look shakier.</p>

<h2>The order matters</h2>
<p>Phone number, service area, reviews, licence, photos. That is the order customers check, and it is the order these should appear down the page.</p>
`,
    faqs: [
      ['Do I need a street address on my site?', 'Only if customers visit you. Otherwise a clear service area is better and avoids people turning up at your house.'],
      ['Are video testimonials worth it?', 'They are powerful but rarely worth the production effort. A written review with a name and suburb does most of the work.'],
      ['What if I have no reviews yet?', 'Ask your last five customers. Most will say yes if you send the link the same day.'],
    ],
  },
  {
    date: '2027-03-05',
    slug: 'how-to-handle-a-negative-google-review',
    section: 'Reviews',
    title: 'How to handle a negative Google review',
    crumb: 'Negative reviews',
    description: 'What to do in the first hour, what to write back, and when removal is actually possible.',
    lead: 'One bad review does less damage than a bad reply. Here is the calm version of what to do.',
    body: `
<p>A negative review is public, permanent-ish and personally annoying. It is also, statistically, one of the smaller factors in whether someone calls you — customers expect to see a bad one among the good, and they are more interested in your response than in the complaint.</p>

<h2>First: is it genuine?</h2>
<p>Most are. A customer who felt overcharged, kept waiting or ignored is entitled to say so, and arguing rarely helps.</p>
<p>Some are not: competitors, people who were never customers, or someone reviewing the wrong business. Those can be reported to Google and sometimes removed, but the bar is high and the process is slow. Report it and move on.</p>

<h2>What to write back</h2>
<ol>
<li><strong>Thank them for the feedback</strong> — one line, no sarcasm.</li>
<li><strong>Acknowledge the specific thing</strong> — "You're right that we were late on the Tuesday."</li>
<li><strong>Say what changed</strong> — "We've changed how we book morning jobs so this doesn't repeat."</li>
<li><strong>Take it offline</strong> — "Give me a call on the number on our site and I'll sort it out."</li>
</ol>
<p>Four sentences. No excuses, no blame, no paragraph of context that reads as defensive.</p>

<h2>What not to write</h2>
<p>"We're sorry you feel that way" — the classic non-apology, and customers can smell it. Anything that disputes their version of events in public. Anything long. Anything written within ten minutes of reading it.</p>

<h2>Wait an hour before replying</h2>
<p>Not a marketing tactic — a temperament one. The reply is read by every future customer, and they are judging your composure, not the dispute.</p>

<h2>Ask happy customers for reviews</h2>
<p>The practical answer to a bad review is volume. Ten recent good reviews make one bad one a footnote. This is not manipulation; it is just asking more people than you currently do.</p>

<h2>What customers actually think</h2>
<p>A 4.6 with a mix of reviews, honestly answered, converts better than a suspiciously perfect 5.0. The bad review is not the problem. The unanswered one is.</p>
`,
    faqs: [
      ['Can I get a fake review removed?', 'Sometimes, if it clearly breaches Google\'s policies. Report it, but do not wait for the outcome before replying.'],
      ['Should I reply to every review?', 'Reply to all negative ones and most positive ones. Short replies are fine and are read by future customers.'],
      ['Does one bad review hurt rankings?', 'Not directly. Review signals matter, but a single negative review will not sink a local listing.'],
    ],
  },
  {
    date: '2027-03-09',
    slug: 'ssl-hosting-and-scary-browser-warnings',
    section: 'Hosting',
    title: 'SSL, hosting and the warnings that scare customers away',
    crumb: 'Hosting and SSL',
    description: 'The padlock, the “not secure” warning, and what hosting actually means for a small business site.',
    lead: 'If a browser tells a customer your site is not secure, they leave. It is a five-dollar problem that costs thousands in lost enquiries.',
    body: `
<p>Modern browsers have become dramatic. Load a site without HTTPS and Chrome or Safari may show a warning before the page even appears. That warning is read as "this business is dodgy", and no amount of good work on the page survives it.</p>

<h2>What SSL actually is</h2>
<p>A certificate that encrypts the connection between the visitor and your site, shown as the padlock and the "https" in the address. It does not make your site secure in any broader sense, and it does not protect your email. It just stops the browser complaining.</p>
<p>It used to cost money. Now it is free through almost every host, and there is no reason to run without it.</p>

<h2>How to check</h2>
<p>Open your site and look at the address bar. Padlock, https, no warning. Then check the <code>www</code> version and the plain <code>http</code> version — both should end up at the secure address, not at an error.</p>

<h2>What hosting actually is</h2>
<p>A computer somewhere that serves your files. For a static <a href="/small-business-website-design-sydney/">small business site</a> it is a commodity: cheap, fast, and mostly interchangeable. You are not buying power, you are buying reliability and support.</p>
<p>What matters: the site is fast, it stays up, the certificate renews automatically, and you can get your files out if you want to leave.</p>

<h2>The trap to avoid</h2>
<p>Hosting that comes "free" with a build, where the files cannot be exported and the domain is registered to the provider. That is not hosting, it is a lock-in. You will find out at the worst possible moment.</p>

<h2>What we do</h2>
<p>Static files, hosted with a certificate that renews itself, on an account the client controls. It <a href="/how-much-does-a-website-cost/">costs a few dollars a month</a> and it means nobody is held hostage — including by us.</p>

<h2>If you see a warning right now</h2>
<p>Do not ignore it, and do not wait for the redesign. Ask your host to enable the free certificate. It is usually a checkbox and a few minutes.</p>
`,
    faqs: [
      ['Does SSL help SEO?', 'Yes, as a small ranking signal. Mostly it prevents a warning that loses visitors instantly.'],
      ['How much should hosting cost?', 'For a static small business site, a few dollars a month. More than $30 a month should buy you real support.'],
      ['Can I host with my domain registrar?', 'Yes, often the simplest option. Just make sure you can move later if you want to.'],
    ],
  },
  {
    date: '2027-03-12',
    slug: 'should-your-prices-be-on-your-website',
    section: 'Pricing',
    title: 'Should your prices be on your website?',
    crumb: 'Prices on your site',
    description: 'The case for publishing a starting price, the case against, and the middle option that works for most trades.',
    lead: 'Half your customers leave because they cannot find a price. The other half would leave if the price was wrong. There is a way through.',
    body: `
<p>It is the most argued-about question in small business web copy. The answer is less about philosophy than about what kind of work you do.</p>

<h2>Why publishing helps</h2>
<ul>
<li><strong>It filters.</strong> Someone with a $200 budget and a $3,000 job does not waste your quoting time.</li>
<li><strong>It answers the first question.</strong> Every customer asks about price. Answering it on the page means they arrive at the phone already comfortable.</li>
<li><strong>It is a differentiator.</strong> Most competitors hide it, so publishing it reads as confidence.</li>
<li><strong>It earns search traffic.</strong> "How much does X cost in Sydney" is one of the most-searched questions in <a href="/websites-for-tradies/">every trade</a>.</li>
</ul>

<h2>Why it can hurt</h2>
<ul>
<li><strong>Every job is different.</strong> A published price invites arguments when the real job is bigger.</li>
<li><strong>Competitors read it.</strong> Not a big problem — they are not your customers.</li>
<li><strong>It anchors you low.</strong> A cheap starting price can make a premium business look budget.</li>
</ul>

<h2>The middle path that works</h2>
<p>Publish a starting point and explain what moves it:</p>
<p>"Callouts from $120, including the first half hour. Most jobs are between $180 and $450 depending on access and parts. We confirm the price before we start."</p>
<p>That does three things: it answers the question, it sets an expectation, and it promises no surprises. The last part is what customers actually want — not the cheapest number, but no shock at the end.</p>

<h2>When to publish a full price</h2>
<p>When the job is genuinely standardised: a fixed-price service, a defined package, a consultation fee. If you can quote it accurately over the phone in thirty seconds, you can publish it.</p>

<h2>When not to</h2>
<p>Custom builds, complex installations, anything where a wrong number costs you money on every job. Publish the range and the process instead.</p>

<h2>The one thing never to do</h2>
<p>Say nothing at all. "Contact us for pricing" is the answer that sends people to a competitor who said something.</p>
`,
    faqs: [
      ['Will publishing prices lose me jobs?', 'It will lose the jobs that were never profitable. That is usually a gain.'],
      ['What if my prices are high?', 'Publish them with the reason: guarantee, materials, response time. High prices with a reason convert better than hidden ones.'],
      ['Should I publish a price list as a PDF?', 'No. PDFs are not readable on a phone and Google cannot index them well. Put it on the page.'],
    ],
  },
  {
    date: '2027-03-16',
    slug: 'booking-systems-when-they-help',
    section: 'Tools',
    title: 'Booking systems: when they help and when they hurt',
    crumb: 'Booking systems',
    description: 'Who should let customers book online, who should not, and how to add a booking link without breaking your site.',
    lead: 'Online booking saves phone calls and loses jobs. Which one it does depends on the shape of your work.',
    body: `
<p>A booking button is a strong promise: you can pick a time and it will be honoured. For some businesses that is exactly right. For others it creates a commitment the work cannot keep.</p>

<h2>Where booking works well</h2>
<ul>
<li><strong>Fixed-length appointments.</strong> <a href="/website-design-for/physiotherapists/">Physio</a>, dental, tutoring, dog grooming, barbering, massage.</li>
<li><strong>Predictable demand.</strong> You know roughly how many people will book and can staff for it.</li>
<li><strong>Repeat customers.</strong> People who already know what they want and would rather not ring.</li>
</ul>

<h2>Where it struggles</h2>
<ul>
<li><strong>Emergency work.</strong> Nobody with a burst pipe wants to book a slot next Tuesday. They want a phone answered now.</li>
<li><strong>Variable job length.</strong> A <a href="/websites-for-tradies/">tradie</a> who does a two-hour job and an eight-hour job cannot offer the same slots.</li>
<li><strong>Quotes first.</strong> If the job needs assessing before it can be priced, a booking form just adds a step.</li>
</ul>

<h2>The hybrid most trades use</h2>
<p>Keep the phone as the primary action, and offer booking for the specific, standard services that suit it: a callout, a quote visit, a service. Two paths, clearly labelled, so the customer picks what matches their situation.</p>

<h2>How to add one without hurting the page</h2>
<p>Use a link to the booking page rather than an embedded widget. Embedded calendar scripts are heavy, they slow the page, and they often look like a different website dropped into yours.</p>
<p>If you must embed, test the load time on mobile data first. A two-second delay to show a calendar costs more enquiries than the calendar saves.</p>

<h2>Do not automate the whole conversation</h2>
<p>The businesses that get the most from booking still ring the customer before a big job. Booking handles the small, standard work; a conversation handles everything else. Automating the second part is how you end up with a full calendar and the wrong jobs in it.</p>

<h2>Measure it</h2>
<p>Before adding one, count enquiries for a month. After adding one, count again. If bookings went up and total jobs went down, the system is capturing the wrong customers.</p>
`,
    faqs: [
      ['Should a trade business offer online booking?', 'For standard services, yes, as a secondary option. Emergencies and quotes still belong on the phone.'],
      ['Does a booking widget slow my site?', 'Often, yes. Link to the booking page instead of embedding it.'],
      ['Which booking tool is best?', 'Whichever one you will actually maintain. The tool matters far less than keeping the calendar accurate.'],
    ],
  },
  {
    date: '2027-03-19',
    slug: 'autumn-content-plan',
    section: 'Seasonal',
    title: 'The autumn content plan: what to publish before winter',
    crumb: 'Autumn content plan',
    description: 'Six topics worth writing in autumn, why winter demand starts in April, and how to publish without adding work.',
    lead: 'Search traffic for winter work starts climbing in April and peaks in June. By then it is too late to write about it.',
    body: `
<p><a href="/websites-for-tradies/">Every trade</a> has a seasonal curve, and the website is always one season behind. The heater installer gets busy in June and writes a blog post in July, when the searches are already falling.</p>
<p>Autumn is when you write for winter.</p>

<h2>Why it works</h2>
<p>Google needs time to notice a new page, and customers need time to read it before they need it. A post published in April has eight weeks to settle before the first cold snap. One published in June starts from zero.</p>

<h2>Six topics for autumn</h2>
<ol>
<li><strong>The pre-winter check.</strong> What a customer should test before the cold: heating, hot water, gutters, drainage, insulation.</li>
<li><strong>What winter costs.</strong> Emergency callout prices, after-hours rates, why the same job costs more on a Sunday night.</li>
<li><strong>The problem you see every June.</strong> The one fault that fills your calendar when the temperature drops.</li>
<li><strong>Maintenance that prevents the emergency.</strong> Servicing, cleaning, clearing. Cheap now, expensive later.</li>
<li><strong>A comparison.</strong> Repair or replace, service or new unit, this product or that one.</li>
<li><strong>Local conditions.</strong> What winter does in your patch — the suburbs with the old systems, the streets that flood.</li>
</ol>

<h2>Publishing without adding work</h2>
<p>You do not need a content calendar or a writer. One post a month is enough, if it is specific. Write the answer to the question you are asked most in that season, in the words the customer used when they asked it.</p>

<h2>Link it to a service section</h2>
<p>Every post should point back to the relevant section of your site with a link and a call to action. The post earns the visit; the section converts it.</p>

<h2>Reuse it next year</h2>
<p>Update the date, refresh a paragraph, publish again. Seasonal posts are meant to be recycled — the question is the same every year and the answer only changes a little.</p>
`,
    faqs: [
      ['How far ahead should I publish seasonal content?', 'Six to eight weeks before the season starts. That is roughly the window Google needs to start ranking it.'],
      ['Do I need a blog for this?', 'It helps, because it gives each seasonal piece its own address. A single page updated each year also works.'],
      ['How long should seasonal posts be?', 'Short and specific is fine — five hundred words that answer the question beats two thousand that circle it.'],
    ],
  },
  {
    date: '2027-03-23',
    slug: 'internal-links-the-free-seo-you-skip',
    section: 'Local SEO',
    title: 'Internal links: the free SEO you are probably skipping',
    crumb: 'Internal linking',
    description: 'How linking your own pages together helps people and search engines, and where to put the links.',
    lead: 'Most small business sites have no internal links at all. Adding a handful is the cheapest ranking work available.',
    body: `
<p>Internal links are links from one page of your site to another. They cost nothing, they take minutes, and they do two jobs at once: they help visitors find the next thing, and they tell Google which pages matter and what they are about.</p>

<h2>Why they matter for a small site</h2>
<p>If a page has no links pointing to it, it is nearly invisible. Google discovers pages by following links. On a five-page site this is obvious; on a site with a blog it is the difference between posts that rank and posts nobody finds.</p>
<p>They also pass relevance. A link from your blocked drains post to your plumbing service section, using the words "blocked drains in Parramatta", tells Google those two pages are about the same thing.</p>

<h2>Where to put them</h2>
<ul>
<li><strong>From a blog post to the service section it is about.</strong> Always. It is the natural next step for the reader anyway.</li>
<li><strong>From a service section to a related post</strong> that answers a deeper question.</li>
<li><strong>Between related posts</strong> — "we covered reviews in more detail here".</li>
<li><strong>From the home page to your most important pages</strong>, if you have more than one.</li>
</ul>

<h2>How to write the link</h2>
<p>Use the words a person would search, not "click here". "Our guide to <a href="/blog/asking-for-google-reviews/">asking for Google reviews</a>" is a good link. "Click here" tells Google nothing.</p>
<p>Keep them in the body text where they belong, not dumped in a "related links" list at the bottom. Context is most of the value.</p>

<h2>How many</h2>
<p>Two or three per page is plenty on a small site. More than that and the page starts to read like a directory rather than an answer.</p>

<h2>The five-minute audit</h2>
<p>Open your newest blog post. Does it link anywhere except the home page? If not, add two links: one to the service it is about, one to a related post. Then do the same next month. After a year you have a site that holds together instead of a pile of orphaned pages.</p>
`,
    faqs: [
      ['How many internal links should a page have?', 'Two or three contextual links is plenty for a small business site. Quality of relevance beats quantity.'],
      ['Should I link from the footer?', 'Footer links help navigation but carry little relevance weight. Put the important ones in the body text.'],
      ['Do internal links help local SEO?', 'They help overall site structure and relevance, which supports local rankings indirectly.'],
    ],
  },
  {
    date: '2027-03-26',
    slug: 'title-tags-and-meta-descriptions',
    section: 'Local SEO',
    title: 'Title tags and meta descriptions for local businesses',
    crumb: 'Titles and descriptions',
    description: 'The two lines of text Google shows for your page, how to write them, and the mistakes that waste them.',
    lead: 'Your title tag and description are the ad Google runs for free. Most small businesses leave them as the default.',
    body: `
<p>When your page appears in search results, Google shows a headline and two lines of text. Those come from your title tag and meta description. They are the difference between a click and a scroll past, and they take four minutes to write.</p>

<h2>The title tag</h2>
<p>Roughly 60 characters before Google truncates it. The pattern that works locally:</p>
<p><strong>Service in Suburb | Business Name</strong></p>
<p>"Emergency Electrician Parramatta | Smith Electrical". Service first, because that is what was searched; location second; brand last, for the people who already know you.</p>
<p>Avoid: stuffing three services and four suburbs into one title. It gets cut off and reads as spam.</p>

<h2>The meta description</h2>
<p>Around 150 characters. It does not affect rankings directly, but it affects whether anyone clicks, which affects everything else.</p>
<p>Write it like a sentence to a person: "Same-day callouts across Parramatta and the Hills. Licensed, insured, fixed prices before we start. Call for a quote."</p>
<p>Include a reason to choose you and a nudge to act. Google bolds the words that match the search, so use the words people search.</p>

<h2>The mistakes</h2>
<ul>
<li><strong>Leaving the default.</strong> "Home | My Website" tells nobody anything.</li>
<li><strong>The same title on every page.</strong> Duplicate titles make Google pick for you.</li>
<li><strong>Keyword stuffing.</strong> "Plumber Parramatta Plumber Near Me Cheap Plumber" reads as a warning sign.</li>
<li><strong>Missing descriptions.</strong> Google will pull a random paragraph instead, often a bad one.</li>
</ul>

<h2>Where to edit them</h2>
<p>In the page's <code>&lt;head&gt;</code>, or in your CMS's SEO fields. If your site is a single page, there is one title and one description — make them count.</p>

<h2>Check them the way a customer does</h2>
<p>Search your own business name and your main service in a private browser window. Look at what appears. If you would not click it, nobody else will.</p>
`,
    faqs: [
      ['Do meta descriptions affect rankings?', 'Not directly. They affect click-through rate, which affects how well the page performs over time.'],
      ['How long should a title be?', 'About 60 characters, so it is not cut off on a phone.'],
      ['Should I include my suburb in the title?', 'Yes, if you serve a specific area. It is the strongest local signal in the result.'],
    ],
  },
  {
    date: '2027-03-30',
    slug: 'what-happens-when-you-stop-updating-your-website',
    section: 'Maintenance',
    title: 'What happens when you stop updating your website',
    crumb: 'Website decay',
    description: 'The slow ways a site stops working when nobody looks after it, and the quarterly routine that prevents it.',
    lead: 'Websites do not break all at once. They decay — a dead link here, an old price there — until a customer notices before you do.',
    body: `
<p>A website is not a poster. It has moving parts: plugins that update, forms that stop delivering, phone numbers that change, images that get deleted from a library. Left alone for two years, most <a href="/small-business-website-design-sydney/">small business sites</a> are quietly broken in three or four places.</p>

<h2>What usually breaks first</h2>
<ul>
<li><strong>The enquiry form.</strong> Email settings change, spam filters tighten, and enquiries start vanishing. Nobody notices until a customer mentions they never heard back.</li>
<li><strong>The certificate.</strong> SSL renews automatically on most hosts — until it does not, and the browser starts warning visitors.</li>
<li><strong>Prices and hours.</strong> The most-read facts on the site are also the most likely to be out of date.</li>
<li><strong>Links.</strong> A supplier page moves, a directory closes, a blog post points at a 404.</li>
<li><strong>Plugins and themes.</strong> If your site runs on a CMS, outdated plugins are both a security risk and a speed problem.</li>
</ul>

<h2>Why it matters more than it looks</h2>
<p>None of these are dramatic on their own. Together they make a site feel abandoned, and an abandoned site makes customers wonder what else has been let go.</p>
<p>There is also a search angle: broken links, slow pages and thin content all quietly reduce how well you rank.</p>

<h2>The quarterly routine</h2>
<ol>
<li>Send a test enquiry. Confirm it arrives.</li>
<li>Open the site on your phone and tap the number.</li>
<li>Check the address bar for the padlock.</li>
<li>Read your prices and hours.</li>
<li>Click three links you know about.</li>
</ol>
<p>Ten minutes, four times a year. That is the whole maintenance plan for a static site. If you would rather hand it to someone else, <a href="/premium/">Premium</a> includes 12 months of small updates.</p>

<h2>If it has been years</h2>
<p>Do the five checks first. If two or more fail, it is probably worth rebuilding rather than patching — a fast single-page site with current content is often cheaper than chasing problems one at a time.</p>
`,
    faqs: [
      ['How often should a website be updated?', 'Content updates whenever facts change, plus a ten-minute check each quarter.'],
      ['Do I need a maintenance plan?', 'For a static site, not really. For a CMS with plugins, yes — security updates matter.'],
      ['Is an old site bad for SEO?', 'Age is fine; staleness is not. Outdated content and broken links hurt, and a slow site hurts more.'],
    ],
  },
];
