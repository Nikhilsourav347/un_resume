import fs from 'node:fs/promises';
const raw=await fs.readFile('test-results/artwork-discovery.txt');
const text=raw.toString(raw[0]===255?'utf16le':'utf8').replace(/^\uFEFF/,'');
const rows=[];let page;
const slugs={'Fight Club':'fight-club','Gone Girl (film)':'gone-girl','Baththa':'baththa','Spider-Man: Across the Spider-Verse':'across-the-spider-verse','Super Deluxe (film)':'super-deluxe','Billie Eilish':'billie-eilish','The Weeknd':'the-weeknd','Pradeep Kumar (musician)':'pradeep-kumar'};
const plain=s=>(s||'').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').trim();
for(const line of text.split(/\r?\n/)){
 if(line.startsWith('{')){try{page=JSON.parse(line)}catch{}}
 if(!line.startsWith('RIGHTS '))continue;
 const p=Object.values(JSON.parse(line.slice(7)))[0];const info=p.imageinfo?.[0];if(!info||!slugs[page.title])continue;
 const m=info.extmetadata||{};const url=new URL(info.url);url.search='';
 const license=plain(m.LicenseShortName?.value);
 rows.push({subject:page.title,kind:page.title in {'Billie Eilish':1,'The Weeknd':1,'Pradeep Kumar (musician)':1}?'artist':'movie',file:`artwork/${slugs[page.title]}${url.pathname.toLowerCase().endsWith('.png')?'.png':'.jpg'}`,originalUrl:url.href,source:info.descriptionurl,credit:plain(m.Artist?.value)||'Respective film poster copyright holder',license,licenseUrl:m.LicenseUrl?.value||null,publicReuseVerified:license.startsWith('CC '),changes:'Original downloaded file unchanged; displayed in a fitted frame.'});
}
rows.push({subject:'Sai Abhyankkar',kind:'artist',file:'artwork/sai-abhyankkar.jpg',originalUrl:'https://www.allaboutmusic.in/wp-content/uploads/2025/02/Sai-Abhyankkar.jpg',source:'https://www.allaboutmusic.in/aayushman-sinha/',credit:'All About Music / artist speaker portrait; photographer not identified',license:'No public reuse license verified',licenseUrl:null,publicReuseVerified:false,changes:'Original downloaded file unchanged; displayed in a fitted frame.'});
await fs.mkdir('public/artwork',{recursive:true});
await fs.writeFile('src/artwork-manifest.json',JSON.stringify(rows,null,2)+'\n');
for(const row of rows){
 try{const existing=await fs.stat('public/'+row.file);if(existing.size>1000){console.log(`${row.subject}: using downloaded file`);continue}}catch{}
 await new Promise(resolve=>setTimeout(resolve,1500));
 const response=await fetch(row.originalUrl,{headers:{'User-Agent':'BeyondTheResume/1.0 (personal portfolio artwork verification)'},signal:AbortSignal.timeout(30000)});
 if(!response.ok||!response.headers.get('content-type')?.startsWith('image/'))throw new Error(`${row.subject}: ${response.status} ${response.headers.get('content-type')}`);
 const bytes=Buffer.from(await response.arrayBuffer());await fs.writeFile('public/'+row.file,bytes);console.log(`${row.subject}: ${bytes.length} bytes, ${row.license}`);
}
await fs.writeFile('src/artwork-manifest.json',JSON.stringify(rows,null,2)+'\n');
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const list=rows.map(r=>`<article><h2>${escape(r.subject)}</h2><p>${escape(r.credit)} · ${escape(r.license)}</p><p><a href="${escape(r.source)}">Original source and rights information</a>${r.licenseUrl?` · <a href="${escape(r.licenseUrl)}">License terms</a>`:''}</p><p>${escape(r.changes)}</p></article>`).join('\n');
await fs.writeFile('public/artwork-credits.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Artwork credits — Beyond the Resume</title><style>body{font:16px/1.6 system-ui;background:#f5f0e6;color:#161616;max-width:850px;margin:auto;padding:40px 24px}h1{font-size:44px;line-height:1.1}article{border-top:1px solid #aaa;padding:20px 0}h2{font-size:24px}a{color:#2541e8}small{font-size:14px}</style><a href="./">← Beyond the Resume</a><h1>The images behind the story.</h1><p>Source and license credits for the movie posters and artist photographs.</p><p>Artist photographs marked Creative Commons are supplied under their linked licenses. Film posters are copyrighted editorial references, not openly licensed assets. Their Wikipedia non-free rationales do not grant this portfolio a public-reuse license. The Sai Abhyankkar portrait also needs permission for public reuse. These assets are included in this local review edition; obtain permission or replace them with licensed images before public publication.</p>${list}</html>`);
