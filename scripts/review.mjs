import {build} from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
const outDir='review/XIXI Review';
await build({configFile:false,base:'./',logLevel:'warn',plugins:[{name:'review',enforce:'pre',transform(code,id){
if(id.endsWith('/App.tsx'))return code.replaceAll('BrowserRouter','HashRouter').replace(' basename={import.meta.env.BASE_URL}','')
if(id.endsWith('/Capabilities.tsx'))return code.replace('href="#contact" onClick={()=>setInquiryPreselectedService(item.title)}',`href="#/#contact" onClick={e=>{e.preventDefault();setInquiryPreselectedService(item.title);document.getElementById('contact')?.scrollIntoView()}}`)
}},react()],build:{outDir,modulePreload:false,rollupOptions:{output:{format:'iife',inlineDynamicImports:true}}}})
const file=outDir+'/index.html'
fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace('type="module" crossorigin','defer').replaceAll(' crossorigin',''))
for(const f of ['404.html','_redirects','sitemap.xml','robots.txt'])fs.rmSync(outDir+'/'+f,{force:true})
fs.writeFileSync(outDir+'/README.txt','XIXI Studio — Portfolio review\n\nExtract the entire ZIP and open index.html in a browser. Keep the assets and media folders beside it. The portfolio works offline. The Google Drive links require internet access.\n')
