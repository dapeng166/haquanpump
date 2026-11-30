// Single source of truth for company facts, navigation and SEO defaults.
// Edit here to update the whole site.

export const company = {
  name: "Shanghai Haquan Pump Valve Manufacturing Co., Ltd.",
  shortName: "Haquan Pump",
  founded: 2014,
  tagline: "Engineered Fluid Solutions for Global Industry",
  description:
    "Shanghai Haquan Pump Valve Manufacturing Co., Ltd. is a professional sewage pump manufacturer founded in 2014 and a supplier of genuine, original WILDEN, KSB and DESMI pumps — supplying sewage, submersible, cutter, self-priming and pipeline pumps, plus WILDEN AODD, KSB and DESMI ROTAN gear pumps for chemical, food and industrial transfer worldwide.",
  email: "sales@haquanpump.com",
  salesEmail: "sales@haquanpump.com",
  phone: "+86 150 0057 7161",
  phoneHref: "+8615000577161",
  whatsapp: "+8615000577161",
  address: {
    line1: "No. 868, Jinqi Road",
    line2: "Fengxian District",
    city: "Shanghai",
    postcode: "201400",
    country: "China",
    full: "No. 868, Jinqi Road, Fengxian District, Shanghai 201400, China",
  },
  // Used for canonical URLs / metadata / sitemap.
  url: "https://www.haquanpump.com",
  // Google Maps embed centred on Fengxian District, Shanghai.
  mapEmbed:
    "https://www.google.com/maps?q=Fengxian+District,+Shanghai,+China&output=embed",
  social: {
    linkedin: "https://www.linkedin.com/company/haquanpump",
    youtube: "https://www.youtube.com/@HaquanPump",
    facebook: "https://www.facebook.com/HaquanPump",
    x: "https://x.com/HaquanPump",
    pinterest: "https://www.pinterest.com/haquanpump/",
    whatsapp: "https://wa.me/8615000577161",
  },
} as const;

export const mainNav = [
  { key: "nav.home", href: "/" },
  { key: "nav.about", href: "/about" },
  { key: "nav.products", href: "/products" },
  { key: "nav.wilden", href: "/wilden-aodd-pumps" },
  { key: "nav.ksb", href: "/ksb-pumps" },
  { key: "nav.desmi", href: "/desmi-pumps" },
  { key: "nav.news", href: "/news" },
  { key: "nav.support", href: "/support" },
  { key: "nav.contact", href: "/contact" },
] as const;

/**
 * Brand pages, grouped under one "Brands" dropdown in the header so new brands
 * do not crowd the top bar. They stay in mainNav for the footer link list.
 */
export const brandNav = [
  { key: "nav.wilden", desc: "nav.wildenDesc", href: "/wilden-aodd-pumps" },
  { key: "nav.ksb", desc: "nav.ksbDesc", href: "/ksb-pumps" },
  { key: "nav.desmi", desc: "nav.desmiDesc", href: "/desmi-pumps" },
] as const;

export const industries = [
  "Sewage & Wastewater",
  "Municipal Water",
  "Food & Beverage",
  "Irrigation",
  "Biopharmaceutical",
  "Septic Tank Treatment",
  "Petrochemical",
  "Marine",
  "HVAC",
  "Power Plants",
] as const;

// WordPress REST API base. Override with NEXT_PUBLIC_WP_API_URL in .env.local.
export const WP_API_URL =
  process.env.NEXT_PUBLIC_WP_API_URL ?? "https://cms.haquanpump.com/wp-json";

export const siteConfig = {
  // Keyword-rich homepage title (the product lines we manufacture) + brand.
  defaultTitle:
    "Sewage Pumps, WILDEN AODD, Submersible, Self-Priming & Centrifugal Pumps | Haquan",
  titleTemplate: "%s | Haquan Pump",
  defaultDescription: company.description,
  ogImage:
    "https://www.haquanpump.com/og-home.jpg",
};
