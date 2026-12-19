import {createCanvas,loadImage} from '@napi-rs/canvas';
import fs from 'node:fs/promises';
const rows=JSON.parse(await fs.readFile('src/artwork-manifest.json','utf8'));
const canvas=createCanvas(1050,1200),ctx=canvas.getContext('2d');ctx.fillStyle='#f5f0e6';ctx.fillRect(0,0,1050,1200);
for(const [i,row] of rows.entries()){
 const img=await loadImage('public/'+row.file);const x=(i%3)*350+15,y=Math.floor(i/3)*400+15;const scale=Math.min(320/img.width,340/img.height);
 ctx.drawImage(img,x+(320-img.width*scale)/2,y,img.width*scale,img.height*scale);ctx.fillStyle='#161616';ctx.font='18px sans-serif';ctx.fillText(row.subject,x,y+365,320);
 console.log(`${row.subject}: ${img.width} × ${img.height}`);
}
await fs.writeFile('test-results/artwork-contactsheet.jpg',canvas.toBuffer('image/jpeg'));
