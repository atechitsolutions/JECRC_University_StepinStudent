import {defineConfig,loadEnv} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({mode})=>{
 const env=loadEnv(mode,process.cwd(),'');
 const canonicalUrl=env.VITE_CANONICAL_URL||'https://ashasvitech.com/admission/jecrc_university';
 return {
  base:env.VITE_BASE_PATH||'/admission/jecrc_university/',
  plugins:[
   react(),
   {
    name:'seo-head-config',
    transformIndexHtml(html){
     const verification=env.VITE_GSC_VERIFICATION
      ?`<meta name="google-site-verification" content="${env.VITE_GSC_VERIFICATION}"/>`
      :'';
     return html
      .replace('href="https://ashasvitech.com/admission/jecrc_university"',`href="${canonicalUrl}"`)
      .replace('content="https://ashasvitech.com/admission/jecrc_university"',`content="${canonicalUrl}"`)
      .replace('</head>',`${verification}</head>`);
    }
   }
  ]
 };
});