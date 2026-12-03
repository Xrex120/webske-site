export default [
  {
    date: '2027-04-02',
    slug: 'easter-and-anzac-day-website-changes',
    section: 'Running a business',
    title: 'Easter and Anzac Day: the website changes worth making',
    crumb: 'Easter and Anzac Day',
    description: 'Four short April public holidays, one routine: hours, notices, voicemail and the bookings you cannot honour.',
    lead: 'April has more public holidays than any other month. A ten-minute routine stops the confusion before it starts.',
    body: `
<p>Good Friday, Easter Saturday, Easter Monday, Anzac Day. Four days when half your customers assume you are closed and the other half assume you are open. Neither group checks before ringing, which is why the website has to answer for you.</p>

<h2>The routine</h2>
<ol>
<li><strong>One line at the top of the site.</strong> "Closed Good Friday to Easter Monday. Back Tuesday 30 March." Adjust for your actual dates.</li>
<li><strong>Special hours on Google Business Profile.</strong> Set them per date, not as a general rule. This is what shows in <a href="/blog/business-not-showing-on-google-maps-sydney/">map results</a>.</li>
<li><strong>The phone message.</strong> Re-record it or update the greeting. "We're closed until Tuesday" saves everyone a minute.</li>
<li><strong>Your bookings.</strong> If you have a calendar, block the days. A booking you cannot honour costs more than the day off.</li>
</ol>

<h2>Anzac Day is different</h2>
<p>Trading restrictions apply in the morning in most states, and customers know it. If you are open in the afternoon, say so — it is one of the few days where being open is genuinely newsworthy.</p>

<h2>What to do with the enquiries that arrive anyway</h2>
<p>Leave the form on and make the confirmation email honest: "Thanks — we're closed until Tuesday and will reply then." People plan during long weekends; an enquiry written on Saturday is a job booked on Tuesday.</p>

<h2>After the break</h2>
<p>Take the notice down on the morning you reopen. A site still saying "closed for Easter" in May is a small sign that nobody is watching, and customers notice.</p>

<h2>The bigger point</h2>
<p>None of this is marketing. It is just not wasting the people who were already going to call you. That is usually worth more than another social post.</p>
`,
    faqs: [
      ['Do I need to change anything if I work alone?', 'Yes — especially then. There is nobody to answer the phone while you are away.'],
      ['Should I close the enquiry form?', 'No. Keep it open and set the expectation in the confirmation email.'],
      ['Does Google show my holiday hours automatically?', 'Only if you set special hours on the profile. Otherwise it shows your normal schedule.'],
    ],
  },
  {
    date: '2027-04-06',
    slug: 'a-good-trade-website-section-by-section',
    section: 'Web design',
    title: 'A good trade website, section by section',
    crumb: 'Section by section teardown',
    description: 'A walk through every section of a single-page trade site: what goes in it, what to leave out, and why it is in that order.',
    lead: 'Seven sections, in the order a customer makes a decision. Here is what belongs in each one.',
    body: `
<p>This is <a href="/websites-for-tradies/">the whole structure we build</a>, and the reasoning behind each part. If you are doing it yourself, copy the order.</p>

<h2>1. Hero</h2>
<p>Service, location, one differentiator, one action. "Emergency plumber, Parramatta and the Hills. Same-day callouts. Call 0400 000 000." Nothing else. No mission statement, no carousel.</p>

<h2>2. Services</h2>
<p>Four to eight sections, each with a heading that includes the service and the area, one line about the problem, two or three sentences about the fix, and a call button. This is where most of your search traffic lands.</p>

<h2>3. Proof</h2>
<p>Three reviews with names and suburbs, one or two real job photos, and your licence or registration details. Proof goes here because it answers "can I trust you" right after "what do you do".</p>

<h2>4. Service area</h2>
<p>The suburbs you cover, how far you travel, and response times. Specific and honest. This is also what tells Google you are local.</p>

<h2>5. Pricing</h2>
<p>A starting price, a range, or a clear explanation of how quoting works. "Callouts from $120, most jobs $180–$450, price confirmed before we start." Silence here costs enquiries.</p>

<h2>6. FAQ</h2>
<p>Six questions you answer on the phone every week. Written the way customers ask them, answered in two or three sentences. This section does a lot of quiet SEO work.</p>

<h2>7. Contact</h2>
<p>One short form — name, phone, what you need — plus your number, tappable, plus an email for the people who want to attach plans. One primary action.</p>

<h2>What is not on the list</h2>
<p>A separate About page, a team page, a news page, a testimonials page, a gallery page. None of them are wrong, they are just not where the decision happens. A paragraph of About belongs in the proof section; photos belong in the services.</p>

<h2>Why the order matters</h2>
<p>It follows the questions: what do you do, can I trust you, do you come here, what will it cost, what if I have a question, how do I reach you. Answer them in that order and people keep scrolling.</p>
`,
    faqs: [
      ['Do I need all seven sections?', 'You can drop the pricing section if you truly cannot publish a number, but replace it with how quoting works. Everything else earns its place.'],
      ['How long should each section be?', 'Two hundred to three hundred words for services, less for the rest. Skimmable beats thorough.'],
      ['Should the FAQ come before pricing?', 'Either works. We put pricing before FAQ because price is the more common blocker.'],
    ],
  },
  {
    date: '2027-04-09',
    slug: 'alt-text-and-file-names',
    section: 'Local SEO',
    title: 'Alt text, file names and the SEO you are throwing away',
    crumb: 'Alt text and file names',
    description: 'Two minutes of image hygiene that helps accessibility, local search and the people using your site on a bad connection.',
    lead: 'Every image on your site carries two pieces of text almost nobody fills in. Both are free, both help.',
    body: `
<p>When you upload a photo, it has a file name and an alt attribute. Both are read by search engines, and one is read by screen readers. Most <a href="/small-business-website-design-sydney/">small business sites</a> leave them as <code>IMG_4821.jpg</code> and empty.</p>

<h2>File names</h2>
<p>Rename before uploading: <code>switchboard-replacement-parramatta.jpg</code> instead of <code>IMG_4821.jpg</code>. Use hyphens, lower case, and describe the thing. It is a small signal, but it is also the kind of thing that accumulates across twenty images.</p>

<h2>Alt text</h2>
<p>Alt text describes the image for people who cannot see it and for search engines that cannot either. Write what is in the photo, plainly:</p>
<p>"New switchboard installed in a brick home in Parramatta" — not "electrician Parramatta best electrician Sydney".</p>
<p>Keyword stuffing in alt text is both bad practice and a mild spam signal. Describe the picture and the keywords usually follow naturally.</p>

<h2>When alt should be empty</h2>
<p>Decorative images — a background texture, a divider — should have <code>alt=""</code> so screen readers skip them. Empty alt is not the same as missing alt; missing alt makes a screen reader read out the file name.</p>

<h2>Why it matters for a local business</h2>
<ul>
<li><strong>Accessibility:</strong> it is the difference between a usable site and a frustrating one for a small but real group of customers.</li>
<li><strong>Image search:</strong> photos can appear in image results, which occasionally brings in work for visual <a href="/websites-for-tradies/">trades</a>.</li>
<li><strong>Relevance:</strong> a page full of described images about blocked drains is more clearly about blocked drains.</li>
</ul>

<h2>The five-minute job</h2>
<p>Open your site, right-click each image, and look at the file name and alt. Rename and rewrite the three that matter most — the hero and the two service photos. You do not need to fix all of them today.</p>

<h2>And while you are there</h2>
<p>Check the file sizes. A photo over 500KB is doing more harm than good, whatever its alt text says.</p>
`,
    faqs: [
      ['Does alt text help rankings?', 'It helps image search and page relevance. It is a small signal, but it is free and it helps real people.'],
      ['How long should alt text be?', 'One clear sentence, under about 125 characters.'],
      ['Can I leave alt blank?', 'Only for decorative images. Meaningful photos should be described.'],
    ],
  },
  {
    date: '2027-04-13',
    slug: 'abn-and-licence-number-on-your-website',
    section: 'Trust',
    title: 'Should your ABN and licence number be on your website?',
    crumb: 'ABN and licences',
    description: 'What to display, where to put it, and why checkable details beat every trust badge you could add.',
    lead: 'A licence number is the only claim on your website a customer can verify in thirty seconds. That makes it the most valuable line on the page.',
    body: `
<p>Trust badges are decoration. A licence number is evidence. One can be copied by anyone; the other can be looked up.</p>

<h2>What to show</h2>
<ul>
<li><strong>Trade licence number</strong> where your trade is licensed: electrical, plumbing, building, air conditioning, <a href="/website-design-for/pest-control/">pest control</a>.</li>
<li><strong>Professional registration</strong> for <a href="/who-we-build-for/">health practitioners</a>, and provider numbers where relevant.</li>
<li><strong>Insurance</strong> — public liability, and the amount if you are willing to state it.</li>
<li><strong>ABN</strong> for anyone invoicing businesses or wanting to be checked.</li>
</ul>

<h2>Where to put it</h2>
<p>In the proof section, near the reviews, and again in the footer. It does not need its own page — it needs to be visible without hunting.</p>
<p>For <a href="/websites-for-tradies/">trades</a>, the licence number is often required on advertising anyway, so putting it on the site is compliance as well as marketing.</p>

<h2>Why it works</h2>
<p>Because it changes the question. Instead of "can I trust this person", the customer asks "is this licence real", which takes them thirty seconds and usually ends with them being more confident than any testimonial could make them.</p>
<p>It also filters out the operators who cannot show one, which is a quieter benefit: customers who have learned to check are usually better customers.</p>

<h2>The mistakes</h2>
<p>Putting it only in a PDF. Putting it in an image, where it cannot be read or copied. Listing a licence that has expired. And hiding it at the bottom of a long About page that nobody scrolls to.</p>

<h2>If you do not have one</h2>
<p>Then say what you do have: insurance, guarantees, years in business, membership of an association. Honest specifics beat vague reassurance every time, and customers respect a business that is clear about what it is and is not.</p>
`,
    faqs: [
      ['Is it safe to publish my ABN?', 'Yes. It is a public business record and it is meant to be checkable.'],
      ['Where should the licence number go?', 'Proof section and footer. Visible, in text, not in an image.'],
      ['Do I need insurance details on the site?', 'Not the policy, just the fact and the level. It answers a question customers are already asking.'],
    ],
  },
  {
    date: '2027-04-16',
    slug: 'why-your-website-needs-a-privacy-policy',
    section: 'Running a business',
    title: 'Why your website needs a privacy policy',
    crumb: 'Privacy policy',
    description: 'What an enquiry form actually collects, what the law expects you to say about it, and the short version that covers most small businesses.',
    lead: 'If your site has a form, an analytics script or a booking tool, you are collecting personal information. That comes with an obligation to say so.',
    body: `
<p>A privacy policy is the least glamorous page on a website and one of the few that has a legal reason to exist. In Australia, the Privacy Act applies to most businesses with a turnover above the small business threshold, and to some below it — health providers, for example, regardless of size.</p>
<p>Even where it is not strictly required, the practical case is simple: a form that asks for a name and phone number collects personal information, and people are entitled to know what happens to it.</p>

<h2>What it needs to say</h2>
<ul>
<li><strong>What you collect:</strong> name, phone, email, job details, and technical data like analytics if you use it.</li>
<li><strong>Why:</strong> to quote and to do the work.</li>
<li><strong>Who else sees it:</strong> your booking tool, email provider, accountant, anyone you actually share it with.</li>
<li><strong>How long you keep it</strong> and how someone can ask you to delete it.</li>
<li><strong>How to contact you</strong> about it.</li>
</ul>

<h2>What it does not need</h2>
<p>Two thousand words of legal boilerplate copied from a template written for a multinational. A short, plain policy that accurately describes your business is better than a long one that does not.</p>

<h2>Where it goes</h2>
<p>Linked in the footer of every page, which is where people look. Not buried in a terms page, not in a pop-up nobody reads.</p>

<h2>The cookie question</h2>
<p>If you run analytics that sets cookies, say so. If you run advertising pixels, say so clearly. A one-line mention in the policy plus an honest cookie notice covers most <a href="/small-business-website-design-sydney/">small business sites</a> — you rarely need the elaborate consent banners that big publishers use.</p>

<h2>The practical version</h2>
<p>Half a page, written in your own words, checked once by someone who knows the rules for your industry, linked in the footer. Update it when you add a tool that touches customer data.</p>

<h2>Why customers notice</h2>
<p>Not many read it. But its absence is a small signal to the ones who look — and for health, finance and childcare businesses, it is one of the first things a cautious customer checks.</p>
`,
    faqs: [
      ['Do small businesses need a privacy policy?', 'Most that collect personal information should have one, and some industries require it regardless of size.'],
      ['Can I copy a template?', 'As a starting point, yes — but make sure it describes what you actually collect and who you share it with.'],
      ['Where does the link go?', 'In the footer of every page. That is where people expect to find it.'],
    ],
  },
  {
    date: '2027-04-20',
    slug: 'how-near-me-search-works',
    section: 'Local SEO',
    title: 'How “near me” search actually works',
    crumb: 'How “near me” works',
    description: 'What happens when someone searches for a plumber near me, and the three things that decide whether you appear.',
    lead: 'Nobody types your business name except people who already know you. Everyone else searches for the service and their location — and Google decides who is nearby.',
    body: `
<p>"Near me" is not a keyword you can stuff. It is a location the phone supplies, and Google uses it to rank businesses it believes are close, relevant and trustworthy.</p>

<h2>What Google uses</h2>
<ol>
<li><strong>Your profile's location and service area.</strong> The address or service area on your <a href="/blog/business-not-showing-on-google-maps-sydney/">Google Business Profile</a> is the foundation. Get the category right too.</li>
<li><strong>Proximity.</strong> How close you are to the searcher. You cannot change this, which is why a suburb or two of coverage is worth more than a national claim.</li>
<li><strong>Prominence.</strong> Reviews, photos, activity, citations, and links to your website. This is the part you can influence.</li>
<li><strong>Relevance.</strong> Whether your profile and site clearly say you do that specific job.</li>
</ol>

<h2>Why the website still matters</h2>
<p>The map result is one thing; the organic results underneath are another, and both draw on your site. A site with a section for each service, written with the service and the suburb in the heading, is relevant in a way a five-line home page is not.</p>

<h2>The three things to fix first</h2>
<ul>
<li><strong>Category.</strong> The primary category on your profile should be the thing you most want to be found for. Most businesses set it once and never look again.</li>
<li><strong>Reviews.</strong> Recency and volume, in that order of difficulty. Ten recent reviews beat ninety old ones.</li>
<li><strong>Service sections on the site.</strong> One per service, with the suburb named naturally in the heading and the first line.</li>
</ul>

<h2>What does not work</h2>
<p>Writing "near me" on your page. Faking a location in a suburb you do not service. Creating a profile for every suburb. Google has seen all of it and none of it survives contact with a real search.</p>

<h2>The honest expectation</h2>
<p>You will appear for searches near where you actually are, for services you clearly offer, with enough reviews to look established. That is a few suburbs wide, and for most <a href="/websites-for-tradies/">trades</a> it is exactly the patch they want.</p>
`,
    faqs: [
      ['Should I put “near me” in my page text?', 'No. Google uses the searcher\'s location. Write for the service and the suburb instead.'],
      ['Can I rank in suburbs I do not live in?', 'You can rank in areas you service, but proximity matters. Set a realistic service area rather than claiming the whole city.'],
      ['How important are reviews for map results?', 'They are one of the strongest signals you can influence, especially recent ones.'],
    ],
  },
  {
    date: '2027-04-23',
    slug: 'speed-to-lead-first-reply-wins',
    section: 'Conversion',
    title: 'Speed to lead: why the first reply wins',
    crumb: 'First reply wins',
    description: 'What happens to an enquiry in the first hour, and the small systems that make replying fast possible.',
    lead: 'Most customers contact three businesses. The first to reply usually gets the job — not the best, not the cheapest, the first.',
    body: `
<p>By the time someone fills in your form, they have probably already called someone else. Their motivation is high and their patience is low. An hour later it has halved; a day later they have booked somebody.</p>

<h2>What fast actually means</h2>
<p>Under an hour during the day is good. Under fifteen minutes is excellent. Same-day is the floor. Next-day is mostly a courtesy.</p>

<h2>Why it is hard for a trade</h2>
<p>Because you are on a ladder, under a house, or driving. Nobody expects you to answer mid-job, which is why the system has to do it for you.</p>

<h2>Three simple systems</h2>
<ol>
<li><strong>An instant acknowledgement.</strong> The form's confirmation message and email should arrive immediately and say when you will reply: "Thanks — I'll call you back within two hours."</li>
<li><strong>A notification you cannot miss.</strong> Form enquiries should land as a text or a push, not an email you check at 7pm.</li>
<li><strong>A two-minute call back.</strong> You do not need to quote on the spot. "I've got your details, I'll price it tonight" keeps you in front and takes ninety seconds.</li>
</ol>

<h2>What to say on the call</h2>
<p>Confirm the job, confirm the suburb, confirm when they will hear from you. Ask one question about timing: "Is this urgent or are you planning ahead?" That single answer tells you how fast to move.</p>

<h2>The website's part</h2>
<p>Make it easy to leave a number. Three fields, big button, confirmation that promises a specific response time. A form that says "we'll be in touch" is a promise nobody can hold you to, and customers know it.</p>

<h2>Measure it for a week</h2>
<p>Note the time of each enquiry and the time you replied. Most businesses are shocked by the gap. Closing it is usually worth more than any redesign.</p>
`,
    faqs: [
      ['How fast should I reply to a web enquiry?', 'Within an hour during working hours, and always the same day.'],
      ['Do automated replies count?', 'Only as a holding message. A real reply within two hours still beats an automated one.'],
      ['What if I am on the tools all day?', 'Route enquiries to text, and call back at lunch and at the end of the day. Two batches is enough.'],
    ],
  },
  {
    date: '2027-04-27',
    slug: 'when-a-competitor-outranks-you',
    section: 'Local SEO',
    title: 'When a competitor outranks you',
    crumb: 'Competitor outranking you',
    description: 'How to work out why the business above you is winning, and the changes that realistically close the gap.',
    lead: 'It is rarely one thing. Open the competitor’s site and profile side by side with yours and the gap is usually visible in ten minutes.',
    body: `
<p>Being second in your own suburb is frustrating, and the temptation is to assume they are paying for ads or gaming the system. Usually neither. Usually they have simply done more of the boring things.</p>

<h2>The ten-minute comparison</h2>
<ol>
<li><strong>Reviews:</strong> how many, how recent, how are they answered?</li>
<li><strong>Profile:</strong> categories, photos, hours, posts, services listed.</li>
<li><strong>Site speed:</strong> load both on mobile data and count.</li>
<li><strong>Service content:</strong> do they have a section for each service with the suburb named?</li>
<li><strong>Trust:</strong> licence, insurance, guarantees, real photos.</li>
<li><strong>Age and links:</strong> how long has the domain been around, who links to it?</li>
</ol>

<h2>What you can change quickly</h2>
<ul>
<li><strong>Reviews.</strong> Ask every finished job for one. Two a month changes the picture within a quarter.</li>
<li><strong>Profile completeness.</strong> Categories, services, photos, hours. An afternoon's work.</li>
<li><strong>Service sections.</strong> Adding four proper sections to your site covers a lot of searches you are currently invisible for.</li>
<li><strong>Speed.</strong> Compress images. Free and fast.</li>
</ul>

<h2>What takes longer</h2>
<p>Domain age and links. You cannot buy ten years of history, but you can start accumulating: local directories, supplier pages, sponsorships, associations, a genuinely useful blog post that people link to.</p>

<h2>What not to do</h2>
<p>Do not copy their content. Do not buy reviews. Do not create fake locations. Do not stuff keywords until the page is unreadable. All three work briefly and then cost you everything.</p>

<h2>The realistic expectation</h2>
<p>Local rankings move in weeks, not days, and they move most for businesses that keep doing small things consistently. If you do the four quick items above and keep asking for reviews, you will usually see movement within two to three months — and often sooner in <a href="/blog/business-not-showing-on-google-maps-sydney/">map results</a>.</p>
`,
    faqs: [
      ['Are they ranking because they pay for ads?', 'Ads are labelled. If they appear in the map pack, that is organic ranking, not spend.'],
      ['How long until I see movement?', 'Weeks for profile changes, one to three months for content and review gains.'],
      ['Should I match their prices?', 'No. Compete on clarity and proof, not on being the cheapest.'],
    ],
  },
  {
    date: '2027-04-30',
    slug: 'your-websites-job-in-the-sales-process',
    section: 'Strategy',
    title: 'Your website’s job in the sales process',
    crumb: 'Website’s job',
    description: 'Where the site actually sits between a Google search and a signed job, and what it needs to do at each step.',
    lead: 'The website does not sell the job. It moves someone one step closer to ringing you — and that is a much clearer brief.',
    body: `
<p>Business owners often expect a website to generate work on its own. It does not. It sits in the middle of a process and has one job: get the person to make contact.</p>

<h2>The process, in order</h2>
<ol>
<li><strong>They notice a problem.</strong> A leaking tap, a wedding date, a sore back.</li>
<li><strong>They search.</strong> Usually on a phone, usually with a location attached.</li>
<li><strong>They scan results.</strong> <a href="/blog/business-not-showing-on-google-maps-sydney/">Map pack</a> first, then organic. Your title and reviews decide the click.</li>
<li><strong>They land on your site.</strong> Three seconds to answer "do you do this, near me".</li>
<li><strong>They check you out.</strong> Reviews, licence, photos, price.</li>
<li><strong>They contact you.</strong> Call or form.</li>
<li><strong>You quote, they decide.</strong> The site's job is over, but it is still being read while they compare.</li>
</ol>

<h2>What the site must do at step four</h2>
<p>Answer three questions in the first screen: what do you do, where, and what do I do next. Everything else is secondary.</p>

<h2>At step five</h2>
<p>Provide checkable proof: reviews with names, licence numbers, real job photos, a price or a clear explanation of quoting. This is where most sites are thin, and where most decisions are actually made.</p>

<h2>At step six</h2>
<p>Make contact stupidly easy. Tappable number, three-field form, confirmation that says when you will reply.</p>

<h2>At step seven</h2>
<p>Still be good, because they will come back to it while your quote sits in their inbox. A site that felt solid during the search feels different when they are deciding whether to hand over a deposit.</p>

<h2>The implication</h2>
<p>If you want more work from your website, fix the steps closest to contact first. Speed to reply, a visible number, a form that works. Those convert traffic you already have, and they cost almost nothing.</p>
`,
    faqs: [
      ['Will a website bring me more work on its own?', 'Not on its own. It converts attention you already get from search, reviews and word of mouth.'],
      ['What is the highest-converting element?', 'Usually a visible, tappable phone number in the first screen.'],
      ['Do I need a landing page per campaign?', 'Only if you run paid ads. For organic local search, the service sections do the job.'],
    ],
  },
];
