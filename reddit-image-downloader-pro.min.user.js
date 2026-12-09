// ==UserScript==
// @name         Reddit Gallery Downloader PRO min
// @namespace    reddit.tools.pro
// @version      2.3.0
// @description  Press Ctrl+Q to Download Reddit images, galleries, and GIFs with exact filenames
// @homepageURL  https://github.com/MalwareCreater/Reddit-Image-Downloader-PRO
// @source       https://github.com/MalwareCreater/Reddit-Image-Downloader-PRO/
// @updateURL    https://raw.githubusercontent.com/MalwareCreater/Reddit-Image-Downloader-PRO/main/reddit-image-downloader-pro.min.user.js
// @downloadURL  https://raw.githubusercontent.com/MalwareCreater/Reddit-Image-Downloader-PRO/main/reddit-image-downloader-pro.min.user.js
// @supportURL   https://github.com/MalwareCreater/Reddit-Image-Downloader-PRO/issues
// @license      MIT
// @match        *://*.reddit.com/*
// @grant        GM_download
// @grant        GM_xmlhttpRequest
// @connect      reddit.com
// @connect      https://reddit.com
// @connect      https://reddit.com
// @connect      redd.it
// @connect      i.redd.it
// @connect      preview.redd.it
// @connect      *
// @run-at       document-idle
// ==/UserScript==

!function(){"use strict";function e(e,t){return new Promise(((o,n)=>{GM_xmlhttpRequest({method:"GET",url:e,responseType:"blob",onload:function(e){if(e.status>=200&&e.status<300){const n=URL.createObjectURL(e.response),r=document.createElement("a");r.href=n,r.download=t,document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout((()=>URL.revokeObjectURL(n)),5e3),o()}else n(new Error(`Failed to fetch media: ${e.status}`))},onerror:function(e){n(e)}})}))}function t(e){return new Promise((t=>setTimeout(t,e)))}console.log("Reddit Downloader Loaded"),document.addEventListener("keydown",(async function(o){if(!(o.ctrlKey&&"q"===o.key.toLowerCase()))return;const n=document.activeElement;if(n&&("INPUT"===n.tagName||"TEXTAREA"===n.tagName||n.isContentEditable))return;if(o.preventDefault(),!window.location.pathname.includes("/comments/"))return void alert("Please open the specific Reddit post page before pressing Ctrl+Q.");try{const o=window.location.href.split("?")[0].replace(/\/$/,"")+".json",n=await fetch(o);if(!n.ok)throw new Error(`HTTP error! Status: ${n.status}`);const r=(await n.json())[0].data.children[0].data;let i=[],a={},s=!1;if(r.gallery_data&&r.media_metadata)i=r.gallery_data.items,a=r.media_metadata;else{if(!r.url||!/\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(r.url))return void alert("No downloadable Reddit image or gallery found on this post.");s=!0,i=[{media_id:"single"}],a.single={s:{u:r.url}}}const l=r.title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-+|-+$/g,"")||"reddit-post",c=i.length,d=String(c).length,u=e=>String(e).padStart(d,"0");for(let o=0;o<i.length;o++){const n=i[o].media_id,d=a[n];if(!d||!d.s||!d.s.u&&!d.s.gif&&!d.s.mp4){console.log("Skipping invalid media:",n);continue}let p,m;if("AnimatedImage"===d.e&&d.s.mp4)p=d.s.mp4.replace(/&amp;/g,"&"),m="mp4";else if(r.preview?.images?.[0]?.variants?.mp4)p=r.preview.images[0].variants.mp4.source.url.replace(/&amp;/g,"&"),m="mp4";else{p=d.s.u.replace(/&amp;/g,"&");const e=p.split("?")[0].match(/\.(jpg|jpeg|png|webp|gif)$/i);m=e?e[1].toLowerCase():"jpg","jpeg"===m&&(m="jpg")}const g=s?`${l}-v0-${r.id||"single"}.${m}`:`${l}-v0-${u(o+1)}-${n}.${m}`;console.log(`Downloading ${o+1}/${c}:`,g),await e(p,g),o<i.length-1&&await t(Math.floor(1200*Math.random())+800)}alert(`Downloaded ${c} file(s)!`)}catch(e){console.error("Downloader Error:",e),alert("Downloader failed. Check the browser console (F12) for details.")}}))}();
