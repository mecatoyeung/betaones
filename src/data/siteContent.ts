export interface PartnerAsset {
  id: 'hp' | 'dell' | 'lenovo' | 'checkpoint' | 'ruckus';
  name: string;
  logoPath: string;
}

export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://betaones.com'
).replace(/\/+$/, '');

export const COMPANY_INFO = {
  name: 'BetaOne Systems Limited',
  shortName: 'BetaOne',
  domain: SITE_URL,
  mapsUrl:
    'https://maps.google.com/?q=Westley+Square+48+Hoi+Yuen+Road+Kwun+Tong+Kowloon+Hong+Kong',
  phone: '+852 3797 7280',
  phoneHref: 'tel:+85237977280',
  email: 'Sales@betaones.com',
  emailHref: 'mailto:Sales@betaones.com',
  web3FormsAccessKey: 'c48c8b7f-f4f2-4b55-a11d-68eda85dcc95',
} as const;

export const PARTNERS: PartnerAsset[] = [
  {
    id: 'hp',
    name: 'HP',
    logoPath: assetUrl('images/partners/hp.png'),
  },
  {
    id: 'dell',
    name: 'Dell',
    logoPath: assetUrl('images/partners/dell.png'),
  },
  {
    id: 'lenovo',
    name: 'Lenovo',
    logoPath: assetUrl('images/partners/lenovo.png'),
  },
  {
    id: 'checkpoint',
    name: 'Check Point',
    logoPath: assetUrl('images/partners/checkpoint.png'),
  },
  {
    id: 'ruckus',
    name: 'Ruckus (CommScope)',
    logoPath: assetUrl('images/partners/ruckus.png'),
  },
];
