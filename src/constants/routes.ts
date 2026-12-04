export type RouteParams = ConstructorParameters<typeof URLSearchParams>[0];

const withParams = (path: string, params?: RouteParams) => {
  const query = new URLSearchParams(params).toString();
  return query ? `${path}?${query}` : path;
};

export const ROUTES = {
  home: (lang: string, params?: RouteParams) => withParams(`/${lang}`, params),
  about: (lang: string, params?: RouteParams) => withParams(`/${lang}/about`, params),
  volunteer: (lang: string, params?: RouteParams) => withParams(`/${lang}/volunteer`, params),
  volunteerForm: (lang: string, params?: RouteParams) => withParams(`/${lang}/forms/volunteer`, params),
  events: (lang: string, params?: RouteParams) => withParams(`/${lang}/events`, params),
  event: (lang: string, id: number, params?: RouteParams) => withParams(`/${lang}/events/${id}`, params),
  announcement: (lang: string, params?: RouteParams) => withParams(`/${lang}/announcement`, params),
  forOrganizations: (lang: string, params?: RouteParams) => withParams(`/${lang}/for-organizations`, params),
  faq: (lang: string, params?: RouteParams) => withParams(`/${lang}/faq`, params),
  legal: (lang: string, params?: RouteParams) => withParams(`/${lang}/legal`, params),
  privacy: (lang: string, params?: RouteParams) => withParams(`/${lang}/privacy`, params),
  agreement: (lang: string, params?: RouteParams) => withParams(`/${lang}/agreement`, params),
  racGuidelines: (lang: string, params?: RouteParams) => withParams(`/${lang}/rac-guidelines`, params),

  login: (lang: string, params?: RouteParams) => withParams(`/${lang}/login`, params),
  forgotPassword: (lang: string, params?: RouteParams) => withParams(`/${lang}/forgot-password`, params),
  resetPassword: (lang: string, params?: RouteParams) => withParams(`/${lang}/reset-password`, params),
  registerOrganization: (lang: string, params?: RouteParams) => withParams(`/${lang}/register/organization`, params),
  registerOrganizationComplete: (lang: string, params?: RouteParams) =>
    withParams(`/${lang}/register/organization/complete`, params),
  registerVolunteer: (lang: string, params?: RouteParams) => withParams(`/${lang}/register/volunteer`, params),
  registerVolunteerComplete: (lang: string, params?: RouteParams) =>
    withParams(`/${lang}/register/volunteer/complete`, params),

  dashboard: (lang: string, params?: RouteParams) => withParams(`/${lang}/dashboard`, params),
  volunteers: (lang: string, params?: RouteParams) => withParams(`/${lang}/volunteers`, params),
  volunteerDetail: (lang: string, id: number, params?: RouteParams) => withParams(`/${lang}/volunteers/${id}`, params),
  opportunities: (lang: string, params?: RouteParams) => withParams(`/${lang}/opportunities`, params),
  opportunityDetail: (lang: string, id: number, params?: RouteParams) =>
    withParams(`/${lang}/opportunities/${id}`, params),
  newOpportunity: (lang: string, params?: RouteParams) => withParams(`/${lang}/opportunities/new`, params),
  organizations: (lang: string, params?: RouteParams) => withParams(`/${lang}/organizations`, params),
  organizationDetail: (lang: string, id: number, params?: RouteParams) =>
    withParams(`/${lang}/organizations/${id}`, params),
  operatorDetail: (lang: string, id: number, params?: RouteParams) =>
    withParams(`/${lang}/organizations/operators/${id}`, params),
  discussions: (lang: string, params?: RouteParams) => withParams(`/${lang}/discussions`, params),
  calendar: (lang: string, params?: RouteParams) => withParams(`/${lang}/calendar`, params),
  calendarCreate: (lang: string, date?: string | null, params?: RouteParams) => {
    const query = new URLSearchParams(params);
    if (date) query.set("date", date);
    return withParams(`/${lang}/calendar/create`, query);
  },
  calendarEdit: (lang: string, id: number, params?: RouteParams) => withParams(`/${lang}/calendar/${id}/edit`, params),
  metrics: (lang: string, params?: RouteParams) => withParams(`/${lang}/metrics`, params),
  settings: (lang: string, params?: RouteParams) => withParams(`/${lang}/settings`, params),
  accounts: (lang: string, params?: RouteParams) => withParams(`/${lang}/accounts`, params),
  emails: (lang: string, params?: RouteParams) => withParams(`/${lang}/emails`, params),
  help: (lang: string, params?: RouteParams) => withParams(`/${lang}/help`, params),
  domains: (lang: string, params?: RouteParams) => withParams(`/${lang}/organizations/domains`, params),
  ngoVolunteers: (lang: string, params?: RouteParams) => withParams(`/${lang}/organizations/volunteers`, params),
} as const;

export const APP_SECTIONS = [
  "dashboard",
  "opportunities",
  "volunteers",
  "organizations",
  "discussions",
  "calendar",
  "metrics",
  "settings",
  "accounts",
  "emails",
  "help",
];
