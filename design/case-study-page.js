const stories = {
  commerce: {
    number: '01', discipline: 'SHOPIFY / DIGITAL EXPERIENCE', title: 'The Commerce Reframe.',
    dek: 'How a fashion ecommerce brand can turn a fragmented storefront into one connected, campaign-ready shopping experience.',
    industry: 'Fashion Ecommerce', visual: 'commerce',
    challenge: 'The confidential fashion brand had a strong product range, but its digital experience had grown in disconnected pieces. Product discovery was slower than it needed to be, campaign traffic often landed on generic pages, and the visual language changed between the advertisement, the store and the follow-up email. The opportunity was not simply to make the Shopify store look better. It was to connect the first impression to the final checkout decision.',
    solution: 'DevVolve would reframe the store around customer intent, create a reusable AI-assisted art direction system, and connect paid media with email journeys. Collections would be organized around occasions, style and product benefit. Priority product pages would use a sharper visual hierarchy, clearer delivery and size information, stronger proof points and more deliberate cross-sells. Campaigns would be separated into discovery, consideration and retargeting stages, with each ad route leading to a matching landing experience. Email would carry the relationship forward through welcome, browse-abandonment, cart-abandonment, post-purchase and reactivation journeys.',
    deliverables: ['Shopify storefront direction', 'Product discovery system', 'AI-assisted campaign art direction', 'Mobile shopping experience', 'Paid media creative routes', 'Lifecycle email journeys'],
    stats: [['1.7%', 'Broad ecommerce conversion reference'], ['2.2–2.8%', 'Modeled conversion planning range'], ['42.35%', 'Email open-rate benchmark context'], ['2%', 'Email click-rate benchmark context']]
  },
  campaigns: {
    number: '02', discipline: 'PAID MEDIA / AI-ASSISTED CREATIVE', title: 'A Campaign Worth Stopping For.',
    dek: 'How a growth team can connect audience insight, art direction and campaign execution into one clearer path to action.',
    industry: 'B2B SaaS', visual: 'campaign',
    challenge: 'The confidential SaaS brand had a valuable product, but paid attention was not becoming enough qualified demand. Campaigns generated clicks while broad messaging, generic landing pages and disconnected follow-up left prospects unsure why the product mattered to their specific situation. The advertising creative focused on features rather than the operational problem the product could solve, and visitors who were interested but not ready to book a demo had no useful next step.',
    solution: 'DevVolve would organize the campaign around audience and intent. Discovery, consideration and retargeting creative would each carry a distinct role, while campaign-specific landing pages would connect the promise in the advertisement to a focused product story. Each page would define the audience, name the problem, explain the workflow, handle objections and offer both a primary conversion action and a lower-commitment next step. Email would then educate prospects, answer objections and create a more deliberate route to a sales conversation.',
    deliverables: ['Audience and message architecture', 'Campaign creative routes', 'Landing-page direction', 'Email nurture sequence', 'Testing and optimization framework', 'Sales-handoff measurement plan'],
    stats: [['3.8%', 'SaaS landing-page median reference'], ['5.1%', 'SaaS Google Ads median reference'], ['4 stages', 'Discovery to decision journey'], ['1 system', 'Creative, landing page and email']]
  },
  discovery: {
    number: '03', discipline: 'SEO / GENERATIVE ENGINE OPTIMIZATION', title: 'Expertise, Easier to Discover.',
    dek: 'How a professional-services firm can make its expertise clearer to search engines, answer engines and the people making the decision.',
    industry: 'Professional Services', visual: 'discovery',
    challenge: 'The confidential firm had deep expertise, but its website described the business from the inside out. Service pages explained what the company offered without answering the practical questions prospects ask before they enquire: whether they need the service, what complexity is involved, what alternatives exist and what to look for in a provider. The result was a content system that was accurate, but difficult to discover and difficult for modern answer engines to interpret.',
    solution: 'DevVolve would rebuild the information architecture around customer problems and decision stages. Service hubs, question-led content, comparison pages, structured definitions and stronger internal linking would give the firm a clearer search foundation. Generative Engine Optimization would make the firm’s entities, expertise and service relationships easier for AI-powered answer engines to understand, while technical SEO would strengthen crawlability, metadata, canonical URLs, structured data and sitemap configuration.',
    deliverables: ['Search-intent audit', 'Content architecture', 'Technical SEO priorities', 'Answer-led service content', 'Entity and structured-information system', 'Measurement and reporting framework'],
    stats: [['6–12 mo', 'Search visibility evaluation window'], ['3 layers', 'Content, structure and authority'], ['1 source', 'Connected search knowledge system'], ['0 claims', 'No ranking or citation guarantees']]
  }
};

const key = document.body.dataset.caseStudy;
const story = stories[key] || stories.commerce;
const set = (selector, value) => { const node = document.querySelector(selector); if (node) node.textContent = value; };
const sections = document.querySelectorAll('.case-page-section');
sections[0]?.setAttribute('id', 'challenge');
sections[1]?.setAttribute('id', 'solution');
document.querySelector('.case-page-disclosure')?.setAttribute('id', 'disclosure');
const header = document.querySelector('.case-page-nav');
if (header && !header.querySelector('.case-page-rail')) {
  const rail = document.createElement('nav');
  rail.className = 'case-page-rail';
  rail.setAttribute('aria-label', 'Case study sections');
  [['challenge', 'Challenge'], ['solution', 'Solution'], ['deliverables', 'Deliverables'], ['disclosure', 'Disclosure']].forEach(([id, label]) => {
    const link = document.createElement('a'); link.href = `#${id}`; link.textContent = label; rail.append(link);
  });
  header.append(rail);
}
set('[data-story-number]', story.number);
set('[data-story-discipline]', story.discipline);
set('[data-story-title]', story.title);
set('[data-story-dek]', story.dek);
set('[data-story-industry]', story.industry);
set('[data-story-challenge]', story.challenge);
set('[data-story-solution]', story.solution);
const visual = document.querySelector('.case-page-visual');
if (visual) visual.classList.add(`is-${story.visual}`);
const statGrid = document.querySelector('.case-page-stats');
story.stats.forEach(([value, label]) => {
  const card = document.createElement('div'); card.className = 'case-page-stat';
  const strong = document.createElement('strong'); strong.textContent = value;
  const span = document.createElement('span'); span.textContent = label;
  card.append(strong, span); statGrid.append(card);
});
const deliverables = document.querySelector('.case-page-deliverables');
story.deliverables.forEach(item => { const li = document.createElement('li'); li.textContent = item; deliverables.append(li); });
document.title = `${story.title} — DevVolve`;
