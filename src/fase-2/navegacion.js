'use strict';
const $ = sel => document.querySelector(sel);
const root = $('#contenido');
const recurso = path => window.archivosISM?.[path] ?? path;
const media = name => recurso('../../assets/img/'+name+'.webp');
const config = 'https://ismdeveloper.cl/configurador/';
const entries = Object.entries;
const icon = (name, size=19) => `<i data-lucide="${name}" width="${size}" height="${size}" aria-hidden="true"></i>`;
const draw = () => lucide.createIcons({attrs:{'stroke-width':1.8}});
const img = (file,alt='',cls='') => `<img class="${cls}" loading="lazy" src="${media('portfolio/'+file)}" alt="${alt}">`;
const label = text => `<div class="eyebrow">${text}</div>`;
const arrow = (to,txt,cls='link',ico='') => {
  const ext=to.startsWith('https:');
  return `<a class="${cls}" href="${to}" ${ext?'target="_blank" rel="noopener noreferrer"':''}>${txt}${icon(ico || (ext?'arrow-up-right':'arrow-right'))}</a>`;
};
const primary = (to,txt)=>arrow(to,txt,'btn primary');
const ghost = (to,txt)=>arrow(to,txt,'btn ghost');
const logo = `<a href="#inicio" class="brand" aria-label="ISM Developer, inicio"><img src="${media('ismlogo2.0-horizontal-640-opt')}" alt="ISM Developer" width="560" height="223"></a>`;
const portalOptions = () => [
  ['prospect','Revisar propuesta','Consulta los documentos y la propuesta que recibiste.','file-text'],
  ['portal','Entrar a mi proyecto','Sigue los avances, entregables y solicitudes.','folder-open']
].map(([route,title,desc,i])=>arrow('https://control.ismdeveloper.cl/'+route,icon(i,25)+'<span><b>'+title+'</b><small>'+desc+'</small></span>','row')).join('');
const family = id => familias.find(f=>f[0]===id)?.[1];
const solutionLink = id => arrow('#solucion/'+id,icon(soluciones[id].icono,20)+'<span>'+soluciones[id].nombre+'</span>','subLink');
const caseList = id => entries(casos).filter(([,c])=>!id||c.sol.includes(id));
const solutionGroups = () => familias.map(([id,title])=>`<div><h3>${title}</h3>${entries(soluciones).filter(([,s])=>s.familia===id).map(([k])=>solutionLink(k)).join('')}</div>`).join('');
const navLinks = [['inicio','Inicio'],['soluciones','Soluciones'],['servicios','Servicios'],['portafolio','Portafolio'],['proceso','Proceso'],['contacto','Contacto']];
const renderLink=([to,t])=>`<a href="#${to}" data-nav="${to}">${t}</a>`;
const dropdown = (id,txt) => `<button class="trigger" data-nav="${id}" aria-expanded="false" aria-controls="pop-${id}">${id==='portal'?icon('user-round',17):''}${txt}${icon('chevron-down',15)}</button>`;

$('#cabecera').innerHTML=`<div class="wrap bar">${logo}
  <nav id="principal" aria-label="Principal">${navLinks.map(([id,name])=>id==='soluciones'?dropdown(id,name):renderLink([id,name])).join('')}</nav>
  <div class="tools">${dropdown('portal','Portal')}${primary('#cotizar','Cotizar en UF')}
  <button id="burger" class="square" aria-controls="movil" aria-label="Menú" aria-expanded="false">${icon('menu',26)}</button></div>
</div>
<div id="pop-soluciones" class="fly" hidden><div class="wrap">
  <div class="flytitle"><strong>Soluciones por necesidad</strong>${arrow('#soluciones','Ver las 10 soluciones')}</div>
  <div class="families">${solutionGroups()}</div>
  <div class="flyfoot">${icon('compass')} ¿Por dónde empezar? ${arrow('#evaluar','Encontrar mi solución')}</div>
</div></div>
<div id="pop-portal" class="fly" hidden>${portalOptions()}</div>
<nav id="movil" aria-label="Menú móvil" hidden>${navLinks.map(renderLink).join('')}${renderLink(['portal','Portal'])}${arrow('#evaluar','Encontrar mi solución')}${arrow('#mapa','Mapa del sitio')}</nav>`;

$('#pie').innerHTML=`<div class="wrap"><div class="footgrid">
  <div>${logo}<p>ISM Developer Studio SpA<br>Desarrollo de software en Chile.</p></div>
  <div><b>Explorar</b>${navLinks.slice(1,5).map(renderLink).join('')}</div>
  <div><b>Accesos</b>${arrow('#portal','Portal de clientes','')}${arrow('#evaluar','Encontrar mi solución','')}${arrow('#cotizar','Cotizar en UF','')}${arrow('#mapa','Mapa del sitio','')}</div>
  <div><b>Contacto</b><a href="mailto:contacto@ismdeveloper.cl">contacto@ismdeveloper.cl</a>${arrow('https://wa.me/56968374821','WhatsApp','link')}${arrow('#contacto','Evaluar un proyecto','link')}</div>
</div><div class="legal"><span>© ISM Developer Studio SpA</span><a href="https://ismdeveloper.cl/privacidad.html" target="_blank" rel="noopener">Privacidad</a></div></div>`;

function heroSlide(item,active){
  const beneficios=panel=>`<ul class="beneficios">${panel.beneficios.map(([i,t])=>`<li>${icon(i)}${t}</li>`).join('')}</ul>`;
  const copy=(panel,tag)=>`<${tag}>${panel.titulo}<br><em>${panel.acento}</em></${tag}><p>${panel.texto}</p>`;
  const photo=`<img src="${media(item.foto)}" alt="" fetchpriority="${active?'high':'low'}">`;
  const first=item.id==='gestion';
  const content=item.derecha?
    `<div class="panelDatos">${copy(item,'h2')}${beneficios(item)}</div>
     <figure class="pizarra">${photo}<figcaption>Datos ilustrativos</figcaption></figure>
     <div class="panelDatos">${copy(item.derecha,'h3')}${beneficios(item.derecha)}</div>`:
    `<div class="${first?'panorama':'escena'}">${photo}</div>
     <div class="wrap heroInside"><div class="pitch">
       ${first?label('ISM Developer Studio · Chile'):''}
       ${copy(item,first?'h1':'h2')}
       <div class="actions">${item.acciones.map(([url,t],i)=>i?ghost(url,t):primary(url,t)).join('')}</div>
     </div>${beneficios(item)}</div>`;
  return `<div class="portada ${item.id}" role="group" aria-roledescription="diapositiva" aria-label="${item.titulo} ${item.acento}" ${active?'':'inert'}>${content}</div>`;
}
const numero=n=>String(n).padStart(2,'0');
function hero(id){
  const n=Math.max(0,destacados.findIndex(s=>s.id===id));
  return destacados.map((s,i)=>heroSlide(s,i===n)).join('')+
   `<div class="slider" role="group" aria-label="Portadas destacadas">
     <span aria-hidden="true">${numero(n+1)}</span>
     <div class="meter">${destacados.map((s,j)=>`<button data-slide="${j}" aria-label="${j+1} de ${destacados.length}. ${s.titulo} ${s.acento}" aria-pressed="${n===j}"></button>`).join('')}</div>
     <span aria-hidden="true">${numero(destacados.length)}</span>
   </div>`;
}
function seleccionarPortada(indice,focus=false){
  const botones=document.querySelectorAll('.meter button');
  const n=(indice+botones.length)%botones.length;
  document.querySelectorAll('.portada').forEach((slide,i)=>{
    slide.inert=i!==n;
    botones[i].setAttribute('aria-pressed',String(i===n));
  });
  $('.slider span').textContent=numero(n+1);
  if(focus)botones[n].focus({preventScroll:true});
  const ismView=n?'inicio/'+destacados[n].id:'inicio';
  history.replaceState(null,'','#'+ismView);
  if(window.parent!==window)window.parent.postMessage({ismView},'*');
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
    seleccionarPortada(Number($('.meter [aria-pressed=true]').dataset.slide)-Math.sign(dx));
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
const logos = () => `<div class="logos"><div class="wrap">
  ${['badiasalud','proestakis','lecasse','siempre','maige','maciel'].map(k=>`<a href="#caso/${k}" aria-label="Ver proyecto de ${casos[k].nombre}"><img src="${media('brands/'+casos[k].marca)}" alt="${casos[k].nombre}"></a>`).join('')}
</div></div>`;
const heading = (eyebrow,title,to,cta) => `<div class="sectionTitle"><div>${label(eyebrow)}<h2>${title}</h2></div>${to?arrow(to,cta):''}</div>`;
const familyLinks = () => `<div class="familyLinks">${familias.map(([k,name,i])=>`<a href="#soluciones/${k}">${icon(i,29)}<h3>${name}</h3><span>${entries(soluciones).filter(([,s])=>s.familia===k).map(([,s])=>s.nombre.replace('ISM ','')).join(' · ')}</span>${icon('arrow-up-right')}</a>`).join('')}</div>`;
const feature = () => `<section class="space feature"><div class="wrap split">
  <div>${label('Plataforma principal')}<h2>ISM-PROJECT</h2><p class="lead">Del primer contacto al cierre de cada proyecto.</p>
  <p>Reúne clientes, propuestas, tareas, documentos y cobros. Tu equipo puede ver qué está pendiente y el cliente puede seguir los avances desde su portal.</p>
  ${arrow('#solucion/project','Conocer la plataforma','btn darkBtn')}</div>
  ${img(soluciones.project.imagen,'Vista ilustrativa del panel de proyectos de ISM','featureImage')}</div></section>`;
const caseGrid=items=>`<div class="cases">${items.map(([id,c])=>`<a class="caseCard" href="#caso/${id}">
  <div>${img(c.foto)}<span class="floatingArrow">${icon('arrow-up-right')}</span></div>
  <small>${c.rubro}</small><h3>${c.nombre}</h3><p>${c.titulo}</p></a>`).join('')}</div>`;
const orient=()=>`<section class="orient"><div class="wrap"><div>${label('Diagnóstico digital')}<h2>¿Por dónde empezar?</h2><p>Cuéntanos qué quieres resolver y encuentra la solución que mejor se ajusta a tu negocio.</p></div>${primary('#evaluar','Orientar mi proyecto')}</div></section>`;
function home(id){
  return `<section id="destacados" class="hero" aria-label="Presentación" aria-roledescription="carrusel">${hero(id)}</section>
  ${logos()}${feature()}
  <section class="space pale"><div class="wrap">${heading('Soluciones ISM','¿Qué necesitas resolver?','#soluciones','Explorar las 10 soluciones')}${familyLinks()}</div></section>
  <section class="space"><div class="wrap">${heading('Portafolio','Proyectos de nuestros clientes','#portafolio','Ver los 6 proyectos')}${caseGrid(caseList().slice(0,3))}</div></section>
  ${orient()}${servicesSection()}${processSection()}${contactBlock('')}`;
}
function servicesSection(){
  return `<section id="servicios" class="space"><div class="wrap split top"><div class="svcIntro">${label('Servicios tecnológicos')}<h2>Del desarrollo al soporte diario</h2><p>Elige el trabajo que necesitas para tu plataforma actual o para un nuevo proyecto.</p>
   <img loading="lazy" class="featureImage" src="${media('perf/servicio-desarrollo-640')}" alt="Entorno de desarrollo de software"></div>
   <div class="serviceList">${servicios.map(([t,path,ic,copy,key],n)=>`<details name="lineas" ${!n?'open':''} data-pic="${key}"><summary>${icon(ic,22)}${t}${icon('plus',20)}</summary><div><p>${copy}</p>${arrow(config+'?servicio='+path,'Cotizar servicio en UF')}</div></details>`).join('')}</div></div></section>`;
}
function processSection(){
  return `<section class="space pale" id="proceso"><div class="wrap">${heading('Nuestro proceso','Cómo trabajamos contigo','#evaluar','Evaluar mi proyecto')}
    <ol class="steps">${pasos.map(([title,text],i)=>`<li><small>0${i+1}</small><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol>
    <div class="accessLine">${icon('user-round')} ¿Ya tienes una propuesta o un proyecto? ${arrow('#portal','Acceder al portal')}</div></div></section>`;
}
function contactBlock(id,standalone=false){
  const s=soluciones[id];
  const titleTag=standalone?'h1':'h2';
  const msg=encodeURIComponent('Hola, ISM. Me gustaría evaluar '+ (s?s.nombre:'un proyecto') +' para mi empresa.');
  return `<section class="space contact" id="contacto"><div class="wrap split">
    <div>${label('Contacto')}<${titleTag}>${s?'Evaluemos '+s.nombre:'Hablemos de tu proyecto'}</${titleTag}>
    <p>${s?s.titulo+'. ':''}Cuéntanos qué quieres resolver, quién usará la solución y qué herramientas utilizas hoy.</p></div>
    <div>${arrow('https://wa.me/56968374821?text='+msg,icon('message-circle',24)+'<span><b>Conversar por WhatsApp</b><small>+56 9 6837 4821</small></span>','row')}
    ${arrow('mailto:contacto@ismdeveloper.cl?subject='+encodeURIComponent('Evaluación · '+(s?.nombre||'Proyecto'))+'&body='+msg,icon('mail',24)+'<span><b>Escribir por correo</b><small>contacto@ismdeveloper.cl</small></span>','row','arrow-up-right')}</div></div></section>`;
}
const crumbs = (title,link,parent)=>`<div class="crumbs wrap"><a href="#inicio">Inicio</a>${icon('chevron-right',14)}
 ${link?'<a href="'+link+'">'+parent+'</a>'+icon('chevron-right',14):''}<span>${title}</span></div>`;
const intro = (title,text,pre='')=>`<div class="intro wrap">${pre?label(pre):''}<h1>${title}</h1><p>${text}</p></div>`;
const tags = (prefix,all,options,current)=>`<nav class="tags" aria-label="Filtrar ${prefix}">
  ${[['',all],...options].map(([id,name])=>`<a href="#${prefix}${id?'/'+id:''}" ${current===id?'aria-current="true"':''}>${name}</a>`).join('')}</nav>`;
const status = s=>`<small class="state ${s.estado==='Piloto'?'pilot':''}">${s.estado}</small>`;
function cards(list){
  return `<div class="cards">${list.map(([id,s])=>`<a href="#solucion/${id}" class="product">
   <div class="spread"><span class="symbol">${icon(s.icono,25)}</span>${status(s)}</div>
   <h3>${s.nombre}</h3><b>${s.titulo}</b><p>${s.resumen}</p>
   <span class="link">Ver solución ${icon('arrow-right',17)}</span></a>`).join('')}</div>`;
}
function catalog(key){
  const f=family(key)?key:'';
  const list=entries(soluciones).filter(([,s])=>!f||s.familia===f);
  return `${crumbs('Soluciones')}${intro('Soluciones para tu empresa','Elige un área de trabajo o explora toda la oferta. Cada ficha indica qué incluye y qué requiere evaluación.')}
  <div class="wrap bottom">${tags('soluciones','Todas',familias,f)}
  ${!f?`<a class="flagship" href="#solucion/project"><div>${label('Plataforma principal')}<h2>ISM-PROJECT</h2><p>${soluciones.project.resumen}</p><span class="link">Conocer la plataforma ${icon('arrow-right')}</span></div>${img(soluciones.project.imagen)}</a>`:''}
  ${cards(list.filter(([id])=>f||id!=='project'))}</div>${orient()}`;
}
const actions = id => {
  const s=soluciones[id], pilot=s.estado==='Piloto';
  const main=s.preset ? primary(config+'?producto='+s.preset,'Cotizar en UF') : primary('#contacto/'+id,pilot?'Evaluar piloto':'Evaluar '+s.nombre);
  const extra = s.herramienta?ghost(s.herramienta[1],s.herramienta[0]):(caseList(id).length?ghost('#portafolio/'+id,'Ver '+(caseList(id).length===1?'proyecto':'proyectos')):'');
  return '<div class="actions">'+main+extra+'</div>';
};
function detail(id){
  const s=soluciones[id],pilot=s.estado==='Piloto',links=caseList(id);
  return `<section class="detailHero">${crumbs(s.nombre,'#soluciones','Soluciones')}
  <div class="wrap split"><div><div class="badgeline">${label(s.tipo||'Solución modular')}${status(s)}</div>
  <h1>${s.nombre}</h1><h2>${s.titulo}</h2><p>${s.resumen}</p>${actions(id)}</div>
  <figure class="figure-${id}">${s.vista?'<img src="'+recurso(s.vista)+'" alt="'+s.descripcion+'">':img(s.imagen,'Referencia visual de '+s.nombre)}<figcaption>${s.descripcion || (pilot?'Imagen ilustrativa del piloto':'Referencia visual del proyecto')}</figcaption></figure></div></section>
  <section class="space"><div class="wrap split top"><div>${label('Aplicación')}<h2>¿Para quién es?</h2><p>${s.para}</p><div class="classify">${icon('tag',18)}<span>${s.clase}</span></div></div>
    <div><h3>${pilot?'Alcance del piloto':'Alcance inicial'}</h3><ul class="checks">${s.base.map(v=>'<li>'+icon('check',19)+v+'</li>').join('')}</ul></div></div>
    <div class="wrap scope">${icon('info')}<div><b>${pilot?'Qué falta validar':'Antes de implementar'}</b><p>${s.limite}${s.preset?' El configurador abre una estimación referencial en UF, sujeta a revisión técnica.':''}</p></div></div></section>
  ${links.length?`<section class="space pale"><div class="wrap">${heading('Portafolio','Proyectos relacionados',links.length>3?'#portafolio/'+id:'', 'Ver todos ('+links.length+')')}${caseGrid(links.slice(0,3))}</div></section>`:''}
  <section class="space"><div class="wrap">${heading('Ecosistema ISM',id==='project'?'Sistemas y módulos':'También puedes explorar','#soluciones','Volver al catálogo')}
  ${id==='project'?familyLinks():cards(s.relacionados.map(k=>[k,soluciones[k]]))}</div></section>${contactBlock(id)}`;
}
function portfolio(id){
  const filters=[['site','Páginas web'],['care','Salud'],['booking','Reservas'],['commerce','Comercio']];
  const key=filters.some(([k])=>k===id)?id:'';
  return `${crumbs('Portafolio')}${intro('Proyectos de nuestros clientes','Conoce el problema que quería resolver cada cliente y el recorrido que construimos para sus usuarios.')}
  <div class="wrap bottom">${tags('portafolio','Todos',filters,key)}${caseGrid(caseList(key))}</div>${orient()}`;
}
function caseDetail(id){
  const c=casos[id],key=c.sol[0],s=soluciones[key];
  return `${crumbs(c.nombre,'#portafolio','Portafolio')}<div class="wrap caseIntro">${label(c.rubro)}<h1>${c.nombre}</h1><p>${c.titulo}</p></div>
  <div class="wrap split caseBody">${img(c.foto,'Sitio de '+c.nombre,'featureImage')}
  <div><h3>La necesidad</h3><p>${c.texto}</p><h3>Cómo se resolvió</h3><p>${c.resultado}</p>
  <div class="actions">${s.preset?primary(config+'?producto='+s.preset,'Cotizar en UF'):primary('#contacto/'+key,'Evaluar '+s.nombre)}${c.url?arrow(c.url,'Visitar sitio'):''}</div></div></div>
  <div class="space pale"><div class="wrap split"><div>${label('Alcance del proyecto')}<h2>${s.nombre}</h2><p>${s.titulo}. El alcance compartido se incluye una sola vez en la propuesta.</p>
  ${arrow('#solucion/'+key,'Ver solución principal')}${c.sol.length>1?`<div class="related"><b>Soluciones relacionadas</b>${c.sol.slice(1).map(solutionLink).join('')}</div>`:''}</div>
  ${img(c.otra,'Detalle del proyecto de '+c.nombre,'featureImage')}</div></div>${orient()}`;
}
const row = (link,i,name,sub)=>arrow(link,icon(i,23)+'<span><b>'+name+'</b><small>'+sub+'</small></span>','row');
function quote(){
  return `${crumbs('Cotizar en UF')}${intro('¿Qué necesitas cotizar?','Elige una configuración inicial y ajusta el alcance en el cotizador. Los importes son referenciales y están sujetos a revisión técnica.')}
  <section class="wrap split top bottom"><div><h3>Soluciones con precio referencial</h3>
  ${['site','booking','commerce'].map(k=>{const s=soluciones[k];return row(config+'?producto='+s.preset,s.icono,s.nombre,s.titulo)}).join('')}
  ${row(config,'sliders-horizontal','Otros servicios','Configurar servicios tecnológicos en UF')}</div>
  <aside>${label('Evaluación personalizada')}<h2>¿Buscas un sistema o un piloto?</h2><p>Revisemos el alcance, los usuarios y las integraciones antes de estimar el precio.</p>${primary('#evaluar','Encontrar mi solución')}</aside></section>`;
}
function guide(){
  return `${crumbs('Orientación')}${intro('¿Qué quieres resolver primero?','Elige la necesidad más cercana. Podrás revisar la propuesta antes de cotizar o hablar con el equipo.')}
  <section class="wrap bottom choices">${[
    ['project','Organizar clientes, proyectos y cobros'],['stock','Controlar inventario y bodegas'],['site','Crear o renovar una página web'],
    ['care','Gestionar prestaciones de salud'],['booking','Reservar horas para un servicio'],['commerce','Mostrar y vender productos'],
    ['quote','Calcular precios para mis clientes'],['guide','Orientar a quien visita mi web'],['doc','Controlar documentos y versiones'],['meet','Dar seguimiento a las reuniones']
  ].map(([k,title])=>row('#solucion/'+k,soluciones[k].icono,title,soluciones[k].nombre)).join('')}</section>
  <section class="orient"><div class="wrap"><div><h2>¿Tu proyecto combina varias necesidades?</h2><p>Haz el diagnóstico guiado de ISM o <a class="under" href="#contacto">conversa con el equipo</a>.</p></div>${primary('https://ismdeveloper.cl/guia-web/','Abrir diagnóstico')}</div></section>`;
}
const portal = ()=>`${crumbs('Portal')}${intro('Portal de clientes','Accede a ISM-PROJECT con el perfil que corresponde a tu etapa.')}<div class="wrap split bottom"><div>${portalOptions()}</div>${img('ism-project-login-demo','Acceso al portal ISM','featureImage')}</div>`;
function mapPage(){
  return `${crumbs('Mapa del sitio')}${intro('Mapa del sitio','Explora la navegación completa desde un solo lugar.')}
  <section class="wrap bottom siteMap">
  ${arrow('#inicio','Inicio','mapHead')}
  ${arrow('#soluciones','Soluciones','mapHead')}<div class="families">${solutionGroups()}</div>
  ${arrow('#servicios','Servicios','mapHead')}<div class="mapLinks">${servicios.map(([t,s])=>arrow(config+'?servicio='+s,t)).join('')}</div>
  ${arrow('#portafolio','Portafolio','mapHead')}<div class="mapLinks">${entries(casos).map(([k,c])=>arrow('#caso/'+k,c.nombre)).join('')}</div>
  <div class="mapLinks">${[['proceso','Proceso'],['portal','Portal'],['contacto','Contacto'],['evaluar','Orientación'],['cotizar','Cotizar en UF']].map(([k,n])=>arrow('#'+k,n,'mapHead')).join('')}</div>
  </section>`;
}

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
function toggleMenu(el){
  if(el===opened){closeMenu(true);return}
  closeMenu();opened=el;
  const panel=document.getElementById(el.getAttribute('aria-controls'));
  el.setAttribute('aria-expanded','true');
  panel.hidden=false;
  if(panel.id==='movil')document.body.classList.add('lock');
  panel.querySelector('a')?.focus({preventScroll:true});
}
function route(){
  closeMenu();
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
  const focus=target?document.getElementById(target):root;
  focus.tabIndex=-1;
  focus.focus({preventScroll:true});
  if(target)focus.scrollIntoView({block:'start'});else window.scrollTo(0,0);
}
document.addEventListener('click', e=>{
  const trigger=e.target.closest('[aria-controls]');
  if(trigger){toggleMenu(trigger);return}
  const a=e.target.closest('a');
  if(!e.target.closest('.fly')||a)closeMenu();
  if(a&&a.getAttribute('href')==='#contenido'){e.preventDefault();root.focus();return}
  if(a&&a.getAttribute('href')===location.hash){e.preventDefault();route();return}
  const button=e.target.closest('[data-slide]');
  if(button)seleccionarPortada(Number(button.dataset.slide));
});
document.addEventListener('toggle',e=>{
  if(e.target.matches('details[data-pic][open]')){
    const img=$('.svcIntro img');
    img.src=media('perf/servicio-'+e.target.dataset.pic+'-640');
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
window.addEventListener('hashchange',route);
history.scrollRestoration='manual';
route();
