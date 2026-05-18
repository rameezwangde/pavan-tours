const fs = require('fs');

const components = [
  'Hero', 'PopularCategories', 'FeaturedDestinations', 
  'WhyChooseUs', 'ProcessTimeline', 'Testimonials', 
  'FAQPreview', 'FinalCTA'
];

fs.mkdirSync('src/components/home', { recursive: true });

components.forEach(comp => {
  fs.writeFileSync(`src/components/home/${comp}.jsx`, `import React from 'react';\n\nconst ${comp} = () => {\n  return (\n    <section className="py-20">\n      <div className="container mx-auto px-4">\n        <h2 className="text-3xl font-heading font-bold mb-8">${comp}</h2>\n        <p>Content coming soon...</p>\n      </div>\n    </section>\n  );\n};\n\nexport default ${comp};`);
});

console.log('Home components created!');
