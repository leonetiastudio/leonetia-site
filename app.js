"use strict";
const WA="525573779899";
const EN=document.documentElement.lang.startsWith("en");
const GIROS=EN?{
 remodelaciones:{label:"Remodeling",nombre:"Habitat Studio",tag:"Residential remodeling",h:"Your home, renewed without drama.",p:"Design, build and finishes with one team. Get a clear proposal, no surprises.",cards:[["Kitchens","Custom design and build."],["Bathrooms","Turnkey renovation."],["Whole homes","Full project, clear timeline."]]},
 dental:{label:"Dental clinic",nombre:"Smile Clinic",tag:"Complete dentistry",h:"Smile without fear. Book today.",p:"Implants, orthodontics and cosmetic dentistry with specialists and a clear treatment plan.",cards:[["Implants","Restore your full smile."],["Orthodontics","Braces and clear aligners."],["Whitening","Visible, safe results."]]},
 restaurante:{label:"Restaurant",nombre:"Casa Fuego",tag:"Author cuisine",h:"Book your table tonight.",p:"Seasonal cooking, signature bar and private events. See the menu and book in a minute.",cards:[["Seasonal menu","Local ingredients, fine technique."],["Private events","Room for your celebrations."],["Delivery","Your favorite, at home."]]},
 despacho:{label:"Firm",nombre:"Vega & Associates",tag:"Legal and accounting",h:"Your company, compliant and growing.",p:"Tax, legal and accounting advice so you can sleep well. Book a call.",cards:[["Tax","Comply without overpaying."],["Corporate","Solid contracts and governance."],["Payroll","On time, error free."]]},
 tienda:{label:"Store",nombre:"Natura Store",tag:"Natural products",h:"Shop online, delivered home.",p:"Full catalog, secure payment and shipping. Order on WhatsApp, we reply fast.",cards:[["Online catalog","Full inventory, updated."],["Shipping","Trackable, nationwide."],["Wholesale","Special prices for business."]]}
}:{
 remodelaciones:{label:"Remodelaciones",nombre:"Estudio Hábitat",tag:"Remodelación residencial",h:"Tu casa, renovada sin dramas.",p:"Diseño, obra y acabados con un solo equipo. Cotiza tu proyecto y recibe propuesta clara, sin sorpresas.",cards:[["Cocinas","Diseño y fabricación a medida."],["Baños","Renovación completa llave en mano."],["Casas completas","Proyecto integral con cronograma."]]},
 dental:{label:"Clínica dental",nombre:"Clínica Sonríe",tag:"Odontología integral",h:"Sonríe sin miedo. Agenda hoy.",p:"Implantes, ortodoncia y estética dental con especialistas. Primera valoración con plan claro.",cards:[["Implantes","Recupera tu sonrisa completa."],["Ortodoncia","Brackets y alineadores invisibles."],["Blanqueamiento","Resultados visibles y seguros."]]},
 restaurante:{label:"Restaurante",nombre:"Casa Fuego",tag:"Cocina de autor",h:"Reserva tu mesa esta noche.",p:"Cocina de temporada, barra de autor y eventos privados. Consulta el menú y aparta en un minuto.",cards:[["Menú de temporada","Ingredientes locales, técnica fina."],["Eventos privados","Salón para tus celebraciones."],["Delivery","Tu favorito, directo a casa."]]},
 despacho:{label:"Despacho",nombre:"Vega & Asociados",tag:"Asesoría legal y contable",h:"Tu empresa, en regla y creciendo.",p:"Asesoría fiscal, legal y contable para dormir tranquilo. Agenda una llamada.",cards:[["Fiscal","Cumple sin pagar de más."],["Corporativo","Contratos y gobierno sólido."],["Nómina","Operación puntual y sin errores."]]},
 tienda:{label:"Tienda",nombre:"Natura Store",tag:"Productos naturales",h:"Compra en línea, recibe en casa.",p:"Catálogo completo, pago seguro y envío a todo México. Pide por WhatsApp.",cards:[["Catálogo en línea","Todo el inventario, actualizado."],["Envíos","A todo el país, rastreables."],["Mayoreo","Precios especiales a negocios."]]}
};
const ESTILOS=EN?{editorial:"Editorial",premium:"Dark premium",brutal:"Brutalist",minimal:"Light minimal",colorido:"Colorful",corporativo:"Corporate"}:{editorial:"Editorial",premium:"Premium oscuro",brutal:"Brutalista",minimal:"Minimal claro",colorido:"Colorido",corporativo:"Corporativo"};
const OBJETIVOS=EN?{whatsapp:"Quote on WhatsApp",reservas:"Book now",cotizaciones:"Request a quote"}:{whatsapp:"Cotizar por WhatsApp",reservas:"Reservar ahora",cotizaciones:"Pedir cotización"};
const state={giro:"remodelaciones",estilo:"editorial",objetivo:"whatsapp",nombre:""};
function slug(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"").slice(0,24)||"tunegocio";}
function render(){
 const g=GIROS[state.giro],nombre=state.nombre.trim()||g.nombre,mini=document.getElementById("mini");
 if(!mini)return;
 mini.dataset.style=state.estilo;
 document.getElementById("miniName").textContent=nombre;
 document.getElementById("miniTag").textContent=g.tag;
 document.getElementById("miniH").textContent=g.h;
 document.getElementById("miniP").textContent=g.p;
 document.getElementById("miniUrl").textContent=slug(nombre)+(EN?".com":".mx");
 const cta=document.getElementById("miniCta");
 cta.textContent=OBJETIVOS[state.objetivo];
 const msg=EN?("Hi Leonetia, I want a website like the demo: industry "+g.label+", style "+ESTILOS[state.estilo]+", goal "+OBJETIVOS[state.objetivo]+", business "+nombre+"."):("Hola Leonetia, quiero una página como la demo: giro "+g.label+", estilo "+ESTILOS[state.estilo]+", objetivo "+OBJETIVOS[state.objetivo]+", negocio "+nombre+".");
 cta.href="https://wa.me/"+WA+"?text="+encodeURIComponent(msg);
 const demoCta=document.getElementById("demoCta");if(demoCta)demoCta.href=cta.href;
 document.getElementById("miniCards").innerHTML=g.cards.map(c=>'<div class="mini-card"><strong>'+c[0]+"</strong><p>"+c[1]+"</p></div>").join("");
 document.querySelectorAll("[data-group]").forEach(b=>b.setAttribute("aria-pressed",String(state[b.dataset.group]===b.dataset.value)));
}
document.querySelectorAll("[data-group]").forEach(b=>b.addEventListener("click",()=>{state[b.dataset.group]=b.dataset.value;render();}));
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

// Video ligero: carga diferida, pausa fuera de pantalla, reduced-motion/saveData solo poster
(function(){
 var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 var saveData=navigator.connection&&navigator.connection.saveData;
 if(reduced||saveData||!("IntersectionObserver" in window))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
  if(e.isIntersecting){var s=v.querySelector("source[data-src]");if(s){s.src=s.dataset.src;s.removeAttribute("data-src");v.load();}v.play().catch(function(){});}
  else{v.pause();}
 });},{threshold:.35});
 document.querySelectorAll("video[data-video-lazy]").forEach(function(v){io.observe(v);});
 document.addEventListener("visibilitychange",function(){if(document.hidden)document.querySelectorAll("video[data-video-lazy]").forEach(function(v){v.pause();});});
})();
