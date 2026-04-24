import { Helmet } from "react-helmet-async";

interface SeoProps {
  title?: string;
  description?: string;
  type?: string;
}

export function Seo({ title, description, type = "website" }: SeoProps) {
  const defaultTitle = "SSL INFRAA – Infrastructure Contractors";
  const defaultDescription = "Reliable infrastructure execution for roads, earthwork & civil projects since 2016.";
  const fullTitle = title ? `${title} | SSL INFRAA` : defaultTitle;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:type" content={type} />
    </Helmet>
  );
}
