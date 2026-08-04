export type SiteMode = 'private-prototype' | 'public';

export const site: {
  name: string;
  description: string;
  requestWorkspaceHref: string;
  siteMode: SiteMode;
} = {
  name: 'LemmaLabs',
  description: 'Accountable AI: the operating system for agent work you can attribute, bound, review, and inspect.',
  requestWorkspaceHref: '/request-workspace/',
  siteMode: 'private-prototype',
};
