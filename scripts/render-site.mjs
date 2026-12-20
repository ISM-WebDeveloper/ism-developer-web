import vm from 'node:vm';
import {createHash} from 'node:crypto';

// The review viewer and the public build render the same catalog and components.
// Only the navigation and the contact controls need client-side JS in production.
export function renderSite(read, output, version, assets) {
  const {lucide}=vm.runInNewContext(read('assets/vendor/lucide.min.js')+';globalThis');
  const views=vm.runInNewContext(read('src/fase-2/contenido.js')+'\n'+read('src/fase-2/vistas.js')+
    '\n;({soluciones,casos,familias,servicios,headerView,footerView,home,catalog,detail,portfolio,caseDetail,quote,portal,mapPage,guide})');
  const {soluciones,casos,familias,servicios}=views;
  // The public files reserve the correct space before each image loads.
  const dimensions=new Map();
  function sizeOf(file){
    if(dimensions.has(file))return dimensions.get(file);
    const b=read(file,null);
    let width,height;
    if(file.endsWith('.png')){
      width=b.readUInt32BE(16);height=b.readUInt32BE(20);
    }else{
      switch(b.toString('ascii',12,16)){
        case 'VP8X': width=b.readUIntLE(24,3)+1;height=b.readUIntLE(27,3)+1;break;
        case 'VP8 ': width=b.readUInt16LE(26)&16383;height=b.readUInt16LE(28)&16383;break;
        case 'VP8L': width=(b.readUInt32LE(21)&16383)+1;height=((b.readUInt32LE(21)>>>14)&16383)+1;break;
        default: throw Error('Unknown image format: '+file);
      }
    }
    const attrs='width="'+width+'" height="'+height+'"';
    dimensions.set(file,attrs);
    return attrs;
  }
  const origin='https://www.ismdeveloper.cl/';
  const pages=new Map();
  const add=(route,file,title,description,body,nav=route)=>{
    pages.set(route,{file,title:title+' | ISM Developer',description,body,nav});
  };
  add('inicio','index.html','Software de gestión y desarrollo web en Chile',
    'Desarrollamos software de gestión, automatizamos procesos y creamos sitios web para empresas en Chile. Conoce proyectos reales y cotiza en UF.',views.home());
  add('soluciones','catalogo/index.html','Soluciones para tu empresa','Explora los sistemas y módulos de ISM para la gestión, inventarios, salud, reservas, ventas y comercio electrónico.',views.catalog());
  for(const [key,title] of familias) add('soluciones/'+key,'catalogo/'+key+'.html',title,
    'Conoce las soluciones de ISM para '+title.toLowerCase()+', sus funciones y condiciones de implementación.',views.catalog(key),'soluciones');
  for(const [key,s] of Object.entries(soluciones)) add('solucion/'+key,
    'catalogo/'+s.nombre.toLowerCase().replaceAll(' ','-')+'.html',s.nombre+' · '+s.titulo,s.resumen,views.detail(key),'soluciones');
  add('portafolio','casos/index.html','Portafolio de clientes','Revisa proyectos de desarrollo web, comercio, salud y reservas realizados por ISM Developer.',views.portfolio());
  for(const [key,title] of Object.entries({site:'Páginas web',care:'Salud',booking:'Reservas',commerce:'Comercio'})){
    add('portafolio/'+key,'casos/'+key+'.html','Portafolio · '+title,'Proyectos de ISM en '+title.toLowerCase()+' y soluciones relacionadas.',views.portfolio(key),'portafolio');
  }
  for(const [key,c] of Object.entries(casos)) add('caso/'+key,'casos/'+c.proyecto+'.html',c.nombre,c.titulo+'. '+c.texto,views.caseDetail(key),'portafolio');
  add('portal','portal.html','Portal de clientes','Consulta tus propuestas, documentos y avances de proyectos de ISM.',views.portal());
  add('cotizar','cotizar.html','Cotizar en UF','Elige un sitio web, agenda, catálogo o servicio tecnológico y calcula un valor referencial en UF.',views.quote());
  add('evaluar','orientacion.html','Orientación para tu proyecto','Identifica la solución más adecuada para tu negocio o inicia el diagnóstico guiado de ISM.',views.guide());
  add('mapa','mapa.html','Mapa del sitio','Accede al catálogo, los proyectos de clientes y los servicios tecnológicos de ISM.',views.mapPage());

  const schema=JSON.parse(read('src/organizacion.json'));
  const items=Object.entries(soluciones).map(([key,s],i)=>({
    '@type':'ListItem',position:i+1,item:{'@type':'Service',name:s.nombre,description:s.resumen,
      url:origin+pages.get('solucion/'+key).file,provider:{'@id':origin+'#business'}}
  }));
  schema['@graph'].push({'@type':'ItemList',name:'Soluciones ISM',numberOfItems:items.length,itemListElement:items});
  const json=JSON.stringify(schema);
  const hash=createHash('sha256').update(json).digest('base64');
  const policy=read('vercel.json');
  if(!policy.includes("'sha256-"+hash+"'")) throw Error('Update the home JSON-LD hash in vercel.json: sha256-'+hash);

  const productIds={
    project:'ism-project-completo',care:'ism-careops',stock:'ism-stock ism-stock-control',
    quote:'ism-configurador tool-service-sizing',guide:'ism-asistente guia-web',
    booking:'ism-reservas tool-availability-agenda',commerce:'ism-boutique',
    meet:'ism-meetflow',doc:'ism-docflow',site:'ism-presencia-digital'
  };
  const options=Object.entries(soluciones).map(([k,s])=>'<option data-ids="'+productIds[k]+' '+k+'">'+s.nombre+'</option>').join('\n');
  const serviceOptions=servicios.map(([t,path])=>'<option data-ids="'+path+'">'+t+'</option>').join('');
  const base=read('src/index.home.html');
  const company=read('src/empresa.html').replace('</head>','<link rel="stylesheet" href="assets/css/empresa.min.css?v='+version+'">\n</head>');
  output('empresa.html',assets(company));
  const urls=['empresa.html','portafolio.html','configurador/','guia-web/','privacidad.html'];
  for(const [route,page] of pages){
    const home=route==='inicio', prefix=page.file.includes('/')?'../':'';
    const canonical=page.file.replace(/index\.html$/,'');
    urls.push(canonical);
    const href=key=>{
      if(['servicios','proceso','contacto','inicio'].includes(key))return (home?'':prefix+'index.html')+'#'+key;
      if(key.startsWith('contacto/'))return prefix+'index.html?producto='+productIds[key.split('/')[1]].split(' ')[0]+'#contacto';
      if(!pages.has(key))throw Error('Missing public route '+key);
      return prefix+pages.get(key).file;
    };
    const footer=views.footerView
      .replace('<b>Explorar</b>','<b>Explorar</b><a href="'+prefix+'empresa.html#sobre-mi">Sobre ISM</a><a href="'+prefix+'empresa.html#faq">Preguntas frecuentes</a>')
      .replace('Mapa del sitio</a>','Mapa del sitio</a><a href="'+prefix+'guia-web/">Guía Web</a><a href="'+prefix+'portafolio.html">Galería de proyectos</a>')
      .replace('<b>Contacto</b>','<b>Contacto</b><a href="tel:+56968374821">+56 9 6837 4821</a>')
      .replace('</span><a href="https://ismdeveloper.cl/privacidad.html"', '</span><button type="button" data-privacy-settings>Configurar privacidad</button><a href="'+prefix+'privacidad.html"');
    const data={...page,canonical:origin+canonical,options,serviceOptions,footer,content:page.body,
      metadata:home?'<link rel="preload" href="assets/img/ignaciodesarrollador.webp" as="image" fetchpriority="high">\n<script type="application/ld+json">'+json+'</script>':'',
      navigation:views.headerView.replaceAll('data-nav="'+page.nav+'"','data-nav="'+page.nav+'" aria-current="page"')};
    let html=base.replace(/<!-- home-only -->([\s\S]*?)<!-- end-home -->/,home?'$1':'')
      .replace(/{{(\w+)}}/g,(_,key)=>data[key])
      .replace(/href="#([\w/-]+)"/g,(all,key)=>key==='contenido'?all:'href="'+href(key)+'"')
      .replaceAll('https://ismdeveloper.cl/configurador/',prefix+'configurador/')
      .replaceAll('https://ismdeveloper.cl/guia-web/',prefix+'guia-web/')
      .replaceAll('https://ismdeveloper.cl/portafolio.html',prefix+'portafolio.html')
      .replaceAll('../../assets/img/','assets/img/')
      .replace(/src="(expediente.png|reunion.webp)"/g,'src="assets/img/portfolio/$1"')
      .replace(/(href|src)="assets\//g,'$1="'+prefix+'assets/')
      .replaceAll('href="https://control.ismdeveloper.cl/','data-track-event="portal_open" data-track-category="portal" href="https://control.ismdeveloper.cl/');
    if(home){
      for(const [title,path] of servicios){
        html=html.replace('href="configurador/?servicio='+path+'" target="_blank" rel="noopener noreferrer"',
          'href="configurador/?servicio='+path+'" data-configurator-link data-service-name="'+title+'"');
      }
    }
    html=html.replace(/<img\b[^>]*>/g,tag=>{
      const file=tag.match(/src="(?:\.\.\/)?([^"]+)"/)[1];
      tag=tag.replace(/ (?:width|height)="\d+"/g,'').replace('<img ','<img '+sizeOf(file)+' ');
      if(tag.includes('fetchpriority="low"'))tag=tag.replace('src=','data-hero-image=');
      return tag;
    });
    // Include only the Lucide icons actually used on this page.
    html=html.replace(/<i data-lucide="([^"]+)" width="(\d+)"[^>]*><\/i>/g,(_,name,size)=>{
      const id=name.replace(/(^|-)(.)/g,(_,dash,c)=>c.toUpperCase());
      const nodes=lucide.icons[id];
      if(!nodes)throw Error('Unknown icon '+id);
      return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
        nodes.map(([tag,attrs])=>'<'+tag+' '+Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>';
    });
    output(page.file,assets(html));
  }
  output('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
    urls.map(path=>'  <url><loc>'+origin+path+'</loc></url>').join('\n')+'\n</urlset>\n');
}
