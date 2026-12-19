const titles=['Fight Club','Gone Girl (film)','Baththa','Spider-Man: Across the Spider-Verse','Super Deluxe (film)','Billie Eilish','The Weeknd','Sai Abhyankkar','Pradeep Kumar (musician)'];
const api='https://en.wikipedia.org/w/api.php?';
const headers={'User-Agent':'BeyondTheResume/1.0 (personal portfolio artwork verification)'};
const params=new URLSearchParams({action:'query',format:'json',titles:titles.join('|'),prop:'pageimages',piprop:'name|original|thumbnail',pilicense:'any',pithumbsize:'900'});
const response=await fetch(api+params,{headers,signal:AbortSignal.timeout(25000)});
if(!response.ok)throw new Error(`${response.status} ${await response.text()}`);
const data=await response.json();
for(const page of Object.values(data.query.pages)){
 console.log(JSON.stringify(page));
 if(!page.pageimage)continue;
 const p=new URLSearchParams({action:'query',format:'json',titles:'File:'+page.pageimage,prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'900'});
 const r=await fetch(api+p,{headers});const j=await r.json();console.log('RIGHTS',JSON.stringify(j.query.pages));
}
const commonsParams=new URLSearchParams({action:'query',format:'json',generator:'search',gsrnamespace:'6',gsrsearch:'"Sai Abhyankkar"',gsrlimit:'5',prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'800'});
console.log('SAI SEARCH',await (await fetch('https://commons.wikimedia.org/w/api.php?'+commonsParams,{headers})).text());
