import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StaticHtmlPage from "@/components/StaticHtmlPage";

const companyPages = {
  "g-pinoy": {
    filePath: "companies/g-pinoy.html",
    title:
      "G-Pinoy Construction & Development Inc. | Xandrea Harshey Services Inc.",
    description:
      "Residential, commercial, mixed-use, development, renovation, and construction management services.",
  },
  "facility-services": {
    filePath: "companies/facility-services.html",
    title: "Xandrea Facility Services | Xandrea Harshey Services Inc.",
    description:
      "Commercial cleaning, janitorial services, facility maintenance, building operations, and property support.",
  },
  "primeport-commodity": {
    filePath: "companies/primeport-commodity.html",
    title: "Primeport Commodity Inc. | Xandrea Harshey Services Inc.",
    description:
      "Commodity trading, import and export operations, international procurement, distribution, and trade partnerships.",
  },
  "property-services": {
    filePath: "companies/property-services.html",
    title:
      "Xandrea Construction & Property Services | Xandrea Harshey Services Inc.",
    description:
      "Construction, renovation, restoration, maintenance, and property improvement solutions.",
  },
} as const;

type CompanySlug = keyof typeof companyPages;

type CompanyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return Object.keys(companyPages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CompanyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = companyPages[slug as CompanySlug];

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
  };
}

export default async function CompanyPage({ params }: CompanyPageProps) {
  const { slug } = await params;
  const page = companyPages[slug as CompanySlug];

  if (!page) {
    notFound();
  }

  return <StaticHtmlPage filePath={page.filePath} />;
}
