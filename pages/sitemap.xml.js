import fs from 'fs';
import path from 'path';

const EXTERNAL_DATA_URL = 'https://wilsonquispe.vercel.app';

function generateSiteMap(slugs) {
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://sitemaps.org">
     <!-- Páginas estáticas -->
     <url>
       <loc>${EXTERNAL_DATA_URL}</loc>
     </url>
     <url>
       <loc>${EXTERNAL_DATA_URL}/blog</loc>
     </url>
     <url>
       <loc>${EXTERNAL_DATA_URL}/historias</loc>
     </url>
     <url>
       <loc>${EXTERNAL_DATA_URL}/notas</loc>
     </url>

     <!-- Artículos de _posts/ -->
     ${slugs
       .map((slug) => {
         return `
       <url>
           <loc>${`${EXTERNAL_DATA_URL}/posts/${slug}`}</loc>
       </url>
     `;
       })
       .join('')}
   </urlset>
 `;
}

export async function getServerSideProps({ res }) {
  const postsDirectory = path.join(process.cwd(), '_posts');
  const filenames = fs.readdirSync(postsDirectory);

  const slugs = filenames
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''));

  const sitemap = generateSiteMap(slugs);

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}

export default function SiteMap() {}
