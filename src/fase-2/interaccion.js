'use strict';
function initNavigation({picture,onSlide,onRepeat}){
  const $ = sel => document.querySelector(sel);
  const root = $('#contenido');
  window.addEventListener('pageshow',()=>closeMenu());
  const tabs=window.matchMedia('(max-width: 760px)');
  const orientTabs=()=>$('.meter')?.setAttribute('aria-orientation',tabs.matches?'horizontal':'vertical');
  orientTabs();
  tabs.addEventListener('change',orientTabs);
  function seleccionarPortada(indice,focus=false){
    const botones=document.querySelectorAll('.meter button');
    const n=(indice+botones.length)%botones.length;
    document.querySelectorAll('.portada').forEach((slide,i)=>{
      slide.inert=i!==n;
      botones[i].tabIndex=i===n?0:-1;
      const img=slide.querySelector('[data-hero-image]');
      if(i===n&&img&&!img.hasAttribute('src'))img.src=img.dataset.heroImage;
      botones[i].setAttribute('aria-selected',String(i===n));
    });
    if(focus)botones[n].focus({preventScroll:true});
    onSlide?.(n);
  }
  let inicioGesto;
  root.addEventListener('touchstart',e=>{
    inicioGesto=e.touches.length===1&&e.target.closest('.hero')?e.touches[0]:null;
  },{passive:true});
  root.addEventListener('touchend',e=>{
    if(!inicioGesto)return;
    const dx=e.changedTouches[0].clientX-inicioGesto.clientX;
    const dy=e.changedTouches[0].clientY-inicioGesto.clientY;
    inicioGesto=null;
    if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6){
      seleccionarPortada(Number($('.meter [aria-selected=true]').dataset.slide)-Math.sign(dx));
    }
  },{passive:true});
  root.addEventListener('keydown',e=>{
    const button=e.target.closest('[data-slide]');
    if(!button)return;
    const n=Number(button.dataset.slide);
    const indices={ArrowRight:n+1,ArrowDown:n+1,ArrowLeft:n-1,ArrowUp:n-1,Home:0,End:destacados.length-1};
    if(Object.hasOwn(indices,e.key)){
      e.preventDefault();
      seleccionarPortada(indices[e.key],true);
    }
  });
  let opened=null;
  function closeMenu(returnFocus=false){
    if(!opened)return;
    const el=opened;
    document.getElementById(el.getAttribute('aria-controls')).hidden=true;
    el.setAttribute('aria-expanded','false');
    opened=null;
    document.body.classList.remove('lock');
    if(returnFocus)el.focus();
  }
  window.addEventListener("hashchange",()=>closeMenu());
  function toggleMenu(el){
    if(el===opened){closeMenu(true);return}
    closeMenu();opened=el;
    const panel=document.getElementById(el.getAttribute('aria-controls'));
    el.setAttribute('aria-expanded','true');
    panel.hidden=false;
    if(panel.id==='movil')document.body.classList.add('lock');
    panel.querySelector('a')?.focus({preventScroll:true});
  }
  document.addEventListener('click', e=>{
    const trigger=e.target.closest('#cabecera [aria-controls]');
    if(trigger){toggleMenu(trigger);return}
    const a=e.target.closest('a');
    if(!e.target.closest('.fly')||a)closeMenu();
    if(a&&a.getAttribute('href')==='#contenido'){e.preventDefault();root.focus();return}
    if(onRepeat&&a&&a.getAttribute('href')===location.hash){e.preventDefault();onRepeat();return}
    const button=e.target.closest('[data-slide]');
    if(button)seleccionarPortada(Number(button.dataset.slide));
  });
  document.addEventListener('toggle',e=>{
    if(e.target.matches('details[data-pic][open]')){
      const img=$('.svcIntro img');
      img.src=picture('perf/servicio-'+e.target.dataset.pic+'-640');
      img.alt=e.target.querySelector('summary').textContent;
    }
  },true);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')closeMenu(true);
    if(!opened||e.key!=='Tab')return;
    const links=document.getElementById(opened.getAttribute('aria-controls')).querySelectorAll('a');
    if((e.shiftKey&&document.activeElement===links[0])||(!e.shiftKey&&document.activeElement===links[links.length-1])){
      e.preventDefault();closeMenu(true);
    }
  });
  window.matchMedia('(max-width: 1040px)').addEventListener('change',()=>closeMenu());
}
