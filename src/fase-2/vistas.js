'use strict';
const media = name => recurso('../../assets/img/'+name+'.webp');
const config = 'https://ismdeveloper.cl/configurador/';
const entries = Object.entries;
const icon = (name, size=19) => `<i data-lucide="${name}" width="${size}" height="${size}" aria-hidden="true"></i>`;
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
const solutionGroups = () => familias.map(([id,title])=>`<div><h2>${title}</h2>${entries(soluciones).filter(([,s])=>s.familia===id).map(([k])=>solutionLink(k)).join('')}</div>`).join('');
const navLinks = [['inicio','Inicio'],['soluciones','Soluciones'],['servicios','Servicios'],['portafolio','Portafolio'],['proceso','Proceso'],['contacto','Contacto']];
const renderLink=([to,t])=>`<a href="#${to}" data-nav="${to}">${t}</a>`;
const dropdown = (id,txt) => `<button class="trigger" data-nav="${id}" aria-expanded="false" aria-controls="pop-${id}">${id==='portal'?icon('user-round',17):''}${txt}${icon('chevron-down',15)}</button>`;

const headerView=`<div class="wrap bar">${logo}
  <nav id="primaryNav" aria-label="Principal">${navLinks.map(([id,name])=>id==='soluciones'?dropdown(id,name):renderLink([id,name])).join('')}</nav>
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

const footerView=`<div class="wrap"><div class="footgrid">
  <div>${logo}<p>ISM Developer Studio SpA<br>Desarrollo de software en Chile.</p><a href="https://www.instagram.com/imcodedeveloper/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://web.facebook.com/ignacioandres.sepulvedamardones?locale=es_LA" target="_blank" rel="noopener noreferrer">Facebook</a></div>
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
  return `<div class="portada ${item.id}" id="panel-${item.id}" role="tabpanel" aria-labelledby="tab-${item.id}" ${active?'':'inert'}>${content}</div>`;
}
function hero(id){
  const n=Math.max(0,destacados.findIndex(s=>s.id===id));
  return destacados.map((s,i)=>heroSlide(s,i===n)).join('')+
   `<div class="slider" role="group" aria-label="Portadas destacadas">
     <div class="meter" role="tablist" aria-label="Elegir portada">${destacados.map((s,j)=>`<button role="tab" id="tab-${s.id}" aria-controls="panel-${s.id}" tabindex="${j===n?0:-1}" data-slide="${j}" aria-label="${j+1} de ${destacados.length}. ${s.titulo} ${s.acento}" aria-selected="${n===j}"></button>`).join('')}</div>
   </div>`;
}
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
  <div>${img(c.miniatura||c.foto)}<span class="floatingArrow">${icon('arrow-up-right')}</span></div>
  <small>${c.rubro}</small><h2 class="caseName">${c.nombre}</h2><p>${c.titulo}</p></a>`).join('')}</div>`;
const orient=()=>`<section id="configurador-servicios" class="orient"><div class="wrap"><div>${label('Diagnóstico digital')}<h2>¿Por dónde empezar?</h2><p>Cuéntanos qué quieres resolver y encuentra la solución que mejor se ajusta a tu negocio.</p></div>${primary('#evaluar','Orientar mi proyecto')}</div></section>`;
function home(id){
  return `<section id="destacados" class="hero" aria-label="Presentación" aria-roledescription="carrusel">${hero(id)}</section>
  ${logos()}${feature()}
  <section class="space pale"><div class="wrap">${heading('Soluciones ISM','¿Qué necesitas resolver?','#soluciones','Explorar las 10 soluciones')}${familyLinks()}</div></section>
  <section id="proyectos" class="space"><div class="wrap">${heading('Portafolio','Proyectos de nuestros clientes','#portafolio','Ver los 6 proyectos')}${caseGrid(caseList().slice(0,3))}</div></section>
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
    <div class="accessLine" id="portal">${icon('user-round')} ¿Ya tienes una propuesta o un proyecto? ${arrow('#portal','Acceder al portal')}</div></div></section>`;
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
const productStatus = s=>`<small class="state ${s.estado==='Piloto'?'pilot':''}">${s.estado}</small>`;
function cards(list){
  return `<div class="cards">${list.map(([id,s])=>`<a href="#solucion/${id}" class="product">
   <div class="spread"><span class="symbol">${icon(s.icono,25)}</span>${productStatus(s)}</div>
   <h2>${s.nombre}</h2><b>${s.titulo}</b><p>${s.resumen}</p>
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
  <div class="wrap split"><div><div class="badgeline">${label(s.tipo||'Solución modular')}${productStatus(s)}</div>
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
  <div><h2 class="minor">La necesidad</h2><p>${c.texto}</p><h2 class="minor">Cómo se resolvió</h2><p>${c.resultado}</p>
  <div class="actions">${s.preset?primary(config+'?producto='+s.preset,'Cotizar en UF'):primary('#contacto/'+key,'Evaluar '+s.nombre)}${c.url?arrow(c.url,'Visitar sitio'):''}</div></div></div>
  <div class="space pale"><div class="wrap split"><div>${label('Alcance del proyecto')}<h2>${s.nombre}</h2><p>${s.titulo}. El alcance compartido se incluye una sola vez en la propuesta.</p>
  ${arrow('#solucion/'+key,'Ver solución principal')}<div>${arrow("https://ismdeveloper.cl/portafolio.html?proyecto="+c.proyecto,"Ver galería del proyecto")}</div>${c.sol.length>1?`<div class="related"><b>Soluciones relacionadas</b>${c.sol.slice(1).map(solutionLink).join('')}</div>`:''}</div>
  ${img(c.otra,'Detalle del proyecto de '+c.nombre,'featureImage')}</div></div>${orient()}`;
}
const row = (link,i,name,sub)=>arrow(link,icon(i,23)+'<span><b>'+name+'</b><small>'+sub+'</small></span>','row');
function quote(){
  return `${crumbs('Cotizar en UF')}${intro('¿Qué necesitas cotizar?','Elige una configuración inicial y ajusta el alcance en el cotizador. Los importes son referenciales y están sujetos a revisión técnica.')}
  <section class="wrap split top bottom"><div><h2 class="minor">Soluciones con precio referencial</h2>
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

