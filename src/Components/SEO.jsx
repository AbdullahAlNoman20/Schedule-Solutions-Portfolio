
import { useEffect } from 'react';
import { useCanonicalUrl, useDocumentTitle, useMetaDescription, useMetaKeywords } from '../hooks/useDocumentTitle';

const SEO = ({
  title,
  description,
  keywords,
  url,
  image = "/favicon.png"
}) => {
  useDocumentTitle(title);
  useMetaDescription(description);
  useMetaKeywords(keywords);
  useCanonicalUrl(url);

  useEffect(() => {
    const setMetaTag = (property, content) => {
      let meta = document.querySelector(`meta[property="${property}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Get base URL without trailing slash
    const baseUrl = url.replace(/\/$/, '');

    // Open Graph tags (for Facebook)
    setMetaTag('og:type', 'website');
    setMetaTag('og:url', url);
    setMetaTag('og:title', title);
    setMetaTag('og:description', description);
    setMetaTag('og:image', `${baseUrl}${image}`);

    // Twitter tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:url', url);
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', `${baseUrl}${image}`);
  }, [title, description, url, image]);

  return null;
};

export default SEO;