"use strict";
const WA="525573779899";
const EN=document.documentElement.lang.startsWith("en");
const GIROS=EN?{
 remodelaciones:{label:"Remodeling",nombre:"Habitat Studio",tag:"Residential remodeling",h:"Your home, renewed without drama.",p:"Design, build and finishes with one team. Get a clear proposal, no surprises.",cards:[["Kitchens","Custom design and build."],["Bathrooms","Turnkey renovation."],["Whole homes","Full project, clear timeline."]]},
 dental:{label:"Dental clinic",nombre:"Smile Clinic",tag:"Complete dentistry",h:"Smile without fear. Book today.",p:"Implants, orthodontics and cosmetic dentistry with specialists and a clear treatment plan.",cards:[["Implants","Restore your full smile."],["Orthodontics","Braces and clear aligners."],["Whitening","Visible, safe results."]]},
 restaurante:{label:"Restaurant",nombre:"Casa Fuego",tag:"Author cuisine",h:"Book your table tonight.",p:"Seasonal cooking, signature bar and private events. See the menu and book in a minute.",cards:[["Seasonal menu","Local ingredients, fine technique."],["Private events","Room for your celebrations."],["Delivery","Your favorite, at home."]]},
 despacho:{label:"Firm",nombre:"Vega & Associates",tag:"Legal and accounting",h:"Your company, compliant and growing.",p:"Tax, legal and accounting advice so you can sleep well. Book a call.",cards:[["Tax","Comply without overpaying."],["Corporate","Solid contracts and governance."],["Payroll","On time, error free."]]},
 belleza:{label:"Beauty & salons",nombre:"Luna Beauty Studio",tag:"Nail salon & beauty studio",h:"Your next appointment starts here.",p:"Browse the service catalog and request your appointment on WhatsApp. We confirm availability with you.",cards:[["Service catalog","Nails, hair and treatments, clear and updated."],["Request an appointment","Pick a service and send your request on WhatsApp."],["Promotions","Seasonal packages and gift cards."]]},
 tienda:{label:"Store",nombre:"Natura Store",tag:"Natural products",h:"Shop online, delivered home.",p:"Full catalog, secure payment and shipping. Order on WhatsApp, we reply fast.",cards:[["Online catalog","Full inventory, updated."],["Shipping","Trackable, nationwide."],["Wholesale","Special prices for business."]]}
}:{
 remodelaciones:{label:"Remodelaciones",nombre:"Estudio Hábitat",tag:"Remodelación residencial",h:"Tu casa, renovada sin dramas.",p:"Diseño, obra y acabados con un solo equipo. Cotiza tu proyecto y recibe propuesta clara, sin sorpresas.",cards:[["Cocinas","Diseño y fabricación a medida."],["Baños","Renovación completa llave en mano."],["Casas completas","Proyecto integral con cronograma."]]},
 dental:{label:"Clínica dental",nombre:"Clínica Sonríe",tag:"Odontología integral",h:"Sonríe sin miedo. Agenda hoy.",p:"Implantes, ortodoncia y estética dental con especialistas. Primera valoración con plan claro.",cards:[["Implantes","Recupera tu sonrisa completa."],["Ortodoncia","Brackets y alineadores invisibles."],["Blanqueamiento","Resultados visibles y seguros."]]},
 restaurante:{label:"Restaurante",nombre:"Casa Fuego",tag:"Cocina de autor",h:"Reserva tu mesa esta noche.",p:"Cocina de temporada, barra de autor y eventos privados. Consulta el menú y aparta en un minuto.",cards:[["Menú de temporada","Ingredientes locales, técnica fina."],["Eventos privados","Salón para tus celebraciones."],["Delivery","Tu favorito, directo a casa."]]},
 despacho:{label:"Despacho",nombre:"Vega & Asociados",tag:"Asesoría legal y contable",h:"Tu empresa, en regla y creciendo.",p:"Asesoría fiscal, legal y contable para dormir tranquilo. Agenda una llamada.",cards:[["Fiscal","Cumple sin pagar de más."],["Corporativo","Contratos y gobierno sólido."],["Nómina","Operación puntual y sin errores."]]},
 belleza:{label:"Belleza y estéticas",nombre:"Estudio Luna",tag:"Salón de uñas y estética",h:"Tu próxima cita empieza aquí.",p:"Consulta el catálogo de servicios y solicita tu cita por WhatsApp. Confirmamos disponibilidad contigo.",cards:[["Catálogo de servicios","Uñas, cabello y tratamientos, claros y actualizados."],["Solicitud de citas","Elige servicio y manda tu solicitud por WhatsApp."],["Promociones","Paquetes de temporada y tarjetas de regalo."]]},
 tienda:{label:"Tienda",nombre:"Natura Store",tag:"Productos naturales",h:"Compra en línea, recibe en casa.",p:"Catálogo completo, pago seguro y envío a todo México. Pide por WhatsApp.",cards:[["Catálogo en línea","Todo el inventario, actualizado."],["Envíos","A todo el país, rastreables."],["Mayoreo","Precios especiales a negocios."]]}
};
const ESTILOS=EN?{editorial:"Editorial",premium:"Dark premium",brutal:"Brutalist",minimal:"Light minimal",colorido:"Colorful",corporativo:"Corporate"}:{editorial:"Editorial",premium:"Premium oscuro",brutal:"Brutalista",minimal:"Minimal claro",colorido:"Colorido",corporativo:"Corporativo"};
const OBJETIVOS=EN?{whatsapp:"Quote on WhatsApp",reservas:"Book now",cotizaciones:"Request a quote"}:{whatsapp:"Cotizar por WhatsApp",reservas:"Reservar ahora",cotizaciones:"Pedir cotización"};

// Paletas curadas de la demo: cada estilo trae una recomendada y el visitante puede cambiarla
const PALETAS={
 leonetia:{label:EN?"Leonetia green":"Verde Leonetia",bg:"#F7F3EA",ink:"#1F3D37",accent:"#D8FF68",accentInk:"#1F3D37",card:"#FFFAF0"},
 bosque:{label:EN?"Dark forest":"Bosque oscuro",bg:"#12261F",ink:"#F7F3EA",accent:"#D8FF68",accentInk:"#12261F",card:"#1B352B"},
 oceano:{label:EN?"Ocean":"Océano",bg:"#EAF4F8",ink:"#0C3550",accent:"#0E7C86",accentInk:"#FFFFFF",card:"#FFFFFF"},
 coral:{label:"Coral",bg:"#FFF1E8",ink:"#4A1F16",accent:"#FF6B4A",accentInk:"#FFFFFF",card:"#FFFFFF"},
 violeta:{label:EN?"Violet":"Violeta",bg:"#F1EAFE",ink:"#33135E",accent:"#7C3AED",accentInk:"#FFFFFF",card:"#FFFFFF"},
 dorado:{label:EN?"Dark gold":"Dorado oscuro",bg:"#17130C",ink:"#F5EAD2",accent:"#D9A441",accentInk:"#17130C",card:"#241C10"},
 rosa:{label:EN?"Pink":"Rosa",bg:"#FFF0F5",ink:"#571C36",accent:"#E84393",accentInk:"#FFFFFF",card:"#FFFFFF"},
 azul:{label:EN?"Corporate blue":"Azul corporativo",bg:"#EEF2F7",ink:"#16324F",accent:"#2563EB",accentInk:"#FFFFFF",card:"#FFFFFF"},
 terracota:{label:EN?"Terracotta":"Terracota",bg:"#F7EDE3",ink:"#4A2A18",accent:"#C05621",accentInk:"#FFFFFF",card:"#FFFAF3"},
 lima:{label:EN?"Lime brutal":"Lima brutal",bg:"#D8FF68",ink:"#111111",accent:"#111111",accentInk:"#D8FF68",card:"#FFFFFF"},
 grafito:{label:EN?"Graphite":"Grafito",bg:"#F4F4F2",ink:"#181818",accent:"#181818",accentInk:"#FFFFFF",card:"#FFFFFF"}
};
const PALETA_POR_ESTILO={editorial:"leonetia",premium:"bosque",brutal:"lima",minimal:"grafito",colorido:"violeta",corporativo:"azul"};
function hexRgb(h){return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16));}
function mix(h,target,t){const a=hexRgb(h),b=hexRgb(target);return "#"+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,"0")).join("").toUpperCase();}
function luminance(h){const [r,g,b]=hexRgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);});return .2126*r+.7152*g+.0722*b;}
function paletaActiva(){
 if(state.paleta!=="personalizado")return PALETAS[state.paleta];
 const c=state.color.toUpperCase();
 return {label:(EN?"Custom ":"Personalizado ")+c,bg:mix(c,"#FFFFFF",.9),ink:mix(c,"#000000",.55),accent:c,accentInk:luminance(c)>.35?"#111111":"#FFFFFF",card:"#FFFFFF"};
}
const state={giro:"remodelaciones",estilo:"editorial",objetivo:"whatsapp",nombre:"",paleta:"leonetia",color:"#2F5A50"};
function slug(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"").slice(0,24)||"tunegocio";}
function render(){
 const g=GIROS[state.giro],nombre=state.nombre.trim()||g.nombre,mini=document.getElementById("mini");
 if(!mini)return;
 mini.dataset.style=state.estilo;
 const pal=paletaActiva();
 mini.style.setProperty("--mini-bg",pal.bg);mini.style.setProperty("--mini-ink",pal.ink);
 mini.style.setProperty("--mini-accent",pal.accent);mini.style.setProperty("--mini-accent-ink",pal.accentInk);
 mini.style.setProperty("--mini-card",pal.card);
 document.getElementById("miniName").textContent=nombre;
 document.getElementById("miniTag").textContent=g.tag;
 document.getElementById("miniH").textContent=g.h;
 document.getElementById("miniP").textContent=g.p;
 document.getElementById("miniUrl").textContent=slug(nombre)+(EN?".com":".mx");
 const cta=document.getElementById("miniCta");
 cta.textContent=OBJETIVOS[state.objetivo];
 const colores=pal.label+" ("+pal.bg+" / "+pal.ink+" / "+pal.accent+")";
 const msg=EN?("Hi Leonetia, I want a website like the demo: industry "+g.label+", style "+ESTILOS[state.estilo]+", colors "+colores+", goal "+OBJETIVOS[state.objetivo]+", business "+nombre+"."):("Hola Leonetia, quiero una página como la demo: giro "+g.label+", estilo "+ESTILOS[state.estilo]+", colores "+colores+", objetivo "+OBJETIVOS[state.objetivo]+", negocio "+nombre+".");
 cta.href="https://wa.me/"+WA+"?text="+encodeURIComponent(msg);
 const demoCta=document.getElementById("demoCta");if(demoCta)demoCta.href=cta.href;
 document.getElementById("miniCards").innerHTML=g.cards.map(c=>'<div class="mini-card"><strong>'+c[0]+"</strong><p>"+c[1]+"</p></div>").join("");
 document.querySelectorAll("[data-group]").forEach(b=>b.setAttribute("aria-pressed",String(state[b.dataset.group]===b.dataset.value)));
 document.querySelectorAll("[data-palette]").forEach(b=>b.setAttribute("aria-pressed",String(state.paleta===b.dataset.palette)));
}
const paletteBox=document.getElementById("paletteChips");
if(paletteBox){paletteBox.innerHTML=Object.entries(PALETAS).map(([k,pal])=>'<button type="button" class="chip chip-palette" data-palette="'+k+'" aria-pressed="false"><span class="swatches" aria-hidden="true"><i style="background:'+pal.bg+'"></i><i style="background:'+pal.ink+'"></i><i style="background:'+pal.accent+'"></i></span>'+pal.label+"</button>").join("");
 paletteBox.querySelectorAll("[data-palette]").forEach(b=>b.addEventListener("click",()=>{state.paleta=b.dataset.palette;render();}));}
const customColor=document.getElementById("customColor");
if(customColor)customColor.addEventListener("input",e=>{state.color=e.target.value;state.paleta="personalizado";const out=document.getElementById("customColorHex");if(out)out.textContent=e.target.value.toUpperCase();render();});
document.querySelectorAll("[data-group]").forEach(b=>b.addEventListener("click",()=>{state[b.dataset.group]=b.dataset.value;if(b.dataset.group==="estilo"&&state.paleta!=="personalizado")state.paleta=PALETA_POR_ESTILO[state.estilo];render();}));
const ni=document.getElementById("bizName");if(ni)ni.addEventListener("input",e=>{state.nombre=e.target.value;render();});
render();
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.1});
 document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
}else{document.querySelectorAll(".reveal").forEach(el=>el.classList.add("in"));}

// v3.1: hero que se arma palabra por palabra + reveal escalonado + parallax sutil
(function(){
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const h=document.querySelector("h1.assemble");
 if(h&&!reduced){const words=h.textContent.trim().split(/\s+/);h.setAttribute("aria-label",h.textContent.trim());h.innerHTML=words.map((w,i)=>'<span class="w" style="--i:'+i+'" aria-hidden="true">'+w+"</span>").join(" ");}
 document.querySelectorAll(".cards,.showcase,.steps").forEach(g=>{[...g.children].forEach((c,i)=>c.style.setProperty("--d",(i%6)*90+"ms"));});
 if(!reduced&&matchMedia("(pointer:fine)").matches){
  const media=document.querySelector(".hero-media img,.hero-media video");
  if(media){let tick=false;addEventListener("scroll",()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const y=Math.min(scrollY,600);media.style.transform="translateY("+(y*.045)+"px) scale(1.03)";tick=false;});},{passive:true});}
 }
})();

// Video ligero iPad/iPhone/Android: src directo en <video> (Safari iOS falla con <source data-src> dinámico),
// muted forzado por propiedad, autoplay con reintentos y botón tap si el navegador lo bloquea.
(function(){
 var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 var saveData=navigator.connection&&navigator.connection.saveData;
 var lang=(document.documentElement.lang||"es").slice(0,2)==="en";
 document.querySelectorAll("video[data-video-lazy]").forEach(function(v){
  v.muted=true;v.defaultMuted=true;v.setAttribute("muted","");v.playsInline=true;
  var btn=document.createElement("button");btn.type="button";btn.className="video-play";
  btn.textContent=lang?"\u25B6 Play video":"\u25B6 Ver video";
  btn.setAttribute("aria-label",btn.textContent);btn.hidden=true;
  if(v.parentNode)v.parentNode.appendChild(btn);
  function load(){if(!v.src&&v.dataset.src){v.src=v.dataset.src;v.load();}}
  function showBtn(){if(v.paused)btn.hidden=false;}
  function tryPlay(){load();v.muted=true;var p=v.play();if(p&&p.catch)p.catch(showBtn);setTimeout(showBtn,1200);}
  btn.addEventListener("click",function(){btn.hidden=true;tryPlay();});
  v.addEventListener("playing",function(){btn.hidden=true;});
  v.addEventListener("error",showBtn,true);
  if(reduced||saveData){btn.hidden=false;return;}
  if(!("IntersectionObserver" in window)){tryPlay();return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
   if(e.isIntersecting)tryPlay();else v.pause();
  });},{threshold:.15,rootMargin:"120px 0px"});
  io.observe(v);
 });
 document.addEventListener("visibilitychange",function(){
  document.querySelectorAll("video[data-video-lazy]").forEach(function(v){
   if(document.hidden)v.pause();
   else if(v.src&&v.getBoundingClientRect().bottom>0&&v.getBoundingClientRect().top<innerHeight){v.muted=true;var p=v.play();if(p&&p.catch)p.catch(function(){});}
  });
 });
})();

// Títulos transformer: letras que llegan de atrás hacia enfrente al hacer scroll
(function(){
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const titles=[...document.querySelectorAll("main h2:not(.related-title)")].filter(h=>h.textContent.trim().length>2);
 if(reduced||!("IntersectionObserver" in window))return;
 titles.forEach(h=>{
  const text=h.textContent.trim().replace(/\s+/g," ");
  h.setAttribute("aria-label",text);h.classList.add("t-title");if(h.id==="demo-title")h.classList.add("t-star");
  let i=0;
  h.innerHTML=text.split(" ").map(word=>'<span class="t-word" aria-hidden="true">'+[...word].map(ch=>'<span class="t-l" style="--i:'+(i++)+'">'+ch+"</span>").join("")+"</span>").join(" ");
 });
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.35,rootMargin:"0px 0px -8% 0px"});
 titles.forEach(h=>io.observe(h));
})();
