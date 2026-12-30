const services = {
  'linkedin-marketing': {
    number: '01 / LINKEDIN MARKETING',
    title: 'LinkedIn Marketing',
    summary: 'Build a purposeful LinkedIn presence that attracts attention, starts conversations and supports your business goals.',
    points: ['Audience and positioning strategy', 'Profile and page messaging', 'Consistent content direction', 'Engagement and growth planning'],
    caseStudy: { title: 'From quiet profile to active conversations', summary: 'A professional services founder needed a clear LinkedIn presence and a repeatable content rhythm.', metrics: ['3-month content plan', 'Consistent weekly posting', 'Clear lead-generation CTA'] }
  },
  'profile-optimization': {
    number: '02 / PROFILE OPTIMIZATION',
    title: 'Profile Optimization',
    summary: 'Turn your profile into a clear professional destination that communicates your value at a glance.',
    points: ['Headline and about-section clarity', 'Experience and skills refinement', 'Trust-building profile elements', 'Clear calls to action'],
    caseStudy: { title: 'A profile that explains value in seconds', summary: 'A consultant’s profile was rewritten around a focused audience, outcome-led positioning and stronger calls to action.', metrics: ['Clear headline', 'Outcome-led About section', 'Sharper CTA'] }
  },
  'personal-branding': {
    number: '03 / PERSONAL BRANDING',
    title: 'Personal Branding',
    summary: 'Shape a distinctive professional identity rooted in your expertise, perspective and ambitions.',
    points: ['Personal brand positioning', 'Voice and messaging development', 'Content pillars', 'Visibility and reputation strategy'],
    caseStudy: { title: 'Making expertise recognisable', summary: 'A subject-matter expert built a consistent personal brand around practical insights and a distinctive point of view.', metrics: ['Defined brand voice', 'Four content pillars', 'Repeatable visibility plan'] }
  },
  'brand-positioning': {
    number: '04 / BRAND POSITIONING',
    title: 'Brand Positioning',
    summary: 'Define what makes you different, who you serve and why your audience should care.',
    points: ['Audience research', 'Competitive differentiation', 'Value proposition', 'Positioning statement'],
    caseStudy: { title: 'A clearer place in a crowded market', summary: 'A growing company clarified who it serves, what makes it different and why customers should choose it.', metrics: ['New value proposition', 'Audience focus', 'Competitive differentiation'] }
  },
  'content-strategy': {
    number: '05 / CONTENT STRATEGY',
    title: 'Content Strategy',
    summary: 'Create a consistent content direction that shares useful ideas and earns audience trust.',
    points: ['Content pillars and themes', 'Editorial planning', 'Message and format guidance', 'Publishing cadence'],
    caseStudy: { title: 'A sustainable content system', summary: 'A team replaced irregular posting with a practical editorial plan built around real customer questions.', metrics: ['Four core themes', 'Monthly calendar', 'Reusable formats'] }
  },
  'marketing-strategy': {
    number: '06 / MARKETING STRATEGY',
    title: 'Marketing Strategy',
    summary: 'Connect your goals, audience and channels with a focused plan for sustainable growth.',
    points: ['Goal and audience alignment', 'Channel strategy', 'Campaign planning', 'Performance measurement'],
    caseStudy: { title: 'Connecting marketing activity to growth', summary: 'A small business aligned its channels, campaign priorities and reporting around a single growth objective.', metrics: ['Focused channel mix', 'Campaign roadmap', 'Simple KPI dashboard'] }
  },
  'event-marketing': {
    number: '07 / EVENT MARKETING',
    title: 'Event Marketing',
    summary: 'Build momentum around your events with thoughtful messaging, promotion and audience engagement.',
    points: ['Pre-event messaging', 'Audience promotion', 'Live-event communication', 'Post-event follow-up'],
    caseStudy: { title: 'Turning an event into a campaign', summary: 'An industry event used a clear story and coordinated communications before, during and after the event.', metrics: ['Campaign storyline', 'Multi-channel promotion', 'Post-event follow-up'] }
  }
};

const key = location.hash.slice(1);
const service = services[key] || services['linkedin-marketing'];
document.title = `${service.title} — Narrative Solutions`;
document.querySelector('#service-number').textContent = service.number;
document.querySelector('#service-title').textContent = service.title;
document.querySelector('#service-summary').textContent = service.summary;
document.querySelector('#service-list').replaceChildren(...service.points.map(point => {
  const item = document.createElement('li');
  item.textContent = point;
  return item;
}));
document.querySelector('#case-study-title').textContent = service.caseStudy.title;
document.querySelector('#case-study-summary').textContent = service.caseStudy.summary;
document.querySelector('#case-study-metrics').replaceChildren(...service.caseStudy.metrics.map(metric => {
  const item = document.createElement('span');
  item.textContent = metric;
  return item;
}));
