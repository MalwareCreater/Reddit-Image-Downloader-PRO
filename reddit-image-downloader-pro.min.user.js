// ==UserScript==
// @name         Reddit Gallery Downloader PRO min
// @namespace    https://github.com/MalwareCreater
// @version      2.5.0
// @description  Press Ctrl+Q to Download Reddit images, galleries, and GIFs with sequential filenames
// @homepageURL  https://github.com/MalwareCreater/Reddit-Image-Downloader-PRO
// @source       https://github.com/MalwareCreater/Reddit-Image-Downloader-PRO/
// @updateURL    https://raw.githubusercontent.com/MalwareCreater/Reddit-Image-Downloader-PRO/main/reddit-image-downloader-pro.min.user.js
// @downloadURL  https://raw.githubusercontent.com/MalwareCreater/Reddit-Image-Downloader-PRO/main/reddit-image-downloader-pro.min.user.js
// @supportURL   https://github.com/MalwareCreater/Reddit-Image-Downloader-PRO/issues
// @license      MIT
// @match        *://*.reddit.com/*
// @grant        GM_download
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      reddit.com
// @connect      https://reddit.com
// @connect      redd.it
// @connect      i.redd.it
// @connect      preview.redd.it
// @connect      *
// @run-at       document-idle
// ==/UserScript==

// USER SETTING: 1 = Convert PNG/WebP to JPG, 0 = Keep Original Format
const DEFAULT_CONVERT_TO_JPG = 1;

!function(){"use strict";let e=GM_getValue("convertToJpg",DEFAULT_CONVERT_TO_JPG);async function t(e,t){const o=await createImageBitmap(e),n=document.createElement("canvas");n.width=o.width,n.height=o.height;const r=n.getContext("2d",{willReadFrequently:!0});r.drawImage(o,0,0);const a=r.getImageData(0,0,n.width,n.height).data;let i=!1;for(let e=3;e<a.length;e+=4)if(a[e]<255){i=!0;break}if(i&&!confirm(`"${t}" contains a transparent background.\n\n• Click OK to convert it to JPG (white background)\n• Click Cancel to keep the original transparent file`))return{blob:e,ext:null};r.globalCompositeOperation="destination-over",r.fillStyle="#FFFFFF",r.fillRect(0,0,n.width,n.height);return{blob:await new Promise((e=>{n.toBlob((t=>e(t)),"image/jpeg",.95)})),ext:"jpg"}}function o(e){return new Promise(((t,o)=>{GM_xmlhttpRequest({method:"GET",url:e,responseType:"blob",anonymous:!0,headers:{Accept:"image/png,image/jpeg,image/*,*/*;q=0.8"},onload:function(e){e.status>=200&&e.status<300&&e.response&&e.response.size>0?t(e.response):o(new Error(`Failed to fetch media: ${e.status}`))},onerror:function(t){o(new Error(`Network error (${t.status||0}) on ${e}`))}})}))}function n(e,t){const o=URL.createObjectURL(e),n=document.createElement("a");n.href=o,n.download=t,document.body.appendChild(n),n.click(),document.body.removeChild(n),setTimeout((()=>URL.revokeObjectURL(o)),5e3)}function r(e){return new Promise((t=>setTimeout(t,e)))}GM_registerMenuCommand(`Auto-Convert PNG/WebP to JPG: ${e?"ON (1)":"OFF (0)"}`,(()=>{e=e?0:1,GM_setValue("convertToJpg",e),alert(`Auto-Convert to JPG is now ${e?"ENABLED (1)":"DISABLED (0)"}.\nReload the page to update the menu label.`)})),document.addEventListener("keydown",(async function(a){if(!(a.ctrlKey&&"q"===a.key.toLowerCase()))return;const i=document.activeElement;if(i&&("INPUT"===i.tagName||"TEXTAREA"===i.tagName||i.isContentEditable))return;if(a.preventDefault(),!window.location.pathname.includes("/comments/"))return void alert("Please open the specific Reddit post page before pressing Ctrl+Q.");try{const a=window.location.href.split("?")[0].replace(/\/$/,"")+".json",i=await fetch(a);if(!i.ok)throw new Error(`HTTP error! Status: ${i.status}`);const s=(await i.json())[0].data.children[0].data;let l=[],c={},d=!1;if(s.gallery_data&&s.media_metadata)l=s.gallery_data.items,c=s.media_metadata;else{if(!s.url||!/\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(s.url))return void alert("No downloadable Reddit image or gallery found on this post.");d=!0,l=[{media_id:"single"}],c.single={s:{u:s.url}}}const u=s.title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-+|-+$/g,"")||"reddit-post",p=l.length,m=String(p).length,g=e=>String(e).padStart(m,"0");for(let a=0;a<l.length;a++){const i=l[a].media_id,m=c[i];if(!m||!m.s||!m.s.u&&!m.s.gif&&!m.s.mp4)continue;let h,f;if("AnimatedImage"===m.e&&m.s.mp4)h=m.s.mp4.replace(/&amp;/g,"&"),f="mp4";else if(s.preview?.images?.[0]?.variants?.mp4)h=s.preview.images[0].variants.mp4.source.url.replace(/&amp;/g,"&"),f="mp4";else{h=m.s.u.replace(/&amp;/g,"&");const e=h.split("?")[0].match(/\.(jpg|jpeg|png|webp|gif)$/i);f=e?e[1].toLowerCase():"jpg","jpeg"===f&&(f="jpg")}const w=d?`${u}-v0-${s.id||"single"}`:`${u}-v0-${g(a+1)}-${i}`,b=h.includes("preview.redd.it")?h.split("?")[0].replace("preview.redd.it","i.redd.it"):h;let v;try{v=await o(b)}catch(e){v=await o(h)}let y=v,k=f;if(1===e&&("png"===f||"webp"===f)){const e=await t(v,`${w}.${f}`);y=e.blob,k=e.ext||f}n(y,`${w}.${k}`),a<l.length-1&&await r(Math.floor(1200*Math.random())+800)}alert(`Downloaded ${p} file(s)!`)}catch(e){console.error("Downloader Error:",e),alert("Downloader failed. Check the browser console (F12) for details.")}}))}();
