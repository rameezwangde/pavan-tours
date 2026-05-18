const fs = require('fs');
const path = require('path');

const pages = [
  'Home', 'About', 'TourPackages', 'DiscoverMaharashtra',
  'IncredibleIndia', 'GlobalGateways', 'CustomizedTours',
  'CorporateTravel', 'Gallery', 'FAQ', 'Contact'
];

fs.mkdirSync('src/pages', { recursive: true });
fs.mkdirSync('src/components/shared', { recursive: true });

pages.forEach(page => {
  fs.writeFileSync(`src/pages/${page}.jsx`, `import React from 'react';\nimport SEOHead from '../components/shared/SEOHead';\n\nconst ${page} = () => {\n  return (\n    <div className="pt-24 min-h-screen">\n      <SEOHead title="${page.replace(/([A-Z])/g, ' $1').trim()} | Pavan Tours" description="Explore ${page.replace(/([A-Z])/g, ' $1').trim()} with Pavan Tours. Best tour packages from Pune." />\n      <div className="container mx-auto px-4">\n        <h1 className="text-4xl font-heading font-bold text-primary mb-6">${page.replace(/([A-Z])/g, ' $1').trim()}</h1>\n        <p>This is the ${page.replace(/([A-Z])/g, ' $1').trim()} page. Content coming soon.</p>\n      </div>\n    </div>\n  );\n};\n\nexport default ${page};`);
});

fs.writeFileSync(`src/components/shared/ScrollToTop.jsx`, `import { useEffect } from 'react';\nimport { useLocation } from 'react-router-dom';\n\nexport default function ScrollToTop() {\n  const { pathname } = useLocation();\n\n  useEffect(() => {\n    window.scrollTo(0, 0);\n  }, [pathname]);\n\n  return null;\n}`);

fs.writeFileSync(`src/components/shared/SEOHead.jsx`, `import React from 'react';\nimport { Helmet } from 'react-helmet-async';\n\nconst SEOHead = ({ title, description, schema }) => {\n  return (\n    <Helmet>\n      <title>{title}</title>\n      <meta name="description" content={description} />\n      <meta property="og:title" content={title} />\n      <meta property="og:description" content={description} />\n      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}\n    </Helmet>\n  );\n};\n\nexport default SEOHead;`);

console.log('Stubs created!');
