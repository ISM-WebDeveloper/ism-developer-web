'use strict';
const $ = sel => document.querySelector(sel);
const root = $('#contenido');
const draw = () => lucide.createIcons({attrs:{'stroke-width':1.8}});

$('#cabecera').innerHTML=headerView;
$('#pie').innerHTML=footerView;
initNavigation({picture:media,onRepeat:route,onSlide(n){
  const ismView=n?'inicio/'+destacados[n].id:'inicio';
  history.replaceState(null,'','#'+ismView);
  if(window.parent!==window)window.parent.postMessage({ismView},'*');
}});
function route(){

  let [name,id]=location.hash.slice(1).split('/');
  const known=(obj,k)=>Object.hasOwn(obj,k);
  let view,title,current=name,target;
  switch(name){
    case 'soluciones':view=catalog(id);title='Soluciones';break;
    case 'solucion':view=known(soluciones,id)?detail(id):catalog();title=known(soluciones,id)?soluciones[id].nombre:'Soluciones';current='soluciones';break;
    case 'portafolio':view=portfolio(id);title='Portafolio';break;
    case 'caso':view=known(casos,id)?caseDetail(id):portfolio();title=known(casos,id)?casos[id].nombre:'Portafolio';current='portafolio';break;
    case 'portal':view=portal();title='Portal';break;
    case 'mapa':view=mapPage();title='Mapa del sitio';break;
    case 'cotizar':view=quote();title='Cotizar en UF';break;
    case 'evaluar':view=guide();title='Orientación';break;
    case 'contacto':
      if(known(soluciones,id)){view=crumbs('Contacto','#solucion/'+id,soluciones[id].nombre)+contactBlock(id,true);title='Evaluar '+soluciones[id].nombre;break}
      view=home();title='Contacto';target=name;break;
    case 'servicios':case 'proceso':view=home();title=name==='servicios'?'Servicios':'Proceso';target=name;break;
    default:view=home(name==='inicio'?id:'');title='Software de gestión';current='inicio';
  }
  root.innerHTML=view;
  document.title=title+' · ISM Developer Studio';
  if(window.parent!==window)window.parent.postMessage({ismView:location.hash.slice(1)||'inicio',title},'*');
  document.querySelectorAll('[data-nav]').forEach(a=>a.dataset.nav===current?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  draw();
  $('.meter')?.setAttribute('aria-orientation',innerWidth<=760?'horizontal':'vertical');
  const focus=target?document.getElementById(target):root;
  focus.tabIndex=-1;
  focus.focus({preventScroll:true});
  if(target)focus.scrollIntoView({block:'start'});else window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
history.scrollRestoration='manual';
route();
