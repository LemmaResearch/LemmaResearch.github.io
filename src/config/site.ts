export type SiteMode = 'private-prototype' | 'public';

export const site: {
  name: string;
  description: string;
  requestWorkspaceHref: string;
  skillReviewHref: string;
  intakeEmail: string;
  siteMode: SiteMode;
} = {
  name: 'LemmaLabs',
  description: 'Accountable AI: the operating system for agent work you can attribute, bound, review, and inspect.',
  requestWorkspaceHref: '/request-workspace/',
  skillReviewHref:
    'mailto:info@lemmatree.com?subject=LemmaLabs%20Agent%20Skill%20%26%20MCP%20Risk%20Review&body=Organisation%3A%0ARole%3A%0AComponent%20URL%20and%20commit%3A%0AIntended%20environment%3A%0AData%20or%20credentials%20it%20may%20access%3A%0A',
  intakeEmail: 'info@lemmatree.com',
  siteMode: 'private-prototype',
};
