import {useEffect} from 'react';
import {siteConfig} from '../config.js';

interface PageMetaProps {
  title: string;
  description: string;
}

export function PageMeta({title, description}: PageMetaProps) {
  useEffect(() => {
    document.title = title.includes(siteConfig.brandName)
      ? title
      : `${title} | ${siteConfig.brandName}`;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', document.title);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
