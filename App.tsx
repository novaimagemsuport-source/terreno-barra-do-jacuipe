import { useEffect, useMemo, useRef, useState } from "react";
import {
  Megaphone, Menu, X, Search, MapPin, BedDouble, Bath, Car, Ruler, MessageCircle,
  Eye, Star, Check, Camera, Video, CalendarDays, Instagram, Facebook, Music2, Home,
  Store, PartyPopper, ChevronRight, ChevronDown, Plus, Pencil, Heart, Youtube,
  Trash2, Clock, ShieldCheck, ArrowRight, BadgeCheck, Send, Phone, KeyRound, Building2,
  TrendingUp, Users, BarChart3, ClipboardList, Images, SearchCheck, FileCheck2, Rocket, Target, Smartphone, MonitorSmartphone,
} from "lucide-react";
import referencia from "container:///mnt/data/src/assets/3614a5ffa3ca1577-img-u7544504983758089564-1.png";
import arteEventos from "container:///mnt/data/src/assets/9034c20d22ac421b-img-u7544472533622007580-1.png";
import arteModa from "container:///mnt/data/src/assets/0486d885935e4228-img-u7544472533622007580-2.png";
import arteApto from "container:///mnt/data/src/assets/a573135538ead6be-img-u7544472533622007580-3.png";
import arteTerreno from "container:///mnt/data/src/assets/9464d7f17248d9c1-img-u7544472533622007580-4.png";
import arteComercio from "container:///mnt/data/src/assets/342ca8edc8110cc4-img-u7544472533622007580-5.png";
import bannerLargo from "container:///mnt/data/src/assets/3ca0fcc775ea192f-img-u7544472533622007580-6.webp";
import arteSapataria from "container:///mnt/data/src/assets/581ad70201cdc9dc-img-u7544472533622007580-7.png";
import fotoPraia from "container:///mnt/data/src/assets/09210b766ba7915b-image_2adb83a849d0.webp";
import fotoCasa from "container:///mnt/data/src/assets/5c12241dcfb102e4-image_f4777d8dc1a6.webp";
import fotoRestaurante from "container:///mnt/data/src/assets/d5f868a95fb73372-image_6656cfce8bfa.webp";
import fotoEvento from "container:///mnt/data/src/assets/b3cd1fcd6e5301fa-image_5f4480e9c1a3.webp";
import fotoTerreno from "container:///mnt/data/src/assets/a20c0db566ccf516-image_a198f41b9109.webp";
import fotoApartamento from "container:///mnt/data/src/assets/4552ea1eb1198afc-image_e3cb1ec945a7.webp";

const WA = "https://wa.me/5571986686914";
const waLink = (msg: string) => `${WA}?text=${encodeURIComponent(msg)}`;
const UFS = ["BA","SE","AL","PE","PB","RN","CE","PI","MA"];
const UF_NAMES: Record<string,string> = {BA:"Bahia",SE:"Sergipe",AL:"Alagoas",PE:"Pernambuco",PB:"Paraíba",RN:"Rio Grande do Norte",CE:"Ceará",PI:"Piauí",MA:"Maranhão"};
const brl = (n:number) => n>0 ? n.toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0}) : "Consulte";

/* Recortes CSS das artes/banners originais (foto da Mônica sem alteração) */
type CropDef = { src:string; size:string; pos:string; label:string };
const CROPS: Record<string,CropDef> = {
  retrato:    { src:bannerLargo, size:"520% auto", pos:"2% 0%",    label:"Fotografia original da Mônica" },
  praia:      { src:bannerLargo, size:"420% auto", pos:"100% 58%", label:"Praia e rio do litoral nordestino" },
  terrenoCard:{ src:bannerLargo, size:"680% auto", pos:"4.5% 44%", label:"Terreno gramado com pin de localização" },
  casa:       { src:bannerLargo, size:"680% auto", pos:"23% 44%",  label:"Casa com varanda e telhado de barro" },
  aptoCard:   { src:bannerLargo, size:"680% auto", pos:"41.5% 44%",label:"Prédio de apartamentos" },
  temporada:  { src:bannerLargo, size:"680% auto", pos:"60% 44%",  label:"Chaves de imóvel para temporada" },
  comercioCard:{src:bannerLargo, size:"680% auto", pos:"77.7% 44%",label:"Fachada de comércio local" },
  terreno:    { src:arteTerreno, size:"167% auto", pos:"0% 57%",   label:"Terrenos à venda perto da praia (arte original)" },
  apartamento:{ src:arteApto,    size:"172% auto", pos:"5% 51%",   label:"Apartamentos para aluguel (arte original)" },
  restaurante:{ src:arteComercio,size:"147% auto", pos:"0% 52%",   label:"Rua de comércio local com restaurantes (arte original)" },
  mercadinho: { src:arteComercio,size:"667% auto", pos:"2% 58%",   label:"Cesta de compras de mercadinho (arte original)" },
  evento:     { src:arteEventos, size:"111% auto", pos:"50% 65%",  label:"Palco de evento com público (arte original)" },
  show:       { src:arteEventos, size:"165% auto", pos:"15% 55%",  label:"Show ao vivo (arte original)" },
  sapataria:  { src:arteSapataria,size:"150% auto",pos:"0% 55%",   label:"Sapataria da Vila (arte original)" },
  moda:       { src:arteModa,    size:"150% auto", pos:"0% 55%",   label:"Moda da Vila (arte original)" },
};
/* Fotografias limpas e independentes, cada uma só na sua categoria */
const PHOTOS: Record<string,{src:string;label:string}> = {
  praiaFoto:{src:fotoPraia,label:"Praia nordestina ao pôr do sol"},
  casaFoto:{src:fotoCasa,label:"Casa residencial com jardim"},
  restauranteFoto:{src:fotoRestaurante,label:"Restaurante e comércio local"},
  eventoFoto:{src:fotoEvento,label:"Evento com público e palco"},
  terrenoFoto:{src:fotoTerreno,label:"Terreno visto de drone perto da praia"},
  aptoFoto:{src:fotoApartamento,label:"Prédio de apartamentos residencial"},
};
const IMG_LABELS: Record<string,string> = {...Object.fromEntries(Object.entries(CROPS).map(([k,v])=>[k,v.label])),...Object.fromEntries(Object.entries(PHOTOS).map(([k,v])=>[k,v.label]))};
function Crop({k,className="",pos}:{k:string;className?:string;pos?:string}){
  const p = PHOTOS[k];
  if(p) return <img src={p.src} alt={p.label} className={`block object-cover ${className}`}/>;
  const c = CROPS[k] || CROPS.casa;
  return <div role="img" aria-label={c.label} className={`bg-[var(--ink)] bg-no-repeat ${className}`}
    style={{backgroundImage:`url(${c.src})`,backgroundSize:c.size,backgroundPosition:pos||c.pos}}/>;
}
function Portrait({className=""}:{className?:string}){
  return <Crop k="retrato" className={`shrink-0 rounded-full ring-4 ring-[var(--yellow)] ${className}`}/>;
}
/* Recorte exato da imagem de referência: x/y/w/h em % da referência (proporção ~1,785).
   Div overflow-hidden com a referência ampliada e deslocada, mostrando só a janela recortada. */
function RefCrop({x,y,w,h,className="",alt="",style}:{x:number;y:number;w:number;h:number;className?:string;alt?:string;style?:any}){
  return <div role={alt?"img":undefined} aria-label={alt||undefined} className={`overflow-hidden ${className}`} style={{aspectRatio:(w*1.785/h).toFixed(3),...style}}>
    <div aria-hidden className="absolute inset-0 bg-no-repeat"
      style={{backgroundImage:`url(${referencia})`,backgroundSize:`${10000/w}% auto`,
        backgroundPosition:`${w>=100?0:x/(100-w)*100}% ${h>=100?0:y/(100-h)*100}%`}}/>
  </div>;
}

type Rec = { id:string; value:any; created_at?:string };
async function api(action:string, args:any){
  const r = await fetch("actions",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action,args})});
  const j = await r.json().catch(()=>({}));
  if(!r.ok || j.error) throw new Error(j.error || `Erro ${r.status}`);
  return j.data;
}

type Listing = { id?:string; seed?:boolean; title:string; category:string; deal:string; type:string; city:string; uf:string; price:number; desc:string; features:string; img:string; example:boolean; active:boolean; featured:boolean; status:string; beds?:string; baths?:string; garage?:string; area?:string };
const SEEDS: Listing[] = [
  {seed:true,title:"Casa com piscina perto da praia",category:"Imóveis",deal:"Venda",type:"Casa",city:"Camaçari",uf:"BA",price:485000,desc:"Casa ampla com área gourmet, quintal e rua tranquila a poucos minutos do mar. Ideal para morar ou investir em temporada.",features:"Piscina · Área gourmet · Quintal · Rua pavimentada",img:"casaFoto",example:true,active:true,featured:true,status:"ativo",beds:"3",baths:"2",garage:"2",area:"180 m²"},
  {seed:true,title:"Terreno plano com vista para o mar",category:"Imóveis",deal:"Venda",type:"Terreno",city:"Marechal Deodoro",uf:"AL",price:165000,desc:"Lote plano, documentado no exemplo, pronto para construir a casa dos sonhos perto da Praia do Francês.",features:"Plano · Perto da praia · Água e energia na rua",img:"terrenoFoto",example:true,active:true,featured:true,status:"ativo",area:"360 m²"},
  {seed:true,title:"Apartamento mobiliado para alugar",category:"Imóveis",deal:"Aluguel",type:"Apartamento",city:"Fortaleza",uf:"CE",price:2200,desc:"Apartamento mobiliado com varanda, portaria e lazer completo, perto de comércio e transporte.",features:"Mobiliado · Varanda · Portaria 24h · Lazer",img:"aptoFoto",example:true,active:true,featured:true,status:"ativo",beds:"2",baths:"2",garage:"1",area:"68 m²"},
  {seed:true,title:"Restaurante Sabor da Casa",category:"Comércio Local",deal:"Divulgação",type:"Restaurante",city:"Aracaju",uf:"SE",price:0,desc:"Comida caseira, pratos regionais e delivery no almoço. Exemplo de como um restaurante pode ser divulgado todos os dias.",features:"Almoço · Delivery · Comida regional",img:"restauranteFoto",example:true,active:true,featured:true,status:"ativo"},
  {seed:true,title:"Casa de temporada pé na areia",category:"Imóveis",deal:"Temporada",type:"Temporada",city:"Porto de Galinhas",uf:"PE",price:650,desc:"Diária de exemplo: casa para temporada com rede na varanda, churrasqueira e o mar logo ali.",features:"Pé na areia · Churrasqueira · Acomoda família",img:"praiaFoto",example:true,active:true,featured:false,status:"ativo",beds:"4",baths:"3",garage:"2",area:"220 m²"},
  {seed:true,title:"Mercadinho da Vila",category:"Comércio Local",deal:"Divulgação",type:"Mercadinho",city:"João Pessoa",uf:"PB",price:0,desc:"Ofertas da semana, hortifruti fresquinho e atendimento de bairro. Card demonstrativo de comércio local.",features:"Ofertas semanais · Hortifruti · Entrega no bairro",img:"mercadinho",example:true,active:true,featured:false,status:"ativo"},
  {seed:true,title:"Festival Gastronômico da Orla",category:"Eventos",deal:"Evento",type:"Festival",city:"Natal",uf:"RN",price:40,desc:"Evento demonstrativo: sabores do Nordeste, música ao vivo e feira de artesanato na orla.",features:"Música ao vivo · Gastronomia · Artesanato",img:"eventoFoto",example:true,active:true,featured:true,status:"ativo"},
  {seed:true,title:"Apartamento à venda com varanda gourmet",category:"Imóveis",deal:"Venda",type:"Apartamento",city:"São Luís",uf:"MA",price:390000,desc:"Planta inteligente, varanda gourmet e condomínio com piscina e academia. Anúncio de exemplo.",features:"Varanda gourmet · Piscina · Academia",img:"apartamento",example:true,active:true,featured:false,status:"ativo",beds:"3",baths:"2",garage:"2",area:"92 m²"},
  {seed:true,title:"Show de forró — Festa da Praça",category:"Eventos",deal:"Evento",type:"Show",city:"Teresina",uf:"PI",price:0,desc:"Exemplo de divulgação de show: forró, comidas típicas e entrada gratuita na praça central.",features:"Forró · Comidas típicas · Entrada gratuita",img:"show",example:true,active:true,featured:false,status:"ativo"},
];

const PORTFOLIO = [
  {name:"Comércio Local",group:"Comércio",img:arteComercio},
  {name:"Divulgação de Eventos",group:"Eventos",img:arteEventos},
  {name:"Apartamentos para Aluguel",group:"Imóveis",img:arteApto},
  {name:"Terreno à Venda",group:"Imóveis",img:arteTerreno},
  {name:"Sapataria da Vila",group:"Lojas",img:arteSapataria},
  {name:"Moda da Vila",group:"Lojas",img:arteModa},
];

const ESSENCIAL = ["Criação de 7 artes profissionais diferentes","Uma arte para cada dia da semana","1 vídeo promocional curto de até 60 segundos","Publicação diária, uma vez por dia","Alternância das sete artes durante a semana","Divulgação no Instagram","Divulgação no Facebook","Divulgação no TikTok","Até 7 Stories","Anúncio no site Mônica Divulga","Fotografias e descrição do anúncio no site","Botão de contato direto pelo WhatsApp"];
const PREMIUM = ["Todos os serviços do Plano Essencial","Criação de 7 artes profissionais com apresentação diferenciada","2 vídeos promocionais","Publicação diária, uma vez por dia","Alternância das sete artes durante a semana","Divulgação no Instagram, Facebook e TikTok","Maior destaque nas redes sociais","Até 14 Stories por mês","Destaque na página principal do site","Galeria de fotografias e informações","Relatório de desempenho, visualizações e alcance"];

function Field({label,children,span}:{label:string;children:any;span?:boolean}){
  return <label className={`block ${span?"sm:col-span-2":""}`}><span className="text-[13px] font-extrabold text-[var(--green2)]">{label}</span><div className="mt-1">{children}</div></label>;
}
const inp = "w-full rounded-xl border-2 border-[var(--line)] bg-white px-3 py-2.5 text-[15px] text-[#14211a]";
function SectionTitle({children,sub}:{children:any;sub?:string}){
  return <div className="mb-7 text-center">
    <h2 className="font-black2 text-[clamp(1.45rem,4.5vw,2.3rem)] leading-tight text-[var(--green2)]">{children}</h2>
    <span className="mx-auto mt-2 block h-1.5 w-24 rounded-full bg-[var(--orange)]"/>
    {sub && <p className="mx-auto mt-3 max-w-2xl text-[15px] font-semibold text-[var(--muted)]">{sub}</p>}
  </div>;
}

export default function App(){
  const [view,setView]=useState<"home"|"admin">("home");
  const [menu,setMenu]=useState(false);
  const [drop,setDrop]=useState(false);
  const [saved,setSaved]=useState<Rec[]>([]);
  const [requests,setRequests]=useState<Rec[]>([]);
  const [marks,setMarks]=useState<Rec[]>([]);
  const [settings,setSettings]=useState<Rec|null>(null);
  const [loadErr,setLoadErr]=useState("");
  const [detail,setDetail]=useState<Listing|null>(null);
  const [lightbox,setLightbox]=useState<any>(null);
  const [legal,setLegal]=useState<string|null>(null);
  const [favs,setFavs]=useState<Set<string>>(new Set());

  const prices = { essencial: settings?.value?.essencial ?? 297, premium: settings?.value?.premium ?? 597 };

  async function reload(){
    try{
      const [a,b,c,d] = await Promise.all([
        api("records.list",{collection:"listings"}),
        api("records.list",{collection:"requests"}),
        api("records.list",{collection:"calendar"}),
        api("records.list",{collection:"settings"}),
      ]);
      setSaved(a.records||[]); setRequests(b.records||[]); setMarks(c.records||[]);
      setSettings((d.records||[])[0]||null); setLoadErr("");
    }catch(e:any){ setLoadErr(e.message||"Backend indisponível nesta prévia."); }
  }
  useEffect(()=>{ reload(); },[]);

  const listings: Listing[] = useMemo(()=>{
    const real = saved.map(r=>({id:r.id,...r.value}));
    return [...real.filter(l=>l.active!==false), ...SEEDS];
  },[saved]);

  const [q,setQ]=useState(""); const [fCat,setFCat]=useState("Todas"); const [fDeal,setFDeal]=useState("Todos");
  const [fType,setFType]=useState("Todos"); const [fUf,setFUf]=useState("Todos"); const [fCity,setFCity]=useState("Todas"); const [fPrice,setFPrice]=useState("Todas");
  const cities = useMemo(()=>Array.from(new Set(listings.map(l=>l.city))).sort(),[listings]);
  const types = useMemo(()=>Array.from(new Set(listings.map(l=>l.type))).sort(),[listings]);
  const filtered = listings.filter(l=>{
    if(fCat!=="Todas"&&l.category!==fCat) return false;
    if(fDeal!=="Todos"&&l.deal!==fDeal) return false;
    if(fType!=="Todos"&&l.type!==fType) return false;
    if(fUf!=="Todos"&&l.uf!==fUf) return false;
    if(fCity!=="Todas"&&l.city!==fCity) return false;
    if(fPrice==="Até R$ 1.000"&&!(l.price>0&&l.price<=1000)) return false;
    if(fPrice==="R$ 1.000 – R$ 100 mil"&&!(l.price>1000&&l.price<=100000)) return false;
    if(fPrice==="R$ 100 mil – R$ 400 mil"&&!(l.price>100000&&l.price<=400000)) return false;
    if(fPrice==="Acima de R$ 400 mil"&&!(l.price>400000)) return false;
    const hay=`${l.title} ${l.city} ${l.uf} ${l.type} ${l.desc}`.toLowerCase();
    return hay.includes(q.toLowerCase());
  });

  function go(id:string,cat?:string,type?:string,deal?:string){
    setMenu(false); setDrop(false); setView("home");
    if(cat!==undefined) setFCat(cat);
    if(type!==undefined) setFType(type);
    if(deal!==undefined) setFDeal(deal);
    setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"}),60);
  }
  const goCat=(cat:string,type="Todos",deal="Todos")=>go("anuncios",cat,type,deal);

  const [pFilter,setPFilter]=useState("Todos");
  const portfolio = PORTFOLIO.filter(p=>pFilter==="Todos"||p.group===pFilter);

  /* ---- formulário ---- */
  const INTENTS = ["QUERO VENDER","QUERO ALUGAR","QUERO COMPRAR","PROCURO ALUGAR UM IMÓVEL","QUERO DIVULGAR MEU COMÉRCIO","QUERO DIVULGAR UM EVENTO"];
  const INTENT_LABELS: Record<string,string> = {"QUERO VENDER":"Vender","QUERO ALUGAR":"Alugar","QUERO COMPRAR":"Comprar","PROCURO ALUGAR UM IMÓVEL":"Procurar Alugar","QUERO DIVULGAR MEU COMÉRCIO":"Divulgar Comércio","QUERO DIVULGAR UM EVENTO":"Divulgar Evento"};
  const [intent,setIntent]=useState(INTENTS[0]);
  const [form,setForm]=useState<Record<string,string>>({uf:"BA",plan:"Ainda não sei"});
  const [consent,setConsent]=useState(false);
  const [formErr,setFormErr]=useState("");
  const [sent,setSent]=useState<any>(null);
  const [sending,setSending]=useState(false);
  const idem = useRef("");
  const setF=(k:string,v:string)=>setForm(f=>({...f,[k]:v}));
  const isSell = intent==="QUERO VENDER"||intent==="QUERO ALUGAR";
  const isSeek = intent==="QUERO COMPRAR"||intent==="PROCURO ALUGAR UM IMÓVEL";
  const isBiz = intent==="QUERO DIVULGAR MEU COMÉRCIO";
  const isEvent = intent==="QUERO DIVULGAR UM EVENTO";

  function summary(code:string){
    const lines=[`📣 MÔNICA DIVULGA — ${intent}`,`Código: ${code}`,`Nome: ${form.name||""}`,`WhatsApp: ${form.whats||""}`,`E-mail: ${form.email||""}`,`Cidade/UF: ${form.city||""}/${form.uf||""} ${form.region?`(${form.region})`:""}`,`Plano de interesse: ${form.plan||""}`];
    const extra:[string,string][]=[["Título/estabelecimento/evento","title"],["Tipo","kind"],["Localização/endereço","location"],["Área/dimensão","area"],["Quartos","beds"],["Banheiros","baths"],["Garagem","garage"],["Valor/faixa de preço","price"],["Segmento/categoria","segment"],["Produtos/serviços ou características","features"],["Horário/data","when"],["Redes sociais/ingresso","social"],["Descrição/observações","desc"],["Fotos que enviarei pelo WhatsApp","photos"]];
    extra.forEach(([label,k])=>{ if(form[k]) lines.push(`${label}: ${form[k]}`); });
    lines.push("Vou enviar as fotos e vídeos por aqui. Obrigado(a)!");
    return lines.join("\n");
  }
  async function submitForm(){
    setFormErr(""); setSent(null);
    if(!form.name?.trim()) return setFormErr("Informe seu nome completo.");
    if(!form.whats?.trim()||form.whats.replace(/\D/g,"").length<10) return setFormErr("Informe um WhatsApp válido com DDD.");
    if(!form.email?.includes("@")) return setFormErr("Informe um e-mail válido.");
    if(!form.city?.trim()) return setFormErr("Informe sua cidade.");
    if(!consent) return setFormErr("Marque o consentimento para uso das informações e imagens (LGPD).");
    const code = "MD-"+Math.random().toString(36).slice(2,6).toUpperCase();
    if(!idem.current) idem.current = "req-"+Date.now()+"-"+Math.random().toString(36).slice(2);
    setSending(true);
    try{
      await api("records.create",{collection:"requests",idempotency_key:idem.current,value:{code,intent,...form,status:"pendente",createdLabel:new Date().toLocaleString("pt-BR")}});
      idem.current=""; setSent({code,ok:true}); await reload();
    }catch(e:any){
      setSent({code,ok:false,error:e.message});
    }finally{ setSending(false); }
  }

  /* ---- admin ---- */
  const blank: Listing = {title:"",category:"Imóveis",deal:"Venda",type:"Casa",city:"",uf:"BA",price:0,desc:"",features:"",img:"casa",example:false,active:true,featured:false,status:"ativo",beds:"",baths:"",garage:"",area:""};
  const [draft,setDraft]=useState<Listing|null>(null);
  const [adminMsg,setAdminMsg]=useState("");
  async function saveDraft(){
    if(!draft) return;
    if(!draft.title.trim()||!draft.city.trim()){ setAdminMsg("Preencha título e cidade do anúncio."); return; }
    try{
      const {id,seed,...value}=draft as any;
      if(id) await api("records.replace",{collection:"listings",id,value});
      else await api("records.create",{collection:"listings",value});
      setDraft(null); setAdminMsg("Anúncio salvo."); await reload();
    }catch(e:any){ setAdminMsg("Não foi possível salvar: "+e.message); }
  }
  async function patchListing(r:Rec,patch:any){
    try{ await api("records.replace",{collection:"listings",id:r.id,value:{...r.value,...patch}}); await reload(); }
    catch(e:any){ setAdminMsg("Erro: "+e.message); }
  }
  async function removeRec(collection:string,id:string){
    try{ await api("records.delete",{collection,id}); setAdminMsg("Registro excluído."); await reload(); }
    catch(e:any){ setAdminMsg("Erro: "+e.message); }
  }
  const [priceDraft,setPriceDraft]=useState({essencial:"",premium:""});
  async function savePrices(){
    const value={essencial:Number(priceDraft.essencial)||prices.essencial,premium:Number(priceDraft.premium)||prices.premium};
    try{
      if(settings) await api("records.replace",{collection:"settings",id:settings.id,value});
      else await api("records.create",{collection:"settings",value});
      setAdminMsg("Preços dos planos atualizados."); await reload();
    }catch(e:any){ setAdminMsg("Erro: "+e.message); }
  }
  const now=new Date(); const [calMonth,setCalMonth]=useState(now.getMonth()); const [calYear,setCalYear]=useState(now.getFullYear());
  const [calClient,setCalClient]=useState(""); const [calKind,setCalKind]=useState("publicação");
  const daysInMonth=new Date(calYear,calMonth+1,0).getDate();
  const firstDow=new Date(calYear,calMonth,1).getDay();
  async function toggleMark(day:number){
    if(!calClient.trim()){ setAdminMsg("Escreva o nome do cliente para marcar no calendário."); return; }
    const date=`${calYear}-${String(calMonth+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
    const existing=marks.find(m=>m.value.client===calClient.trim()&&m.value.date===date&&m.value.kind===calKind);
    try{
      if(existing) await api("records.delete",{collection:"calendar",id:existing.id});
      else await api("records.create",{collection:"calendar",value:{client:calClient.trim(),date,kind:calKind}});
      setAdminMsg(existing?"Marcação removida.":`${calKind==="publicação"?"Publicação":"Story"} de ${calClient.trim()} marcada em ${date.split("-").reverse().join("/")}.`);
      await reload();
    }catch(e:any){ setAdminMsg("Erro: "+e.message); }
  }
  const calClients=Array.from(new Set(marks.map(m=>m.value.client)));

  /* ---- header ---- */
  const navBtn = "relative rounded-full px-2.5 py-2 text-[13.5px] font-bold text-white/95 hover:bg-white/10 hover:text-[var(--yellow)] whitespace-nowrap xl:px-3.5 xl:text-[15px]";
  const header = (
    <header data-safe-area-sticky-top style={{top:"var(--safe-area-inset-top)"}} className="sticky z-40 shadow-lg shadow-black/25" >
      <div className="flex items-center gap-2 bg-[linear-gradient(90deg,#07402a,#032117_42%,#021a10)] px-3 py-2 sm:gap-3 lg:px-[2%] lg:py-2.5">
        <button onClick={()=>go("inicio")} aria-label="Mônica Divulga — Divulgação profissional de imóveis e negócios locais" className="flex min-w-0 shrink-0 items-center gap-2.5 text-left lg:gap-3.5">
          <RefCrop x={2.65} y={1.9} w={5.3} h={9.5} alt="Fotografia da Mônica" className="relative w-10 shrink-0 rounded-full ring-[3px] ring-[var(--gold)] sm:w-12 lg:w-[58px] xl:w-[68px]"/>
          <RefCrop x={10.1} y={0.7} w={17.8} h={11.6} alt="Mônica Divulga — Divulgação profissional de imóveis e negócios locais" className="relative w-[116px] shrink-0 mix-blend-screen min-[430px]:w-[150px] sm:w-[165px] lg:w-[195px] xl:w-[228px]"/>
        </button>
        <nav className="ml-auto hidden items-center xl:flex">
          <button className={navBtn} onClick={()=>go("inicio")}>Início<span aria-hidden className="absolute -bottom-0.5 left-1/2 h-[3px] w-7 -translate-x-1/2 rounded-full bg-[var(--orange)]"/></button>
          <span className="relative">
            <button className={`${navBtn} flex items-center gap-0.5`} onClick={()=>setDrop(d=>!d)}>Imóveis<ChevronDown size={15}/></button>
            {drop && <span className="absolute left-0 top-full z-50 mt-1 block w-52 overflow-hidden rounded-2xl bg-white py-1.5 shadow-2xl ring-1 ring-black/10">
              {[["Terrenos","Terreno","Todos"],["Casas","Casa","Todos"],["Apartamentos","Apartamento","Todos"],["Aluguéis","Todos","Aluguel"],["Temporada","Temporada","Todos"]].map(([label,type,deal])=>(
                <button key={label} onClick={()=>goCat("Imóveis",type,deal)} className="block w-full px-4 py-2.5 text-left text-[14px] font-bold text-[var(--green2)] hover:bg-[var(--cream)]">{label}</button>
              ))}
            </span>}
          </span>
          <button className={navBtn} onClick={()=>goCat("Comércio Local")}>Comércio Local</button>
          <button className={navBtn} onClick={()=>goCat("Eventos")}>Eventos</button>
          <button className={navBtn} onClick={()=>go("planos")}>Planos</button>
          <button className={navBtn} onClick={()=>go("como-funciona")}>Como Funciona</button>
          <button className={navBtn} onClick={()=>go("contato")}>Contato</button>
        </nav>
        <button onClick={()=>go("anunciar")} className="ml-auto flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[linear-gradient(180deg,#ff7d1a,#f95d08)] px-3 py-2.5 text-[11.5px] font-black text-white shadow-lg shadow-orange-950/40 hover:bg-[var(--orange2)] sm:px-5 sm:text-[14px] xl:ml-3 xl:px-6 xl:py-3 xl:text-[15.5px]"><Megaphone size={18} className="shrink-0"/>Quero Anunciar</button>
        <button aria-label="Abrir menu" onClick={()=>setMenu(m=>!m)} className="shrink-0 rounded-xl border border-white/25 p-2 text-white xl:hidden">{menu?<X size={20}/>:<Menu size={20}/>}</button>
      </div>
      {menu && <nav className="border-t border-white/10 bg-[#032117] px-4 pb-4 pt-2 xl:hidden">
        {[["Início",()=>go("inicio")],["Imóveis",()=>goCat("Imóveis")],["Terrenos",()=>goCat("Imóveis","Terreno")],["Casas",()=>goCat("Imóveis","Casa")],["Apartamentos",()=>goCat("Imóveis","Apartamento")],["Aluguéis",()=>goCat("Imóveis","Todos","Aluguel")],["Comércio Local",()=>goCat("Comércio Local")],["Eventos",()=>goCat("Eventos")],["Planos",()=>go("planos")],["Como Funciona",()=>go("como-funciona")],["Contato",()=>go("contato")]].map(([label,fn]:any)=>(
          <button key={label} onClick={fn} className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left font-bold text-white hover:bg-white/10">{label}<ChevronRight size={18} className="text-[var(--gold)]"/></button>
        ))}
      </nav>}
    </header>
  );

  const listingCard=(l:Listing,i:number)=>{
    const key=(l.id||"seed")+l.title+i; const fav=favs.has(key);
    return (
    <article key={key} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg shadow-emerald-950/10 ring-1 ring-black/5">
      <div className="relative">
        <Crop k={l.img} className="aspect-[16/10] w-full"/>
        <span className="absolute left-2.5 top-2.5 rounded-md bg-[var(--orange)] px-2 py-0.5 text-[11px] font-black text-white shadow">{l.category==="Imóveis"?l.type:l.category}</span>
        <button aria-label={fav?"Remover dos favoritos":"Favoritar"} onClick={()=>setFavs(s=>{const n=new Set(s); fav?n.delete(key):n.add(key); return n;})}
          className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-white/95 shadow">
          <Heart size={17} className={fav?"fill-[var(--red)] text-[var(--red)]":"text-slate-500"}/>
        </button>
        {l.example && <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[var(--gold)] px-2 py-0.5 text-[10px] font-black text-[var(--ink)]">EXEMPLO DEMONSTRATIVO</span>}
        {l.featured && <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full bg-[var(--green)] px-2 py-0.5 text-[10.5px] font-black text-white"><Star size={11}/> DESTAQUE</span>}
        {l.status!=="ativo" && <span className="absolute bottom-2.5 right-2.5 rounded-full bg-red-700 px-2 py-0.5 text-[10.5px] font-black uppercase text-white">{l.status}</span>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[16px] font-black leading-snug text-[var(--green2)] [overflow-wrap:anywhere]">{l.title}</h3>
        <p className="mt-1 shrink-0 text-[13px] leading-relaxed text-[#3d4a42] [overflow-wrap:anywhere]">{l.desc}</p>
        <p className="mt-2 flex shrink-0 items-center gap-1 text-[13px] font-bold text-[var(--muted)]"><MapPin size={14} className="shrink-0 text-[var(--orange)]"/>{l.city} - {l.uf}</p>
        <p className="font-black2 mt-1 text-[17px] text-[var(--orange)]">{l.price>0?brl(l.price)+(l.deal==="Aluguel"?"/mês":l.deal==="Temporada"?"/diária":""):"Consulte"}</p>
        {(l.beds||l.area) && <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[12px] font-bold text-[var(--green)]">
          {l.beds&&<span className="flex items-center gap-1"><BedDouble size={14}/>{l.beds}</span>}
          {l.baths&&<span className="flex items-center gap-1"><Bath size={14}/>{l.baths}</span>}
          {l.garage&&<span className="flex items-center gap-1"><Car size={14}/>{l.garage}</span>}
          {l.area&&<span className="flex items-center gap-1"><Ruler size={14}/>{l.area}</span>}
        </div>}
        <div className="mt-auto flex gap-2 pt-3.5">
          <button onClick={()=>setDetail(l)} className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--green)] px-2 py-2.5 text-[13px] font-black text-white hover:bg-[var(--green2)]"><Eye size={15}/>Ver detalhes</button>
          <a href={waLink(`Olá, Mônica Divulga! Tenho interesse no anúncio "${l.title}" (${l.city}/${l.uf})${l.example?" — sei que é um exemplo demonstrativo":""}. Pode me passar mais informações?`)} target="_blank" rel="noopener"
            aria-label={`Falar no WhatsApp sobre ${l.title}`} className="grid w-11 place-items-center rounded-lg bg-[#1faa55] text-white hover:bg-[#178a44]"><MessageCircle size={18}/></a>
        </div>
      </div>
    </article>);
  };

  const socialIcons = (size=20)=>(
    <span className="flex gap-2">
      <a aria-label="Instagram da Mônica Divulga" href={waLink("Olá! Vim pelo site e quero o Instagram da Mônica Divulga.")} target="_blank" rel="noopener" className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white shadow"><Instagram size={size}/></a>
      <a aria-label="Facebook da Mônica Divulga" href={waLink("Olá! Vim pelo site e quero o Facebook da Mônica Divulga.")} target="_blank" rel="noopener" className="grid h-11 w-11 place-items-center rounded-full bg-[#1877f2] text-white shadow"><Facebook size={size}/></a>
      <a aria-label="TikTok da Mônica Divulga" href={waLink("Olá! Vim pelo site e quero o TikTok da Mônica Divulga.")} target="_blank" rel="noopener" className="grid h-11 w-11 place-items-center rounded-xl bg-black text-white shadow ring-1 ring-white/40"><Music2 size={size}/></a>
      <a aria-label="YouTube da Mônica Divulga" href={waLink("Olá! Vim pelo site e quero o YouTube da Mônica Divulga.")} target="_blank" rel="noopener" className="grid h-11 w-11 place-items-center rounded-xl bg-[#ff0000] text-white shadow"><Youtube size={size}/></a>
    </span>
  );

  return (
  <div data-safe-area-inset-root className="min-h-screen overflow-x-clip bg-[#fffdf7]" style={{boxSizing:"border-box",paddingTop:"var(--safe-area-inset-top)"}}>
    {header}

    {view==="admin" ? (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <button onClick={()=>setView("home")} className="mb-4 rounded-full bg-[var(--green)] px-4 py-2 text-sm font-black text-white">← Voltar ao site</button>
      <h1 className="font-black2 text-[clamp(1.6rem,5vw,2.6rem)] text-[var(--green2)]">Área da Mônica — Painel</h1>
      <p className="mt-2 max-w-3xl text-[14.5px] text-[var(--muted)]">Gerencie anúncios, solicitações, preços e o calendário de publicações. Este painel é compartilhado por quem tem o link do site — para uso comercial definitivo, conecte autenticação real, banco de dados e armazenamento de arquivos (ex.: Supabase), e-mail transacional e WhatsApp Business API com credenciais fora do código público. Nenhuma postagem automática é prometida aqui: o calendário apenas registra o planejamento.</p>
      {loadErr && <p className="mt-3 rounded-2xl bg-amber-100 px-4 py-3 text-sm font-bold text-amber-900">Backend indisponível nesta prévia ({loadErr}). Os exemplos continuam visíveis no site; salvamentos funcionarão na versão publicada.</p>}
      {adminMsg && <p className="mt-3 rounded-2xl bg-emerald-100 px-4 py-3 text-sm font-bold text-emerald-900">{adminMsg}</p>}

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[["Anúncios salvos",saved.length],["Solicitações",requests.length],["Pendentes",requests.filter(r=>r.value.status!=="concluído").length],["Marcações no calendário",marks.length]].map(([l,n])=>(
          <div key={l as string} className="rounded-3xl bg-[var(--green2)] p-5 text-white shadow-lg"><p className="font-black2 text-3xl text-[var(--gold)]">{n}</p><p className="mt-1 text-[13px] font-bold">{l}</p></div>
        ))}
      </div>

      <section className="mt-8 rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-7">
        <div className="flex flex-wrap items-center gap-3"><h2 className="font-black2 text-xl text-[var(--green2)]">Anúncios</h2>
          <button onClick={()=>setDraft({...blank})} className="ml-auto flex items-center gap-1 rounded-full bg-[var(--orange)] px-4 py-2 text-sm font-black text-white"><Plus size={16}/> Novo anúncio</button></div>
        {draft && <div className="mt-5 grid gap-4 rounded-2xl bg-[var(--cream)] p-4 sm:grid-cols-2">
          <Field label="Título"><input className={inp} value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value})}/></Field>
          <Field label="Cidade"><input className={inp} value={draft.city} onChange={e=>setDraft({...draft,city:e.target.value})}/></Field>
          <Field label="Categoria"><select className={inp} value={draft.category} onChange={e=>setDraft({...draft,category:e.target.value})}><option>Imóveis</option><option>Comércio Local</option><option>Eventos</option></select></Field>
          <Field label="Negócio"><select className={inp} value={draft.deal} onChange={e=>setDraft({...draft,deal:e.target.value})}><option>Venda</option><option>Aluguel</option><option>Temporada</option><option>Divulgação</option><option>Evento</option></select></Field>
          <Field label="Tipo"><input className={inp} value={draft.type} onChange={e=>setDraft({...draft,type:e.target.value})} placeholder="Casa, Terreno, Restaurante…"/></Field>
          <Field label="Estado"><select className={inp} value={draft.uf} onChange={e=>setDraft({...draft,uf:e.target.value})}>{UFS.map(u=><option key={u}>{u}</option>)}</select></Field>
          <Field label="Preço (R$, 0 = consulte)"><input type="number" className={inp} value={draft.price||""} onChange={e=>setDraft({...draft,price:Number(e.target.value)})}/></Field>
          <Field label="Foto (imagem do acervo do site)"><select className={inp} value={draft.img} onChange={e=>setDraft({...draft,img:e.target.value})}>{[...Object.keys(PHOTOS),...Object.keys(CROPS).filter(k=>k!=="retrato")].map(k=><option key={k} value={k}>{IMG_LABELS[k]}</option>)}</select></Field>
          <Field label="Quartos / Banheiros / Vagas / Área"><div className="grid grid-cols-4 gap-2">
            <input className={inp} placeholder="Qtos" value={draft.beds||""} onChange={e=>setDraft({...draft,beds:e.target.value})}/>
            <input className={inp} placeholder="Banh" value={draft.baths||""} onChange={e=>setDraft({...draft,baths:e.target.value})}/>
            <input className={inp} placeholder="Vagas" value={draft.garage||""} onChange={e=>setDraft({...draft,garage:e.target.value})}/>
            <input className={inp} placeholder="Área" value={draft.area||""} onChange={e=>setDraft({...draft,area:e.target.value})}/></div></Field>
          <Field label="Características"><input className={inp} value={draft.features} onChange={e=>setDraft({...draft,features:e.target.value})}/></Field>
          <Field label="Descrição" span><textarea rows={3} className={inp} value={draft.desc} onChange={e=>setDraft({...draft,desc:e.target.value})}/></Field>
          <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={draft.featured} onChange={e=>setDraft({...draft,featured:e.target.checked})}/> Destaque</label>
          <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={draft.example} onChange={e=>setDraft({...draft,example:e.target.checked})}/> Exemplo demonstrativo</label>
          <div className="flex gap-2 sm:col-span-2">
            <button onClick={saveDraft} className="rounded-full bg-[var(--orange)] px-5 py-2.5 font-black text-white">Salvar anúncio</button>
            <button onClick={()=>setDraft(null)} className="rounded-full border-2 border-[var(--line)] px-5 py-2.5 font-black">Cancelar</button>
          </div>
        </div>}
        <div className="mt-5 space-y-3">
          {saved.length===0 && <p className="text-sm text-[var(--muted)]">Nenhum anúncio salvo ainda — o site mostra os 9 exemplos demonstrativos. Crie o primeiro anúncio real acima.</p>}
          {saved.map(r=>(
            <div key={r.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--line)] p-3">
              <Crop k={r.value.img} className="h-14 w-20 shrink-0 rounded-xl"/>
              <div className="min-w-[180px] flex-1"><p className="font-black text-[var(--green2)] [overflow-wrap:anywhere]">{r.value.title}</p>
              <p className="text-[13px] text-[var(--muted)]">{r.value.category} · {r.value.city}/{r.value.uf} · {brl(r.value.price||0)} · {r.value.status} {r.value.active===false?"· desativado":""}</p></div>
              <div className="flex flex-wrap gap-1.5 text-[12px] font-black">
                <button onClick={()=>setDraft({id:r.id,...r.value})} className="flex items-center gap-1 rounded-full bg-[var(--green)] px-3 py-1.5 text-white"><Pencil size={13}/>Editar</button>
                <button onClick={()=>patchListing(r,{featured:!r.value.featured})} className="rounded-full bg-[var(--gold)] px-3 py-1.5">{r.value.featured?"Tirar destaque":"Destacar"}</button>
                <button onClick={()=>patchListing(r,{active:r.value.active===false})} className="rounded-full bg-slate-200 px-3 py-1.5">{r.value.active===false?"Ativar":"Desativar"}</button>
                <button onClick={()=>patchListing(r,{status:r.value.status==="vendido"?"ativo":"vendido"})} className="rounded-full bg-red-100 px-3 py-1.5 text-red-800">{r.value.status==="vendido"?"Reativar":"Vendido"}</button>
                <button onClick={()=>patchListing(r,{status:r.value.status==="alugado"?"ativo":"alugado"})} className="rounded-full bg-red-100 px-3 py-1.5 text-red-800">{r.value.status==="alugado"?"Reativar":"Alugado"}</button>
                <button onClick={()=>removeRec("listings",r.id)} className="flex items-center gap-1 rounded-full bg-red-700 px-3 py-1.5 text-white"><Trash2 size={13}/>Excluir</button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl bg-[var(--cream)] p-4">
          <h3 className="font-black text-[var(--green2)]">Preços dos planos (R$/mês)</h3>
          <div className="mt-3 flex flex-wrap items-end gap-3">
            <Field label={`Essencial (atual ${brl(prices.essencial)})`}><input type="number" className={inp} value={priceDraft.essencial} onChange={e=>setPriceDraft({...priceDraft,essencial:e.target.value})}/></Field>
            <Field label={`Premium (atual ${brl(prices.premium)})`}><input type="number" className={inp} value={priceDraft.premium} onChange={e=>setPriceDraft({...priceDraft,premium:e.target.value})}/></Field>
            <button onClick={savePrices} className="rounded-full bg-[var(--orange)] px-5 py-2.5 font-black text-white">Salvar preços</button>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <Portrait className="h-20 w-20"/>
            <p className="text-[13.5px] text-[var(--muted)]">Fotografia original da Mônica, recorte circular do banner oficial — rosto sem alteração. As 6 artes originais estão integradas no portfólio.</p>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-7">
        <h2 className="font-black2 text-xl text-[var(--green2)]">Solicitações recebidas</h2>
        <div className="mt-4 space-y-3">
          {requests.length===0 && <p className="text-sm text-[var(--muted)]">Nenhuma solicitação ainda. Elas aparecem aqui quando alguém envia o formulário “Envie seu Anúncio”.</p>}
          {requests.map(r=>(
            <div key={r.id} className="rounded-2xl border border-[var(--line)] p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--ink)] px-2.5 py-1 text-[11px] font-black text-[var(--gold)]">{r.value.code}</span>
                <span className="font-black text-[var(--green2)] [overflow-wrap:anywhere]">{r.value.name}</span>
                <span className="text-[13px] font-bold text-[var(--orange)]">{r.value.intent}</span>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-black ${r.value.status==="concluído"?"bg-emerald-100 text-emerald-800":"bg-amber-100 text-amber-800"}`}>{(r.value.status||"pendente").toUpperCase()}</span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#3d4a42] [overflow-wrap:anywhere]">
                {r.value.city}/{r.value.uf}{r.value.region?` · ${r.value.region}`:""} · WhatsApp {r.value.whats} · {r.value.email} · Plano: {r.value.plan||"—"}
                {r.value.title?` · ${r.value.title}`:""}{r.value.kind?` · ${r.value.kind}`:""}{r.value.price?` · ${r.value.price}`:""}
                {r.value.desc?` — ${r.value.desc}`:""}{r.value.photos?` · Fotos a enviar pelo WhatsApp: ${r.value.photos}`:""}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-[12.5px] font-black">
                <a className="rounded-full bg-[#1faa55] px-3 py-1.5 text-white" target="_blank" rel="noopener" href={waLink(`Olá, ${r.value.name}! Aqui é a Mônica Divulga sobre sua solicitação ${r.value.code} (${r.value.intent}).`)}>Chamar no WhatsApp</a>
                <button onClick={async()=>{try{await api("records.replace",{collection:"requests",id:r.id,value:{...r.value,status:r.value.status==="concluído"?"pendente":"concluído"}});await reload();}catch(e:any){setAdminMsg("Erro: "+e.message);}}}
                  className="rounded-full bg-[var(--green)] px-3 py-1.5 text-white">{r.value.status==="concluído"?"Reabrir":"Marcar concluído"}</button>
                <button onClick={()=>removeRec("requests",r.id)} className="rounded-full bg-red-700 px-3 py-1.5 text-white">Excluir</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-3xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-7">
        <h2 className="font-black2 text-xl text-[var(--green2)]">Calendário de publicações</h2>
        <p className="mt-1 text-[13.5px] text-[var(--muted)]">Registre publicações e Stories por cliente. As 7 artes se alternam ao longo da semana; o mês segue o calendário real.</p>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <Field label="Cliente"><input className={inp} value={calClient} onChange={e=>setCalClient(e.target.value)} placeholder="Nome do cliente" list="cal-clients"/>
            <datalist id="cal-clients">{calClients.map(c=><option key={c} value={c}/>)}</datalist></Field>
          <Field label="Marcar como"><select className={inp} value={calKind} onChange={e=>setCalKind(e.target.value)}><option value="publicação">Publicação do dia</option><option value="story">Story</option></select></Field>
          <div className="flex items-center gap-2">
            <button aria-label="Mês anterior" onClick={()=>{const d=new Date(calYear,calMonth-1,1);setCalMonth(d.getMonth());setCalYear(d.getFullYear());}} className="rounded-full bg-[var(--green)] px-3 py-2 font-black text-white">←</button>
            <span className="min-w-[150px] text-center font-black capitalize text-[var(--green2)]">{new Date(calYear,calMonth,1).toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}</span>
            <button aria-label="Próximo mês" onClick={()=>{const d=new Date(calYear,calMonth+1,1);setCalMonth(d.getMonth());setCalYear(d.getFullYear());}} className="rounded-full bg-[var(--green)] px-3 py-2 font-black text-white">→</button>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-[11px] font-black text-[var(--muted)]">{["DOM","SEG","TER","QUA","QUI","SEX","SÁB"].map(d=><span key={d}>{d}</span>)}</div>
        <div className="mt-1.5 grid grid-cols-7 gap-1.5">
          {Array.from({length:firstDow}).map((_,i)=><span key={"e"+i}/>)}
          {Array.from({length:daysInMonth}).map((_,i)=>{
            const day=i+1; const date=`${calYear}-${String(calMonth+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
            const dayMarks=marks.filter(m=>m.value.date===date);
            const mine=dayMarks.some(m=>m.value.client===calClient.trim()&&m.value.kind===calKind);
            return <button key={day} onClick={()=>toggleMark(day)} className={`min-h-[52px] rounded-xl border-2 p-1 text-left align-top ${mine?"border-[var(--orange)] bg-orange-50":"border-[var(--line)] bg-white hover:border-[var(--gold)]"}`}>
              <span className="text-[13px] font-black text-[var(--green2)]">{day}</span>
              {dayMarks.slice(0,2).map(m=><span key={m.id} className={`mt-0.5 block truncate rounded px-1 text-[9.5px] font-black ${m.value.kind==="story"?"bg-[var(--gold)] text-[var(--ink)]":"bg-[var(--green)] text-white"}`}>{m.value.kind==="story"?"◉ ":"📣 "}{m.value.client}</span>)}
              {dayMarks.length>2&&<span className="text-[9.5px] font-bold text-[var(--muted)]">+{dayMarks.length-2}</span>}
            </button>;
          })}
        </div>
        <p className="mt-3 text-[12.5px] text-[var(--muted)]">Clique num dia para marcar/remover a {calKind} do cliente selecionado. Verde = publicação · Dourado = story.</p>
      </section>
    </main>
    ) : (
    <main>
      {/* 2 HERO capa final */}
<section id="inicio"><img src="./assets/capa-monica.png" alt="Mônica Divulga" style={{width:"100%",display:"block"}}/></section>
{/* 3 CATEGORIAS — fotos recortadas da própria referência */}
      <section className="bg-white px-3 py-4 sm:px-5 lg:px-[2.6%] lg:py-5">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5 lg:gap-4">
          {[
            {name:"Terrenos",sub:"(Venda e Compra)",crop:{x:3.4,y:81.7,w:17.1,h:9.5},alt:"Terreno gramado com pin vermelho e tracejado branco",icon:MapPin,fn:()=>goCat("Imóveis","Terreno")},
            {name:"Casas",sub:"(Venda e Aluguel)",crop:{x:22.4,y:81.6,w:16.2,h:9.6},alt:"Casa com telha laranja e gramado",icon:Home,fn:()=>goCat("Imóveis","Casa")},
            {name:"Apartamentos",sub:"(Venda e Aluguel)",crop:{x:41.2,y:81.6,w:16,h:9.6},alt:"Prédio de apartamentos bege",icon:Building2,fn:()=>goCat("Imóveis","Apartamento")},
            {name:"Aluguéis",sub:"(Temporada ou Longo Prazo)",crop:{x:59.9,y:81.6,w:16.2,h:9.6},alt:"Chave com chaveiro de casa amarela sobre madeira",icon:CalendarDays,fn:()=>goCat("Imóveis","Todos","Aluguel")},
            {name:"Comércio Local",sub:"(Divulgação de Negócios)",crop:{x:78.6,y:81.6,w:16.5,h:9.6},alt:"Comércio com toldo laranja listrado",icon:Store,fn:()=>goCat("Comércio Local")},
          ].map((c:any,i:number)=>(
            <button key={c.name} onClick={c.fn} aria-label={`Ver anúncios de ${c.name}`}
              className={`overflow-hidden rounded-2xl bg-[#04301f] text-left shadow-lg ring-1 ring-[#c99700] transition hover:-translate-y-1 ${i===4?"col-span-2 lg:col-span-1":""}`}>
              <RefCrop {...c.crop} alt={c.alt} className="relative w-full"/>
              <span className="flex items-center gap-1 px-2.5 py-2.5 lg:px-3 lg:py-[.8vw]">
                <c.icon className="h-7 w-7 shrink-0 text-[#ffb800] lg:h-[2vw] lg:w-[2vw]"/>
                <span className="min-w-0 flex-1 text-center leading-tight">
                  <span className="block text-[14.5px] font-extrabold text-white [overflow-wrap:anywhere] sm:text-[16px] lg:text-[1.18vw]">{c.name}</span>
                  <span className="block text-[10.5px] font-semibold text-emerald-50/90 sm:text-[11.5px] lg:whitespace-nowrap lg:text-[.8vw]">{c.sub}</span>
                </span>
                <span aria-hidden className="hidden w-7 shrink-0 lg:block lg:w-[2vw]"/>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 4 ANÚNCIOS */}
      <section id="anuncios" className="mx-auto max-w-7xl px-4 py-12">
        <SectionTitle sub="Terrenos, casas, apartamentos, comércio local e eventos em todo o Nordeste. Anúncios com selo dourado são exemplos demonstrativos, não ofertas reais.">Anúncios em Destaque</SectionTitle>
        <div className="rounded-3xl bg-[var(--cream)] p-4 ring-1 ring-[var(--line)]">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className="relative sm:col-span-2"><Search size={18} className="absolute left-3 top-3 text-[var(--muted)]"/>
              <input className={`${inp} pl-10`} placeholder="Buscar por nome, cidade, tipo…" value={q} onChange={e=>setQ(e.target.value)}/></label>
            <select aria-label="Categoria" className={inp} value={fCat} onChange={e=>setFCat(e.target.value)}><option>Todas</option><option>Imóveis</option><option>Comércio Local</option><option>Eventos</option></select>
            <select aria-label="Venda ou aluguel" className={inp} value={fDeal} onChange={e=>setFDeal(e.target.value)}><option>Todos</option><option>Venda</option><option>Aluguel</option><option>Temporada</option><option>Divulgação</option><option>Evento</option></select>
            <select aria-label="Tipo" className={inp} value={fType} onChange={e=>setFType(e.target.value)}><option>Todos</option>{types.map(t=><option key={t}>{t}</option>)}</select>
            <select aria-label="Estado" className={inp} value={fUf} onChange={e=>setFUf(e.target.value)}><option>Todos</option>{UFS.map(u=><option key={u} value={u}>{u} — {UF_NAMES[u]}</option>)}</select>
            <select aria-label="Cidade" className={inp} value={fCity} onChange={e=>setFCity(e.target.value)}><option>Todas</option>{cities.map(c=><option key={c}>{c}</option>)}</select>
            <select aria-label="Faixa de preço" className={inp} value={fPrice} onChange={e=>setFPrice(e.target.value)}><option>Todas</option><option>Até R$ 1.000</option><option>R$ 1.000 – R$ 100 mil</option><option>R$ 100 mil – R$ 400 mil</option><option>Acima de R$ 400 mil</option></select>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-black text-[var(--green2)]">{filtered.length} anúncio(s) encontrado(s)</span>
            <button onClick={()=>{setQ("");setFCat("Todas");setFDeal("Todos");setFType("Todos");setFUf("Todos");setFCity("Todas");setFPrice("Todas");}} className="rounded-full bg-[var(--green)] px-3.5 py-1.5 text-[12.5px] font-black text-white">Limpar filtros</button>
          </div>
        </div>
        {filtered.length===0
          ? <p className="py-14 text-center font-bold text-[var(--muted)]">Nenhum anúncio com esses filtros. <button className="text-[var(--orange)] underline" onClick={()=>go("anunciar")}>Anuncie o seu aqui!</button></p>
          : <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{filtered.map(listingCard)}</div>}
      </section>

      {/* 5 FAIXA REDES SOCIAIS */}
      <section className="mx-auto max-w-7xl px-4 pb-14">
        <div className="relative overflow-hidden rounded-[2rem] bg-[var(--green2)] px-6 py-8 shadow-xl sm:px-10">
          <span className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--orange)]/25 blur-2xl"/>
          <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:text-left">
            <span className="relative shrink-0">
              <span className="grid h-24 w-24 place-items-center rounded-full bg-[var(--yellow)] text-[var(--green2)] shadow-2xl"><Megaphone size={46}/></span>
              <span className="absolute -bottom-2 -right-3 grid h-11 w-11 place-items-center rounded-2xl bg-white text-[var(--green2)] shadow-lg ring-2 ring-[var(--yellow)]"><MessageCircle size={22}/></span>
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-black2 text-[clamp(1.4rem,4vw,2.1rem)] leading-tight text-white">Divulgamos nas <span className="text-[var(--yellow)]">redes sociais!</span></h2>
              <p className="mt-2 max-w-xl text-[15px] font-semibold leading-relaxed text-emerald-50/95">Criamos anúncios, artes profissionais e vídeos do seu imóvel ou negócio e publicamos todos os dias — uma vez por dia, alternando sete artes durante a semana.</p>
            </div>
            <div className="shrink-0">{socialIcons(22)}</div>
          </div>
        </div>
      </section>

      {/* 6 PLANOS */}
      <section id="planos" className="bg-[var(--cream)] py-14">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle sub="SEU ANÚNCIO NO AR TODOS OS DIAS! Uma publicação por dia, durante todo o período mensal contratado — seguindo o calendário real do mês.">Planos de Divulgação</SectionTitle>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {[
              {name:"PLANO ESSENCIAL",price:prices.essencial,items:ESSENCIAL,premium:false},
              {name:"PLANO PREMIUM",price:prices.premium,items:PREMIUM,premium:true},
            ].map(p=>(
              <article key={p.name} className={`relative flex flex-col overflow-hidden rounded-[1.8rem] shadow-2xl ${p.premium?"bg-gradient-to-br from-[#ff8a1e] to-[#e04e00] text-white ring-4 ring-[var(--gold)]":"bg-[var(--green2)] text-white"}`}>
                {p.premium && <span className="absolute right-5 top-5 flex items-center gap-1 rounded-full bg-[var(--yellow)] px-3 py-1 text-[11.5px] font-black text-[var(--ink)]"><Star size={13}/> MAIS COMPLETO</span>}
                <div className="p-6 pb-0 sm:p-8 sm:pb-0">
                  <h3 className={`font-black2 text-[21px] ${p.premium?"text-white":"text-[var(--yellow)]"}`}>{p.name}</h3>
                  <p className="mt-2"><span className="font-black2 text-[44px] leading-none">{brl(p.price)}</span><span className="font-black">/mês</span></p>
                  <p className="mt-1 text-[13.5px] font-bold text-white/90">Publicação diária, 1x por dia · 7 artes alternando na semana</p>
                </div>
                <ul className="mt-5 flex-1 space-y-2 px-6 sm:px-8">
                  {p.items.map(it=><li key={it} className="flex gap-2 text-[14.5px] font-semibold leading-snug"><Check size={18} className={`mt-0.5 shrink-0 ${p.premium?"text-[var(--yellow)]":"text-[var(--gold)]"}`}/>{it}</li>)}
                </ul>
                <div className="flex flex-wrap gap-2 p-6 sm:p-8">
                  <a href={waLink(`Olá, Mônica Divulga! Quero contratar o ${p.name} (${brl(p.price)}/mês). Pode me passar os próximos passos?`)} target="_blank" rel="noopener" className={`rounded-full px-5 py-3 font-black shadow-lg ${p.premium?"bg-[var(--green2)] text-white hover:bg-[var(--green)]":"bg-[var(--orange)] text-white hover:bg-[var(--orange2)]"}`}>Contratar plano</a>
                  <button onClick={()=>{setF("plan",`${p.name} — ${brl(p.price)}/mês`);go("anunciar");}} className="rounded-full px-5 py-3 font-black text-white ring-2 ring-white/60 hover:bg-white/10">Preencher formulário</button>
                </div>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-6 grid max-w-5xl gap-3 text-[13.5px] font-semibold text-[#3d4a42] md:grid-cols-3">
            <p className="rounded-2xl bg-white p-4 ring-1 ring-[var(--line)]">🗓️ A programação acompanha o calendário real — nem todo mês tem 30 dias, e seu anúncio acompanha cada um deles.</p>
            <p className="rounded-2xl bg-white p-4 ring-1 ring-[var(--line)]">🎨 As 7 artes são diferentes, alternadas na semana e adaptadas a cada rede. Os vídeos seguem a quantidade de cada plano.</p>
            <p className="rounded-2xl bg-white p-4 ring-1 ring-[var(--line)]">📌 Não prometemos quantidade garantida de vendas, clientes ou visualizações. Publicidade patrocinada não está incluída, salvo contratação separada.</p>
          </div>

          <h3 className="font-black2 mt-12 text-center text-[20px] text-[var(--green2)]">Serviços adicionais opcionais</h3>
          <div className="mx-auto mt-4 grid max-w-5xl gap-5 md:grid-cols-2">
            <article className="overflow-hidden rounded-[1.6rem] bg-white shadow-xl ring-1 ring-black/5">
              <RefCrop x={3.4} y={81.7} w={17.1} h={9.5} alt="Terreno gramado com pin de localização" className="relative h-40 w-full"/>
              <div className="p-5"><p className="font-black2 flex items-center gap-2 text-[16px] text-[var(--green2)]"><Video className="text-[var(--orange)]"/> DRONE — FOTO E FILMAGEM AÉREA</p>
              <p className="font-black2 mt-1 text-[26px] text-[var(--orange)]">R$ 750 <span className="text-[13px] text-[var(--muted)]">pagamento único</span></p>
              <p className="mt-1 text-[14px] font-semibold text-[#3d4a42]">Imagens aéreas que valorizam a localização e mostram melhor imóveis, terrenos, comércios e a região.</p>
              <a href={waLink("Olá, Mônica Divulga! Quero saber sobre o serviço de drone (R$ 750) e a disponibilidade na minha região.")} target="_blank" rel="noopener" className="mt-3 inline-block rounded-full bg-[var(--green)] px-4 py-2 text-[13px] font-black text-white">Consultar disponibilidade</a></div>
            </article>
            <article className="overflow-hidden rounded-[1.6rem] bg-white shadow-xl ring-1 ring-black/5">
              <RefCrop x={22.4} y={81.6} w={16.2} h={9.6} alt="Casa com telha laranja e gramado" className="relative h-40 w-full"/>
              <div className="p-5"><p className="font-black2 flex items-center gap-2 text-[16px] text-[var(--green2)]"><Camera className="text-[var(--orange)]"/> VISITA E CAPTAÇÃO NO LOCAL</p>
              <p className="font-black2 mt-1 text-[26px] text-[var(--orange)]">+ R$ 100 <span className="text-[13px] text-[var(--muted)]">taxa de deslocamento</span></p>
              <p className="mt-1 text-[14px] font-semibold text-[#3d4a42]">Para quem não tem fotografias adequadas: captação presencial das imagens do imóvel ou negócio.</p>
              <a href={waLink("Olá, Mônica Divulga! Quero saber sobre a visita para captação de fotos (+R$ 100) e a disponibilidade na minha região.")} target="_blank" rel="noopener" className="mt-3 inline-block rounded-full bg-[var(--green)] px-4 py-2 text-[13px] font-black text-white">Consultar disponibilidade</a></div>
            </article>
          </div>
          <p className="mx-auto mt-4 max-w-5xl rounded-2xl bg-[var(--gold)] px-4 py-3 text-center text-[13.5px] font-bold text-[var(--ink)]">⚠️ Os serviços presenciais dependem da localização do cliente e da disponibilidade de atendimento próprio ou de profissional parceiro. Consulte a disponibilidade para sua região antes da contratação.</p>
        </div>
      </section>

      {/* 7 PORTFÓLIO */}
      <section id="portfolio" className="mx-auto max-w-7xl px-4 py-14">
        <SectionTitle sub="As artes originais da Mônica Divulga, exibidas integralmente. Toque para ampliar — o seu anúncio é criado sob medida, neste mesmo padrão.">Veja como seu negócio pode aparecer!</SectionTitle>
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {["Todos","Imóveis","Lojas","Comércio","Eventos"].map(g=>(
            <button key={g} onClick={()=>setPFilter(g)} className={`rounded-full px-4 py-2 text-[13px] font-black ${pFilter===g?"bg-[var(--orange)] text-white shadow":"bg-white text-[var(--green2)] ring-1 ring-[var(--line)]"}`}>{g==="Comércio"?"Comércio local":g}</button>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map(p=>(
            <button key={p.name} onClick={()=>setLightbox(p)} className="group overflow-hidden rounded-3xl bg-[var(--ink)] text-left shadow-xl ring-2 ring-[var(--yellow)] transition hover:-translate-y-1">
              <img src={p.img} alt={`Arte original Mônica Divulga — ${p.name}`} className="aspect-[4/5] w-full bg-[var(--ink)] object-contain"/>
              <span className="flex items-center justify-between gap-2 bg-[var(--green2)] px-4 py-3">
                <span className="font-black2 text-[14.5px] leading-tight text-white">{p.name.toUpperCase()}</span>
                <span className="shrink-0 rounded-full bg-[var(--orange)] px-2.5 py-1 text-[10.5px] font-black text-white">{p.group.toUpperCase()}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 8 COMO FUNCIONA */}
      <section id="como-funciona" className="bg-[var(--cream)] py-14">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle>Como Funciona</SectionTitle>
          <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-start">
            {[
              {icon:ClipboardList,t:"Cadastro",d:"Você informa seus dados e o tipo de anúncio que deseja fazer."},
              {icon:Images,t:"Envio de fotos e vídeos",d:"Envie fotografias, vídeos e informações do imóvel, produto, estabelecimento ou evento."},
              {icon:SearchCheck,t:"Análise e proposta",d:"A Mônica analisa o material e apresenta os pacotes e serviços disponíveis."},
              {icon:FileCheck2,t:"Formalização",d:"Você escolhe o pacote, confirma as condições e a autorização de divulgação, e realiza o pagamento conforme acordado."},
              {icon:Rocket,t:"Divulgação",d:"A equipe cria as artes, prepara os conteúdos e inicia a programação das publicações."},
            ].map((s,i,arr)=>(
              <div key={s.t} className="flex flex-col items-center gap-3 lg:flex-1 lg:flex-row lg:items-start">
                <article className="w-full rounded-3xl bg-white p-5 text-center shadow-lg ring-1 ring-black/5">
                  <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--green2)] text-[var(--yellow)]">
                    <s.icon size={30}/>
                    <span className="font-black2 absolute -right-1.5 -top-1.5 grid h-7 w-7 place-items-center rounded-full bg-[var(--orange)] text-[13px] text-white ring-2 ring-white">{i+1}</span>
                  </span>
                  <h3 className="font-black2 mt-3 text-[15px] leading-tight text-[var(--green2)]">{s.t.toUpperCase()}</h3>
                  <p className="mt-1.5 text-[13px] font-semibold leading-relaxed text-[#3d4a42]">{s.d}</p>
                </article>
                {i<arr.length-1 && <ArrowRight size={26} className="shrink-0 rotate-90 text-[var(--orange)] lg:mt-12 lg:rotate-0"/>}
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <button onClick={()=>go("anunciar")} className="rounded-full bg-[var(--orange)] px-6 py-3.5 font-black text-white shadow-xl hover:bg-[var(--orange2)]">COMEÇAR AGORA — É A ETAPA 1 📣</button>
          </div>
        </div>
      </section>

      {/* 9 FORMULÁRIO */}
      <section id="anunciar" className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-black/5 lg:grid-cols-[.85fr_1.15fr]">
          <div className="relative bg-[var(--green2)] p-7 text-white sm:p-10">
            <span className="absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-[var(--orange)]/25 blur-2xl"/>
            <div className="relative">
              <Portrait className="h-24 w-24"/>
              <h2 className="font-black2 mt-5 text-[clamp(1.7rem,4.5vw,2.5rem)] leading-tight">Envie seu<br/><span className="text-[var(--yellow)]">Anúncio</span> 📣</h2>
              <p className="mt-3 max-w-sm text-[15px] font-semibold leading-relaxed text-emerald-50/95">Preencha o formulário ao lado, escolha o que você quer divulgar e envie. A Mônica analisa suas informações e entra em contato pelo WhatsApp com as opções de divulgação.</p>
              <ul className="mt-6 space-y-2.5 text-[14px] font-bold">
                {["Atendimento em todo o Nordeste","7 artes alternando durante a semana","Publicação diária, uma vez por dia","Sem visita presencial obrigatória"].map(t=>(
                  <li key={t} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-[var(--yellow)]"/>{t}</li>
                ))}
              </ul>
              <a href={waLink("Olá, Mônica Divulga! Quero divulgar meu imóvel ou negócio.")} target="_blank" rel="noopener" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1faa55] px-5 py-3 font-black text-white shadow-xl ring-2 ring-[var(--yellow)]"><MessageCircle size={19}/> (71) 98668-6914</a>
            </div>
          </div>

          <div className="bg-white p-5 sm:p-8">
            <p className="text-[13px] font-black tracking-wide text-[var(--green2)]">O QUE VOCÊ QUER FAZER?</p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {INTENTS.map(it=>(
                <button key={it} onClick={()=>{setIntent(it);setSent(null);}} className={`rounded-xl px-2 py-3 text-[13px] font-black leading-tight shadow-sm ${intent===it?"bg-[var(--orange)] text-white":"bg-[var(--cream)] text-[var(--green2)] ring-1 ring-[var(--line)]"}`}>{INTENT_LABELS[it]}</button>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Nome completo *"><input className={inp} value={form.name||""} onChange={e=>setF("name",e.target.value)} placeholder="Seu nome"/></Field>
              <Field label="WhatsApp com DDD *"><input className={inp} inputMode="tel" value={form.whats||""} onChange={e=>setF("whats",e.target.value)} placeholder="(71) 99999-9999"/></Field>
              <Field label="E-mail *"><input className={inp} type="email" value={form.email||""} onChange={e=>setF("email",e.target.value)} placeholder="voce@email.com"/></Field>
              <Field label="Plano de interesse"><select className={inp} value={form.plan} onChange={e=>setF("plan",e.target.value)}>
                <option>Ainda não sei</option><option>{`PLANO ESSENCIAL — ${brl(prices.essencial)}/mês`}</option><option>{`PLANO PREMIUM — ${brl(prices.premium)}/mês`}</option><option>Só anúncio no site</option><option>Drone / visita presencial</option></select></Field>
              <Field label="Cidade *"><input className={inp} value={form.city||""} onChange={e=>setF("city",e.target.value)}/></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Estado *"><select className={inp} value={form.uf} onChange={e=>setF("uf",e.target.value)}>{UFS.map(u=><option key={u} value={u}>{u}</option>)}</select></Field>
                <Field label="Região / bairro"><input className={inp} value={form.region||""} onChange={e=>setF("region",e.target.value)}/></Field>
              </div>
            </div>

            <h3 className="font-black2 mt-7 text-[15px] text-[var(--green2)]">{isSell?"SOBRE O IMÓVEL":isSeek?"O QUE VOCÊ PROCURA":isBiz?"SOBRE SEU COMÉRCIO":"SOBRE O EVENTO"}</h3>
            <div className="mt-3.5 grid gap-4 sm:grid-cols-2">
              {isSell && <>
                <Field label="Tipo de imóvel"><select className={inp} value={form.kind||"Casa"} onChange={e=>setF("kind",e.target.value)}><option>Casa</option><option>Terreno</option><option>Apartamento</option><option>Temporada</option><option>Comercial</option><option>Sítio/Chácara</option></select></Field>
                <Field label="Nome ou título do anúncio"><input className={inp} value={form.title||""} onChange={e=>setF("title",e.target.value)} placeholder="Ex.: Casa com piscina perto da praia"/></Field>
                <Field label="Localização"><input className={inp} value={form.location||""} onChange={e=>setF("location",e.target.value)}/></Field>
                <Field label="Endereço ou referência"><input className={inp} value={form.address||""} onChange={e=>setF("address",e.target.value)}/></Field>
                <Field label={form.kind==="Terreno"?"Dimensão do terreno":"Área construída / do terreno"}><input className={inp} value={form.area||""} onChange={e=>setF("area",e.target.value)} placeholder="Ex.: 360 m²"/></Field>
                {form.kind!=="Terreno" && <>
                  <Field label="Quartos"><input className={inp} inputMode="numeric" value={form.beds||""} onChange={e=>setF("beds",e.target.value)}/></Field>
                  <Field label="Banheiros"><input className={inp} inputMode="numeric" value={form.baths||""} onChange={e=>setF("baths",e.target.value)}/></Field>
                  <Field label="Vagas de garagem"><input className={inp} inputMode="numeric" value={form.garage||""} onChange={e=>setF("garage",e.target.value)}/></Field>
                </>}
                <Field label="Características do imóvel"><input className={inp} value={form.features||""} onChange={e=>setF("features",e.target.value)} placeholder="Piscina, varanda, mobiliado…"/></Field>
                <Field label={intent==="QUERO VENDER"?"Valor pretendido":"Valor do aluguel pretendido"}><input className={inp} value={form.price||""} onChange={e=>setF("price",e.target.value)} placeholder="R$"/></Field>
              </>}
              {isSeek && <>
                <Field label="Tipo de imóvel desejado"><select className={inp} value={form.kind||"Casa"} onChange={e=>setF("kind",e.target.value)}><option>Casa</option><option>Terreno</option><option>Apartamento</option><option>Temporada</option><option>Comercial</option></select></Field>
                <Field label="Cidade e região desejadas"><input className={inp} value={form.location||""} onChange={e=>setF("location",e.target.value)}/></Field>
                <Field label="Faixa de preço"><input className={inp} value={form.price||""} onChange={e=>setF("price",e.target.value)} placeholder="Ex.: até R$ 300 mil"/></Field>
                <Field label="Quantidade de quartos"><input className={inp} inputMode="numeric" value={form.beds||""} onChange={e=>setF("beds",e.target.value)}/></Field>
                <Field label="Características desejadas" span><input className={inp} value={form.features||""} onChange={e=>setF("features",e.target.value)} placeholder="Perto da praia, com garagem…"/></Field>
                <p className="text-[13px] font-semibold text-[var(--muted)] sm:col-span-2">Sua solicitação vai para análise da Mônica, que entra em contato se houver algo no seu perfil — sem garantia de oferta disponível.</p>
              </>}
              {isBiz && <>
                <Field label="Nome do estabelecimento"><input className={inp} value={form.title||""} onChange={e=>setF("title",e.target.value)}/></Field>
                <Field label="Segmento comercial"><select className={inp} value={form.segment||"Restaurante"} onChange={e=>setF("segment",e.target.value)}>
                  {["Supermercado","Minimercado/mercadinho","Restaurante","Pizzaria","Lanchonete","Pastelaria","Cafeteria","Acarajé e comidas típicas","Loja de roupas","Sapataria","Loja de produtos variados","Prestador de serviços","Outro"].map(s=><option key={s}>{s}</option>)}</select></Field>
                <Field label="Endereço e localização"><input className={inp} value={form.location||""} onChange={e=>setF("location",e.target.value)}/></Field>
                <Field label="Horários de funcionamento"><input className={inp} value={form.when||""} onChange={e=>setF("when",e.target.value)} placeholder="Ex.: seg a sáb, 8h–18h"/></Field>
                <Field label="Produtos ou serviços oferecidos" span><input className={inp} value={form.features||""} onChange={e=>setF("features",e.target.value)}/></Field>
                <Field label="Redes sociais (@ do Instagram etc.)"><input className={inp} value={form.social||""} onChange={e=>setF("social",e.target.value)}/></Field>
              </>}
              {isEvent && <>
                <Field label="Nome do evento"><input className={inp} value={form.title||""} onChange={e=>setF("title",e.target.value)}/></Field>
                <Field label="Categoria"><select className={inp} value={form.segment||"Show"} onChange={e=>setF("segment",e.target.value)}>
                  {["Show/concerto","Festa privada","Evento cultural","Festival gastronômico","Feira/exposição","Evento esportivo","Festa popular","Outro"].map(s=><option key={s}>{s}</option>)}</select></Field>
                <Field label="Data e horário"><input className={inp} value={form.when||""} onChange={e=>setF("when",e.target.value)} placeholder="Ex.: 20/12, às 19h"/></Field>
                <Field label="Localização"><input className={inp} value={form.location||""} onChange={e=>setF("location",e.target.value)}/></Field>
                <Field label="Ingresso / entrada"><input className={inp} value={form.social||""} onChange={e=>setF("social",e.target.value)} placeholder="Gratuito, R$ 40, onde comprar…"/></Field>
                <Field label="Contato do organizador"><input className={inp} value={form.features||""} onChange={e=>setF("features",e.target.value)}/></Field>
              </>}
              <div className="sm:col-span-2">
                <Field label="Descrição">
                  <textarea rows={3} maxLength={600} className={inp} value={form.desc||""} onChange={e=>setF("desc",e.target.value)} placeholder="Conte os detalhes que vão valorizar seu anúncio…"/>
                </Field>
                <p className="mt-1 text-right text-[11.5px] font-bold text-[var(--muted)]">{(form.desc||"").length}/600</p>
              </div>
            </div>

            <div className="mt-2 rounded-2xl border-2 border-dashed border-[var(--gold)] bg-[var(--cream)] p-5 text-center">
              <Camera className="mx-auto text-[var(--orange)]" size={30}/>
              <p className="font-black2 mt-2 text-[14.5px] text-[var(--green2)]">FOTOS E VÍDEOS DO SEU ANÚNCIO</p>
              <p className="mx-auto mt-1.5 max-w-md text-[13.5px] font-semibold leading-relaxed text-[#3d4a42]">Separe até <b>10 fotografias</b> e os vídeos que tiver — reais, de boa qualidade e com autorização de utilização. O envio de arquivos pelo site ainda não está disponível: ao enviar o formulário, você recebe um código e um botão para mandar o resumo + as fotos e vídeos direto no WhatsApp da Mônica, sem perder nenhum arquivo.</p>
              <div className="mx-auto mt-3 max-w-xs text-left">
                <Field label="Quantas fotos/vídeos você vai enviar?"><input className={inp} value={form.photos||""} onChange={e=>setF("photos",e.target.value)} placeholder="Ex.: 8 fotos e 1 vídeo"/></Field>
              </div>
            </div>

            <label className="mt-5 flex items-start gap-2.5 text-[13.5px] font-semibold text-[#3d4a42]">
              <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0" checked={consent} onChange={e=>setConsent(e.target.checked)}/>
              Autorizo a Mônica Divulga a usar as informações e imagens que eu enviar para divulgação, e o tratamento dos meus dados conforme a LGPD e a Política de Privacidade.
            </label>
            {formErr && <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-800 ring-1 ring-red-200">{formErr}</p>}
            <button onClick={submitForm} disabled={sending} className="font-black2 mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--orange)] px-6 py-4 text-[15px] text-white shadow-xl hover:bg-[var(--orange2)] disabled:opacity-60">
              <Send size={18}/> {sending?"ENVIANDO…":"Enviar Anúncio"}
            </button>

            {sent && (
              <div className={`mt-5 rounded-3xl p-5 ring-1 ${sent.ok?"bg-emerald-50 ring-emerald-200":"bg-amber-50 ring-amber-200"}`}>
                {sent.ok ? <>
                  <p className="font-black2 flex items-center gap-2 text-[16px] text-emerald-900"><BadgeCheck/> SOLICITAÇÃO RECEBIDA COM SUCESSO!</p>
                  <p className="mt-1.5 text-[14px] font-semibold text-emerald-900/90">A Mônica Divulga recebeu suas informações e entrará em contato para apresentar as opções de divulgação. Seu código é <b>{sent.code}</b>.</p>
                </> : <>
                  <p className="font-black2 text-[16px] text-amber-900">Quase lá — código {sent.code}</p>
                  <p className="mt-1.5 text-[14px] font-semibold text-amber-900/90">Não conseguimos salvar no sistema agora ({sent.error}). Envie o resumo completo pelo WhatsApp abaixo para não perder nada.</p>
                </>}
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={waLink(summary(sent.code))} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full bg-[#1faa55] px-5 py-3 text-[13.5px] font-black text-white"><MessageCircle size={17}/> ENVIAR RESUMO + FOTOS NO WHATSAPP</a>
                  <a href={`mailto:?subject=${encodeURIComponent("Mônica Divulga — "+intent+" "+sent.code)}&body=${encodeURIComponent(summary(sent.code))}`} className="rounded-full bg-[var(--green)] px-5 py-3 text-[13.5px] font-black text-white">Enviar por e-mail</a>
                </div>
                <p className="mt-3 text-[12px] font-semibold text-[var(--muted)]">O resumo é aberto no seu WhatsApp/e-mail para você confirmar o envio — sem disparo automático.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 10 RODAPÉ */}
      <footer id="contato" className="bg-[var(--green2)] pt-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-9 px-4 pb-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="flex items-center gap-2.5"><Portrait className="h-12 w-12"/>
              <span className="font-black2 text-[18px] leading-tight">Mônica <span className="text-[var(--yellow)]">Divulga</span>
              <span className="block font-sans text-[10px] font-bold tracking-wide text-emerald-100/80">IMÓVEIS · COMÉRCIO · EVENTOS</span></span></p>
            <p className="mt-3 text-[13.5px] font-semibold leading-relaxed text-emerald-100/85">Divulgação profissional de imóveis e negócios locais, com artes, vídeos e publicação diária nas redes sociais.</p>
            <p className="mt-3 inline-block rounded-full bg-[var(--orange)] px-3 py-1 text-[11.5px] font-black">📍 ATENDIMENTO EM TODO O NORDESTE</p>
          </div>
          <div className="text-[13.5px] font-bold">
            <p className="font-black2 text-[13px] text-[var(--yellow)]">NAVEGAÇÃO</p>
            <div className="mt-3 grid gap-2">
              <button className="text-left hover:text-[var(--yellow)]" onClick={()=>go("inicio")}>Início</button>
              <button className="text-left hover:text-[var(--yellow)]" onClick={()=>goCat("Imóveis")}>Imóveis</button>
              <button className="text-left hover:text-[var(--yellow)]" onClick={()=>goCat("Comércio Local")}>Comércio Local</button>
              <button className="text-left hover:text-[var(--yellow)]" onClick={()=>goCat("Eventos")}>Eventos</button>
              <button className="text-left hover:text-[var(--yellow)]" onClick={()=>go("planos")}>Planos de Divulgação</button>
              <button className="text-left hover:text-[var(--yellow)]" onClick={()=>go("portfolio")}>Exemplos de Trabalhos</button>
              <button className="text-left hover:text-[var(--yellow)]" onClick={()=>go("como-funciona")}>Como Funciona</button>
            </div>
          </div>
          <div>
            <p className="font-black2 text-[13px] text-[var(--yellow)]">FALE COM A MÔNICA</p>
            <a href={waLink("Olá, Mônica Divulga! Quero informações sobre divulgação.")} target="_blank" rel="noopener" className="mt-3 flex items-center gap-2 font-black2 text-[19px] text-white hover:text-[var(--yellow)]"><Phone size={20} className="text-[#25d366]"/> (71) 98668-6914</a>
            <p className="mt-2 flex items-start gap-1.5 text-[13px] font-semibold leading-relaxed text-emerald-100/85"><MapPin size={15} className="mt-0.5 shrink-0 text-[var(--gold)]"/>Bahia, Sergipe, Alagoas, Pernambuco, Paraíba, Rio Grande do Norte, Ceará, Piauí e Maranhão — contrate de qualquer cidade e envie tudo digitalmente.</p>
            <p className="mt-3 flex items-center gap-1.5 text-[12.5px] font-semibold text-emerald-100/70"><Clock size={14}/> Divulgação diária, uma publicação por dia no período contratado.</p>
          </div>
          <div>
            <p className="font-black2 text-[13px] text-[var(--yellow)]">SIGA A MÔNICA DIVULGA</p>
            <div className="mt-3">{socialIcons(20)}</div>
            <div className="mt-5 grid gap-2 text-[13.5px] font-bold">
              <button className="text-left hover:text-[var(--yellow)]" onClick={()=>setLegal("privacidade")}>Política de privacidade</button>
              <button className="text-left hover:text-[var(--yellow)]" onClick={()=>setLegal("termos")}>Termos de utilização</button>
              <button className="text-left hover:text-[var(--yellow)]" onClick={()=>setLegal("dados")}>Tratamento de dados (LGPD)</button>
              <button className="text-left text-emerald-200/70 hover:text-[var(--yellow)]" onClick={()=>{setView("admin");window.scrollTo({top:0});}}>Área da Mônica</button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-4">
          <p className="mx-auto max-w-7xl px-4 text-center text-[12px] font-semibold text-emerald-100/55">© {new Date().getFullYear()} Mônica Divulga · Atendimento em todo o Nordeste · Anúncios com selo de exemplo são demonstrativos e fictícios.</p>
        </div>
      </footer>
    </main>
    )}

    <a href={waLink("Olá, Mônica Divulga! Quero anunciar / saber mais.")} target="_blank" rel="noopener" aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1faa55] text-white shadow-2xl ring-4 ring-white/70 hover:scale-105"><MessageCircle size={27}/></a>

    {detail && (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]" onClick={()=>setDetail(null)}>
        <div className="flex min-h-full items-center justify-center">
          <article className="w-full max-w-3xl overflow-hidden rounded-[1.8rem] bg-white shadow-2xl" onClick={e=>e.stopPropagation()}>
            <div className="relative">
              <Crop k={detail.img} className="h-64 w-full sm:h-80"/>
              <button aria-label="Fechar" onClick={()=>setDetail(null)} className="absolute right-3 top-3 rounded-full bg-[var(--ink)]/80 p-2 text-white"><X size={20}/></button>
              {detail.example && <span className="absolute bottom-3 left-3 rounded-full bg-[var(--gold)] px-3 py-1 text-[11px] font-black text-[var(--ink)]">EXEMPLO DEMONSTRATIVO — NÃO É OFERTA REAL</span>}
            </div>
            {!PHOTOS[detail.img] && <div className="grid grid-cols-3 gap-2 px-5 pt-4">
              {["20% 30%","50% 55%","80% 75%"].map((p,i)=><Crop key={i} k={detail.img} pos={p} className="h-20 w-full rounded-xl"/>)}
            </div>}
            <div className="p-5 sm:p-7">
              <p className="text-[12px] font-black tracking-widest text-[var(--orange)]">{detail.category.toUpperCase()} · {detail.type.toUpperCase()} · {detail.deal.toUpperCase()}</p>
              <h2 className="font-black2 mt-1 text-[24px] leading-tight text-[var(--green2)] [overflow-wrap:anywhere]">{detail.title}</h2>
              <p className="mt-1 flex items-center gap-1 font-bold text-[var(--muted)]"><MapPin size={16} className="text-[var(--orange)]"/>{detail.city} · {detail.uf} — {UF_NAMES[detail.uf]}</p>
              <p className="font-black2 mt-2 text-[28px] text-[var(--orange)]">{detail.price>0?brl(detail.price)+(detail.deal==="Aluguel"?"/mês":detail.deal==="Temporada"?"/diária":""):"Consulte o valor"}</p>
              <p className="mt-3 leading-relaxed text-[#3d4a42]">{detail.desc}</p>
              {detail.features && <p className="mt-3 rounded-2xl bg-[var(--cream)] px-4 py-3 text-[14px] font-bold text-[var(--green2)]">Características: {detail.features}</p>}
              {(detail.beds||detail.area) && <div className="mt-3 flex flex-wrap gap-4 font-bold text-[var(--green)]">
                {detail.beds&&<span className="flex items-center gap-1"><BedDouble size={17}/>{detail.beds} quartos</span>}
                {detail.baths&&<span className="flex items-center gap-1"><Bath size={17}/>{detail.baths} banheiros</span>}
                {detail.garage&&<span className="flex items-center gap-1"><Car size={17}/>{detail.garage} vagas</span>}
                {detail.area&&<span className="flex items-center gap-1"><Ruler size={17}/>{detail.area}</span>}
              </div>}
              <p className="mt-3 text-[13px] font-semibold text-[var(--muted)]">Informações fornecidas pelo anunciante. Confirme detalhes, disponibilidade e condições diretamente no contato.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={waLink(`Olá, Mônica Divulga! Tenho interesse em "${detail.title}" (${detail.city}/${detail.uf}).`)} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full bg-[#1faa55] px-5 py-3 font-black text-white"><MessageCircle size={18}/> Falar no WhatsApp</a>
                <button onClick={()=>{setDetail(null);go("anunciar");}} className="rounded-full bg-[var(--orange)] px-5 py-3 font-black text-white">Quero anunciar o meu</button>
              </div>
            </div>
          </article>
        </div>
      </div>
    )}

    {lightbox && (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]" onClick={()=>setLightbox(null)}>
        <div className="flex min-h-full items-center justify-center">
          <div className="w-full max-w-lg" onClick={e=>e.stopPropagation()}>
            <div className="relative overflow-hidden rounded-[1.8rem] shadow-2xl">
              <img src={lightbox.img} alt={`Arte original Mônica Divulga — ${lightbox.name}`} className="max-h-[calc(100dvh-var(--safe-area-inset-top)-10rem)] w-full bg-[var(--ink)] object-contain"/>
              <button aria-label="Fechar" onClick={()=>setLightbox(null)} className="absolute right-3 top-3 rounded-full bg-[var(--ink)]/80 p-2 text-white"><X size={20}/></button>
            </div>
            <p className="mt-3 text-center text-[13px] font-bold text-white/85">Arte original da Mônica Divulga — {lightbox.name}.</p>
            <button onClick={()=>{setLightbox(null);go("anunciar");}} className="mx-auto mt-3 block rounded-full bg-[var(--orange)] px-6 py-3 font-black text-white">Quero um anúncio assim</button>
          </div>
        </div>
      </div>
    )}

    {legal && (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]" onClick={()=>setLegal(null)}>
        <div className="flex min-h-full items-center justify-center">
          <article className="w-full max-w-2xl rounded-[1.8rem] bg-white p-6 shadow-2xl sm:p-8" onClick={e=>e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-black2 flex items-center gap-2 text-[20px] text-[var(--green2)]"><ShieldCheck className="shrink-0 text-[var(--orange)]"/>{legal==="privacidade"?"Política de privacidade":legal==="termos"?"Termos de utilização":"Tratamento de dados (LGPD)"}</h2>
              <button aria-label="Fechar" onClick={()=>setLegal(null)} className="rounded-full bg-[var(--cream)] p-2"><X size={19}/></button>
            </div>
            <div className="mt-4 space-y-3 text-[14.5px] font-medium leading-relaxed text-[#3d4a42]">
              {legal==="privacidade" && <>
                <p>Coletamos apenas os dados que você envia no formulário (nome, WhatsApp, e-mail, cidade e informações do anúncio) para analisar sua solicitação e entrar em contato sobre os serviços de divulgação.</p>
                <p>Não vendemos seus dados. As informações do anúncio só são publicadas com a sua autorização, confirmada na formalização do serviço.</p>
                <p>Você pode pedir correção ou exclusão dos seus dados a qualquer momento pelo WhatsApp (71) 98668-6914.</p>
              </>}
              {legal==="termos" && <>
                <p>Os anúncios marcados como exemplo demonstrativo são fictícios e não constituem oferta real de venda, aluguel ou serviço.</p>
                <p>Os planos incluem uma publicação por dia no período mensal contratado, seguindo o calendário real, com 7 artes alternadas e vídeos na quantidade de cada plano. Não há garantia de vendas, clientes ou visualizações. Publicidade patrocinada não está incluída, salvo contratação separada.</p>
                <p>Serviços presenciais (drone e captação no local) dependem da localização e da disponibilidade regional. O anunciante é responsável pela veracidade das informações e pela autorização de uso das imagens enviadas.</p>
              </>}
              {legal==="dados" && <>
                <p>Tratamos seus dados com base no seu consentimento e para executar o serviço contratado, conforme a Lei Geral de Proteção de Dados (LGPD).</p>
                <p>Você tem direito de acessar, corrigir e solicitar a exclusão dos seus dados, bem como revogar o consentimento de divulgação. Para exercer esses direitos, fale pelo WhatsApp (71) 98668-6914.</p>
                <p>Guardamos os dados apenas pelo tempo necessário ao atendimento e às obrigações legais.</p>
              </>}
            </div>
          </article>
        </div>
      </div>
    )}
  </div>
  );
}
