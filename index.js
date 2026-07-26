import{S as d,a as f,i as n}from"./assets/vendor-BvYRDUo2.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function t(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(e){if(e.ep)return;e.ep=!0;const r=t(e);fetch(e.href,r)}})();const l=document.querySelector(".gallery"),p=new d(".gallery a");function m(s){const o=s.map(t=>`
    <li class="gallery-item">
    <a class="gallery-link" href="${t.largeImageURL}">
    <img class="gallery-image" src="${t.webformatURL}" alt="${t.tags}"/>
    </a>
    <div class="info">
    <div class="info-item">
    <p>Likes</p>
    <p>${t.likes}</p>
    </div>
    <div class="info-item">
    <p>Views</p>
    <p>${t.views}</p>
    </div>
    <div class="info-item">
    <p>Comments</p>
    <p>${t.comments}</p>
    </div>
    <div class="info-item">
    <p>Downloads</p>
    <p>${t.downloads}</p>
    </div>
    </div>
    </li>
    `).join("");l.insertAdjacentHTML("beforeend",o),p.refresh()}function y(){l.innerHTML=""}const u=document.querySelector(".loader");function h(){u.classList.add("active")}function g(){u.classList.remove("active")}function v(s){return f.get("https://pixabay.com/api/",{params:{key:"56863893-0f7e5075e12c7f74733cd9887",q:s,image_type:"photo",orientation:"horizontal",safesearch:!0}}).then(o=>o.data)}const c=document.querySelector(".form"),L=document.querySelector("input");c.addEventListener("submit",s=>{s.preventDefault();const o=L.value.trim();if(o===""){n.show({message:"Please enter a search query."});return}y(),h(),v(o).then(t=>{if(t.hits.length===0){n.show({message:"Sorry, there are no images matching your search query. Please try again!"});return}m(t.hits),c.reset()}).catch(()=>{n.show({message:"Something went wrong. Please try again later."})}).finally(()=>{g()})});
//# sourceMappingURL=index.js.map
