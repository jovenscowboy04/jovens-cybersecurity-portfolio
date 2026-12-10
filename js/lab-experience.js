/* Scoped enhancement for Lab 1 and Lab 2 portfolio pages. No external dependencies. */
(()=>{
 const root=document.querySelector('.lab1-shell');if(!root)return;
 const links=[...document.querySelectorAll('[data-labx-nav]')];
 const update=()=>{const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);const pct=Math.round(scrollY/max*100);const meter=document.querySelector('.labx-nav-progress span');if(meter)meter.style.width=pct+'%';let current=links[0]?.dataset.labxNav;links.forEach(l=>{const s=document.getElementById(l.dataset.labxNav);if(s && s.getBoundingClientRect().top<180)current=l.dataset.labxNav});links.forEach(l=>{l.classList.toggle('labx-current',l.dataset.labxNav===current);if(l.dataset.labxNav===current)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')})};
 window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
 root.addEventListener('click',e=>{
   const c=e.target.closest('.labx-copy');if(c){const v=c.dataset.copy;navigator.clipboard?.writeText(v).then(()=>{c.textContent='Copied';setTimeout(()=>c.textContent='Copy',1100)}).catch(()=>{c.textContent='Select command to copy'});return}
   const r=e.target.closest('[data-labx-route]');if(r){const box=r.closest('.labx-route-explorer');box.querySelectorAll('[data-labx-route]').forEach(b=>b.setAttribute('aria-selected',String(b===r)));box.querySelectorAll('[data-labx-panel]').forEach(p=>p.hidden=p.dataset.labxPanel!==r.dataset.labxRoute);return}
   const node=e.target.closest('[data-node-note]');if(node){const parent=node.closest('.labx-route-panel, .labx-role-diagram');const detail=parent?.querySelector('.labx-node-detail');if(detail)detail.textContent=node.dataset.nodeNote;return}
   const image=e.target.closest('[data-labx-image]');if(image){const dialog=document.querySelector('.labx-lightbox');if(dialog){dialog.querySelector('img').src=image.dataset.labxImage;dialog.querySelector('img').alt=image.dataset.labxCaption;dialog.querySelector('p').textContent=image.dataset.labxCaption;dialog.showModal()}return}
 });
 const dialog=document.querySelector('.labx-lightbox');if(dialog){dialog.querySelector('.labx-lightbox-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})}
})();
