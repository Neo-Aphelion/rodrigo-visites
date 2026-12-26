'use strict';
(()=>{
const $=sel=>document.querySelector(sel), root=$('#root'), modal=$('#modal'), S=window.Schedule;
const icons={
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4"/>',
  phone:'<path d="M7 3H5a2 2 0 0 0-2 2c.5 8.6 7.4 15.5 16 16a2 2 0 0 0 2-2v-3l-5-2-2.5 2a16 16 0 0 1-5.5-5.5L10 8 8 3z"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  home:'<path d="M3 11 12 3l9 8M5 9v12h5v-7h4v7h5V9"/>',
  check:'<path d="m5 12 5 5L20 6"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/>',
  dollar:'<circle cx="12" cy="12" r="10"/><path d="M15 8H10a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H9m3-10v2m0 8v2"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  close:'<path d="M5 5l14 14M5 19 19 5"/>',
  globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>',
  users:'<circle cx="10" cy="8" r="4"/><path d="M3 21v-2a6 6 0 0 1 6-5h2a6 6 0 0 1 6 5v2m0-17a4 4 0 0 1 0 8m2 3q3 1 3 5"/>',
  chat:'<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M7 9h10M7 13h6"/>',
  leaf:'<path d="M20 3c-2 4-11-1-15 6a7 7 0 0 0 10 10c6-3 6-11 5-16ZM3 22l13-12"/>',
  repeat:'<path d="M21 10a9 9 0 1 0-3 9M21 4v6h-6"/>',
  menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',
  heart:'<path d="M12 21 3.5 12.5A5.6 5.6 0 0 1 12 5a5.6 5.6 0 0 1 8.5 7.5Z"/><path d="M3 12h5l2-4 3 8 2-4h6"/>'
};
const icon=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icons[k]}</svg>`;
const logo=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" class="logo" aria-hidden="true"><path fill="#07594C" d="M4 32V19L19 8C35 -4 57 4 57 23Q57 39 40 44Q48 55 62 56C53 64 40 63 32 53L21 39Q46 35 46 23C46 13 35 9 25 16Z M5 61V37L17 28V48Q17 60 5 61Z"/><path fill="#DE802B" d="M21 34V25L30 18Q36 14 42 21Z"/></svg>`;
const lettering=`<svg xmlns="http://www.w3.org/2000/svg" width="174" height="50" viewBox="0 0 174 50" class="lettering" aria-hidden="true"><g fill="#103D37">
<path fill-rule="evenodd" d="M0 37.3V3H13.7C21.9 3 26.7 7.3 26.7 14.2Q26.7 22 19.2 24.6L28.2 37.3H24.5Q20.7 37.3 18.9 34.6L12.3 25.1H6.7V37.3ZM6.7 19.6H13.1Q20 19.6 20 14.2Q20 8.8 13.1 8.8H6.7Z"/>
<g transform="translate(29 0)"><path fill-rule="evenodd" d="M13 12C5.2 12 0 17.7 0 25C0 32.7 5.2 38 13 38C20.7 38 26 32.7 26 25C26 17.6 20.7 12 13 12ZM13 17.6C17 17.6 19.6 20.7 19.6 25C19.6 29.4 17 32.4 13 32.4C9 32.4 6.4 29.4 6.4 25C6.4 20.7 9 17.6 13 17.6Z"/></g>
<path fill-rule="evenodd" d="M77 1H83.4V37.3H77.5V34Q74.6 38 69.2 38C62.5 38 57.6 32.6 57.6 25C57.6 17.3 62.5 12 69.3 12Q74.3 12 77 15.5ZM70.8 17.6C66.8 17.6 64 20.7 64 25C64 29.4 66.8 32.4 70.8 32.4C74.8 32.4 77.5 29.4 77.5 25C77.5 20.7 74.8 17.6 70.8 17.6Z"/>
<path d="M89 37.3V12.7H95V17C96.7 13.8 99.2 12.1 103.9 12.1V18.6C98.2 18 95.4 20.6 95.4 26.6V37.3Z"/>
<path d="M107.5 12.7H113.9V37.3H107.5Z"/><circle cx="110.7" cy="4.8" r="3.8"/>
<path fill-rule="evenodd" d="M137.7 12.7H143.7V35.2Q143.7 48.8 130 48.8Q123 48.8 118.4 44.8L121.4 40.2Q125 43.3 130.1 43.3Q137.5 43.3 137.5 35.7V33Q134.4 36.7 129.7 36.7C122.8 36.7 117.9 31.4 117.9 24.3C117.9 17 123 12 129.8 12Q134.8 12 137.7 15.9ZM131 17.5C127 17.5 124.4 20.2 124.4 24.3C124.4 28.4 127 31.2 131 31.2C135 31.2 137.7 28.4 137.7 24.3C137.7 20.2 135 17.5 131 17.5Z"/>
<g transform="translate(147 0)"><path fill-rule="evenodd" d="M13 12C5.2 12 0 17.7 0 25C0 32.7 5.2 38 13 38C20.7 38 26 32.7 26 25C26 17.6 20.7 12 13 12ZM13 17.6C17 17.6 19.6 20.7 19.6 25C19.6 29.4 17 32.4 13 32.4C9 32.4 6.4 29.4 6.4 25C6.4 20.7 9 17.6 13 17.6Z"/></g></g></svg>`;
let en=false,view='home',ownerTab='day',day=S.days[0],last=null,draft=null,overlay=null,menu=false,calls=[],payments={},family={},noticeTimer;
const t=(fr,english)=>en?english:fr;
const areas=['Brossard','Longueuil','Saint-Lambert','Montréal'];
const money=n=>en?'$'+n:n+' $';
const service=k=>k==='first'?t('Première visite','First visit'):t('Visite de suivi','Follow-up');
const client=id=>S.clients.find(c=>c.id===Number(id));
const visit=id=>S.visits.find(v=>v.id===Number(id));
const pretty=(date,short=false)=>{
  const a=new Date(date+'T12:00:00').toLocaleDateString(en?'en-CA':'fr-CA',{weekday:short?'short':'long',month:short?'short':'long',day:'numeric'});
  return a[0].toUpperCase()+a.slice(1);
};
const hour=time=>{
  const [h,m]=time.split(':');
  return en?(+h%12||12)+':'+m+(+h<12?' am':' pm'):+h+' h'+(m==='00'?'':' '+m);
};
const btn=(action,label,cls='btn',ic='',attr='')=>`<button type="button" data-action="${action}" class="${cls}" ${attr}>${ic?icon(ic):''}${label}</button>`;
const opt=(v,txt,sel)=>`<option value="${v}" ${v===sel?'selected':''}>${txt}</option>`;
const field=(id,label,options)=>`<label class="field"><span>${label}</span><select id="${id}">${options}</select></label>`;
const choose=(k,txt,active)=>btn(k,txt,'pick'+(active?' chosen':''),active?'check':'',`aria-pressed="${active}"`);
const price=v=>S.price(v.service,v.area);
const lang=()=>btn('lang',en?'FR':'EN','lang', 'globe',`aria-label="${en?'Français':'English'}"`);
const profession=()=>t('Kinésiologue','Kinesiologist');
const signature=()=>`${logo}<span>${lettering}<small>${profession()}</small></span>`;
const brand=()=>`<button class="brand" aria-label="Rodrigo · ${profession()}" data-action="home">${signature()}</button>`;
function head(){
  const owner=view==='owner';
  const link=(id,fr,eng)=>btn('jump:'+id,t(fr,eng),'textnav');
  return `<a href="#content" class="skip">${t('Aller au contenu','Skip to content')}</a>
    <div class="demo"><div class="wrap bar">
      <span>${t('Démo','Demo')}<span class="wide"> · ${t('Données fictives','Sample data')}</span></span>
      <div class="switch">${btn('client',t('Vue client','Client view'),'sw','','aria-pressed="'+!owner+'"')}${btn('owner',t('Espace Rodrigo','Rodrigo’s day'),'sw','','aria-pressed="'+owner+'"')}</div>
    </div></div>
    <header><div class="wrap bar">${brand()}
    ${owner?`<div class="actions">${btn('reset',t('Réinitialiser','Reset demo'),'textnav','repeat')}${lang()}</div>`:`
      <nav id="nav" class="${menu?'shown':''}">${link('services','Services','Services')}${link('about','À propos','About')}${link('questions','Questions','FAQ')}${btn('contact','Contact','textnav')}</nav>
      <div class="actions">${lang()}${view==='home'?btn('book',t('Rendez-vous','Book a visit'),'btn compact topbook','calendar'):btn('home',t('Accueil','Home'),'textnav','home')}
      ${btn('menu','','iconbtn hamburger',menu?'close':'menu',`aria-label="Menu" aria-controls="nav" aria-expanded="${menu}"`)}</div>`}
    </div></header>`;
}
const hasClientVisit=()=>['pending','confirmed'].includes(visit(last)?.status);
const contactBtn=()=>btn('contact',t('Me joindre','Get in touch'),'link','phone');
const demoNote=()=>t('Démo seulement. Tarifs, secteurs et horaires fictifs. Aucun rendez-vous réel ni message envoyé.','Demo only. Sample prices, areas and times. No real bookings or messages.');
function home(){
 const questions=[
  [t('Que dois-je préparer pour la visite?','What should I have ready for my visit?'),t('J’apporte ma table de soins pliante et le matériel nécessaire. En général, il suffit de prévoir un peu d’espace pour bouger. Une chaise stable peut être utile pour certains exercices. Portez des vêtements confortables.','I bring my folding treatment table and all the equipment we’ll need. Usually, all you need is a little room to move. A sturdy chair can be helpful for some exercises. Wear comfortable clothes.')],
  [t('Est-ce que vous venez dans mon quartier?','Do you visit my area?'),t('Cette démo couvre Brossard, Longueuil, Saint-Lambert et Montréal. Pour une autre ville, demandez un rappel.','The demo covers Brossard, Longueuil, Saint-Lambert and Montréal. For other areas, request a callback.')],
  [t('Puis-je demander une visite pour un proche?','Can I request a visit for someone else?'),t('Oui, avec son accord. Choisissez sa ville, puis « Pour un proche ». Je vérifierai avec vous qui contacter avant la visite.','Yes, with their permission. Choose their town and then “For a relative”. We’ll check who to contact before the visit.')],
  [t('Comment savoir si ma visite est confirmée?','How will I know my visit is confirmed?'),t('La demande met une plage horaire de côté. Je vérifie le trajet, puis je confirme par téléphone ou par texto. Vous pouvez retirer votre demande ici.','The request holds a time for you. I check the route, then confirm by phone or text. You can withdraw your request here.')],
  [t('Comment déplacer ou annuler ma visite?','How can I change or cancel a visit?'),t('Ouvrez « Ma visite » pour choisir une autre heure ou annuler. Vous pouvez aussi demander un rappel.','Open “My visit” to choose a new time or cancel. You can also request a callback.')]
 ];
 const details=[
  ['pin',t('Rive-Sud et Montréal','South Shore & Montréal'),t('Visites à domicile','In-home visits')],
  ['clock',t('60 minutes','60 minutes'),t('Par séance individuelle','One-on-one sessions')],
  ['dollar',t('À partir de 105 $','From $105'),t('Déplacement inclus','Travel included')]
 ];
 return `<div class="wrap">
  ${hasClientVisit()?`<div class="callout">${btn('my',t('Ma visite','My visit')+' · '+pretty(visit(last).day)+' · '+hour(visit(last).time)+' · '+labels()[visit(last).status],'link','calendar')}</div>`:''}
  <section class="hero">
   <div class="intro">
     <div class="eyebrow">${icon('home')} ${t('Kinésiologie à domicile','In-home kinesiology')}</div>
     <h1>${t('Bougez mieux,','Move better,')}<br><em>${t('chez vous.','at home.')}</em></h1>
     <p>${t('Je suis Rodrigo, kinésiologue. Je vous aide à retrouver de l’aisance dans vos mouvements, de la marche quotidienne à la reprise du sport.','I’m Rodrigo, a kinesiologist. I’ll help you move with more confidence, from your daily walk to getting back into sport.')}</p>
     <div class="actions">${btn('book',hasClientVisit()?t('Gérer ma visite','Manage my visit'):t('Voir les disponibilités','See available times'),'btn','calendar')}${contactBtn()}</div>
   </div>
   <img class="art" fetchpriority="high" width="1536" height="1024" src="visite.png" alt="${t('Rodrigo, lunettes brunes sur le nez, et sa cliente lèvent chacun un bras vers le plafond.','Rodrigo, wearing brown glasses, and his client each reach one arm towards the ceiling.')}">
  </section>
  <div class="facts">${details.map(([i,h,p])=>`<div>${icon(i)}<div><strong>${h}</strong><span>${p}</span></div></div>`).join('')}</div>
  <section id="services" class="section">
   <div class="sectionhead"><h2>${t('Choisissez votre visite','Choose your visit')}</h2><p>${t('Tarifs de démonstration · Ajoutez 20 $ pour Montréal.','Sample rates · Add $20 for Montréal.')}</p></div>
   <div class="pair">${['first','follow'].map((v,i)=>`<article>
    <div class="articon">${icon(i?'leaf':'heart')}</div><h3>${service(v)}</h3>
    <p>${i?t('On reprend vos exercices ensemble, on fait le point sur vos progrès et on adapte le programme à votre semaine.','We practise your exercises, check your progress and adapt your plan to the week ahead.'):t('On parle de vos objectifs, on observe vos mouvements et on choisit ensemble quelques exercices à faire chez vous.','We talk about your goals, look at how you move and choose a few exercises that fit your space.')}</p>
    <div class="spread"><strong>60 min · ${money(S.price(v,areas[0]))}</strong>${btn('book:'+v,t('Choisir','Choose'),'btn outline compact','',`aria-label="${t('Choisir','Choose')} · ${service(v)}"`)}</div>
   </article>`).join('')}</div>
  </section>
 </div>
 <section id="about" class="bio"><div class="wrap split">
   <div><div class="eyebrow">${t('À propos de Rodrigo','About Rodrigo')}</div><h2>${t('À votre rythme, dans votre quotidien.','Your own pace, in your own space.')}</h2></div>
   <div><p>${t('Mon travail commence par une question. Quel geste aimeriez-vous retrouver? Monter les marches, jouer avec vos petits-enfants ou retourner sur le terrain?','My first question is simple. What would you like to get back to doing? Climbing the stairs, playing with your grandchildren or getting back on the pitch?')}</p>
   <p>${t('Formé en kinésiologie à l’Université de Sherbrooke, j’ai accompagné des sportifs amateurs et professionnels. Aujourd’hui, je viens chez vous avec mon matériel et j’adapte les exercices à votre espace.','I studied kinesiology at Université de Sherbrooke and have worked with amateur and professional athletes. Today I bring my equipment to your home and adapt the exercises to your space.')}</p>${contactBtn()}</div>
 </div></section>
 <section id="questions" class="wrap split section"><div><h2>${t('Questions fréquentes','Common questions')}</h2></div>
 <div>${questions.map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div></section>
 <footer><div class="wrap"><div class="spread">${brand()}<div class="actions">${contactBtn()}${btn('book',hasClientVisit()?t('Gérer ma visite','Manage my visit'):t('Voir les disponibilités','See available times'),'btn','calendar')}</div></div><p>${demoNote()}</p></div></footer>`;
}

const contactMethod=m=>m==='sms'?t('Texto','Text'):t('Téléphone','Phone');
const labels=()=>({pending:t('À confirmer','Pending'),confirmed:t('Confirmée','Confirmed'),cancelled:t('Annulée','Cancelled'),blocked:t('Indisponible','Unavailable'),done:t('À encaisser','Payment due'),paid:t('Payée','Paid')});
const sampleClient=area=>S.clients.find(c=>c.area===area);
function startBooking(service='first'){
 draft={step:1,area:areas[0],service,day:S.days[0],time:null,method:'phone',relative:false};
 view='book';
}
function summary(v){
 return `<div class="summary"><div>${icon('home')}<div><b>${service(v.service)}</b><small>${t('À domicile','At home')} · ${v.area}</small></div></div>
 ${v.time?`<div>${icon('calendar')}<div><b>${pretty(v.day)}</b><small>${hour(v.time)} · 60 min</small></div></div>`:''}
 <div>${icon('dollar')}<div><b>${money(price(v))}${v.time?'':' · 60 min'}</b><small>${v.area==='Montréal'?t('Dont 20 $ de déplacement','Includes $20 for travel'):t('Déplacement inclus','Travel included')}</small></div></div></div>`
}
function slots(d,act){
 const times=S.slots(d.day,d.area,d.ignore);
 return `<div class="timegrid">${times.map(time=>btn(act+':'+time.replace(':',''),hour(time),'time'+(d.time===time?' chosen':''),'','aria-pressed="'+(d.time===time)+'"')).join('')||`<p>${t('Aucune heure libre ce jour-là. Essayez une autre date.','No times left on this day. Try another date.')}</p>`}</div>`;
}
const fullDate=(id,d,dates=S.days)=>field(id,t('Date de la visite','Visit date'),dates.map(date=>opt(date,pretty(date,id==='editday'||matchMedia('(max-width: 410px)').matches),d)).join(''));
function booking(){
 const d=draft, n=d.step,c=sampleClient(d.area),other=d.area==='other';
 const title=[t('Votre visite à domicile','Your home visit'),t('Quand êtes-vous libre?','When are you free?'),t('Vérifiez votre demande','Review your request')][n-1];
 let form='';
 if(n===1){
   form=field('area',t('Ville de la visite','Town for this visit'),areas.map(a=>opt(a,a,d.area)).join('')+opt('other',t('Autre ville','Other town'),d.area));
   if(other)form+=`<p>${t('Votre ville ne figure pas dans la liste? Demandez un rappel pour vérifier si le déplacement est possible.','Is your town missing? Request a callback to check if a visit is possible.')}</p>${btn('contact',t('Demander un rappel','Request a callback'),'btn','phone')}`;
   else form+=`<fieldset><legend>${t('Type de visite','Type of visit')}</legend><div class="choices">${['first','follow'].map(k=>choose('service:'+k,`<span>${service(k)}<small>${k==='first'?t('Premier rendez-vous avec Rodrigo','New to Rodrigo'):t('Vous avez déjà eu une visite','You’ve already met Rodrigo')}</small></span><b>${money(S.price(k,d.area))}</b>`,d.service===k)).join('')}</div></fieldset>
    <p class="micro">${t('60 minutes à domicile. Le tarif inclut le déplacement.','60 minutes at your home, including travel in the price.')}</p>
    ${btn('step:2',t('Voir les heures disponibles','See available times'),'btn full','calendar')}`;
 }else if(n===2){
   const available=S.days.filter(date=>S.slots(date,d.area).length);
   if(!available.length){
     d.time=null;
     form=`<p role="status">${t('Aucune plage libre pour ce secteur. Je peux vous rappeler pour trouver un autre moment.','No openings in this area. I can call you to find another time.')}</p>${btn('contact',t('Demander un rappel','Request a callback'),'btn full','phone')}`;
   }else{
     if(!available.includes(d.day)){d.day=available[0];d.time=null}
     form=`<div class="mobile-summary micro">${service(d.service)} · ${d.area} · ${money(price(d))}</div>`+fullDate('date',d.day,available)+`<div class="days">${available.slice(0,3).map(date=>choose('date:'+S.days.indexOf(date),pretty(date,true),d.day===date)).join('')}</div>
     <fieldset><legend>${t('Heures disponibles','Available times')}</legend>${slots(d,'time')}</fieldset>
       <small>${t('Heure de Montréal. Chaque plage tient compte du trajet.','Montréal time. Each opening allows for travel.')}</small>`;
   }
 }else{
   form=`<div class="mobile-summary">${summary(d)}</div><fieldset><legend>${t('La visite est pour','The visit is for')}</legend><div class="chips">${choose('for:me',t('Moi','Me'),!d.relative)}${choose('for:relative',t('Un proche','A relative'),d.relative)}</div></fieldset>
   ${d.relative?`<p class="micro">${t('Assurez-vous d’avoir son accord avant de faire une demande en son nom.','Ask for their permission before requesting a visit on their behalf.')}</p>`:''}
   <div class="sample"><strong>${t('Coordonnées fictives','Sample contact')}</strong><p>${d.relative?t('Proche de ','Relative of '):''}${c.name} · ${c.phone}</p><p>${t('Adresse exacte à confirmer avec Rodrigo.','Rodrigo will check the exact address with you.')}</p></div>
   <fieldset><legend>${t('Comment vous répondre?','How should I reply?')}</legend><div class="chips">${['phone','sms'].map(m=>choose('method:'+m,contactMethod(m),m===d.method)).join('')}</div></fieldset>
   <p class="micro">${t('Rodrigo doit confirmer la visite après avoir vérifié le trajet.','Rodrigo needs to confirm your visit after checking the route.')}</p>
   ${btn('request',t('Demander cette visite','Request this visit'),'btn full','calendar')}`;
 }
 return `<div class="subwrap"><div class="bookgrid">
 <section class="panel form"><div class="spread">${btn(n===1?'home':'step:'+(n-1),t('Retour','Back'),'link small')}<strong class="micro">${t('Étape ','Step ')}${n}${t(' sur 3',' of 3')}</strong></div><div class="track"><i style="width:${n*100/3}%"></i></div>
 <h1>${title}</h1>${form}</section>
 <aside>${n>1?`<div class="desksummary"><h2>${t('Votre visite','Your visit')}</h2>${summary(d)}${btn('step:1',t('Modifier','Change visit'),'link small')}</div>`:`<h2>${t('Comment ça marche?','How does it work?')}</h2><p>${t('Choisissez votre ville et votre visite, puis une heure. Je vous répondrai pour confirmer le trajet et le rendez-vous.','Choose your town, visit and time. I’ll get in touch to confirm the route and the appointment.')}</p>`}
 <div class="assist">${contactBtn()}<small>${demoNote()}</small></div></aside></div></div>`;
}
function myVisit(){
 const v=visit(last);
 if(!v)return home();
 const waiting=v.status==='pending',ok=v.status==='confirmed',gone=v.status==='cancelled';
 const title=waiting?t('Demande reçue','Request received'):ok?t('Visite confirmée','Visit confirmed'):gone?t('Visite annulée','Visit cancelled'):t('Visite terminée','Visit completed');
 const desc=waiting?t('Votre visite est en attente. Rodrigo doit encore confirmer le trajet et l’heure.','Your visit is pending. Rodrigo still needs to confirm the route and time.'):ok?t('Rodrigo a confirmé le rendez-vous à votre domicile.','Rodrigo has confirmed your home visit.'):gone?t('Cette plage horaire a été libérée.','That time has been released.'):labels()[v.status];
 return `<section class="panel form receipt"><div class="articon">${icon(waiting?'clock':gone?'calendar':'check')}</div><h1>${title}</h1><p>${desc}</p>
 ${gone?'':summary(v)}
 ${waiting||ok?`<p>${t('Réponse souhaitée','Preferred reply')} · ${contactMethod(v.method)}<br>${client(v.clientId).phone}</p><div class="actions">${btn('move:'+v.id,t('Changer l’heure','Change time'),'btn outline compact')}${btn('cancel:'+v.id,waiting?t('Retirer la demande','Withdraw request'):t('Annuler la visite','Cancel visit'),'link small')}</div>`:btn('book',t('Nouvelle demande','New request'))}
 ${waiting?btn('owner',t('Voir la demande côté Rodrigo','See Rodrigo’s side'),'btn full'):btn('home',t('Retour à l’accueil','Back home'),'link')}<small>${demoNote()}</small></section>`;
}
const tabButton=(k,ic,label)=>btn('tab:'+k,label,'tab',ic,`aria-pressed="${ownerTab===k}"`);
const paymentLabels={cash:'Comptant',transfer:'Virement',card:'Carte'};
const paymentName=m=>t(paymentLabels[m],{cash:'Cash',transfer:'Transfer',card:'Card'}[m]);
const calendarDate=iso=>new Date(iso+'T12:00:00').toLocaleDateString(en?'en-CA':'fr-CA',{dateStyle:'medium'});
const sorted=list=>list.sort((a,b)=>(a.day+a.time).localeCompare(b.day+b.time));
function entry(v,showDay=false){
 const st=v.status,b=st==='blocked',c=client(v.clientId),pending=st==='pending',active=pending||st==='confirmed';
 const primary=(key,label)=>btn(key+':'+v.id,label,'btn compact');
 const secondary=(key,label)=>btn(key+':'+v.id,label,'link small');
 return `<article class="entry ${st}"><div class="when">${showDay?`<small>${pretty(v.day,true)}</small>`:''}${hour(v.time)}</div><div class="eventbody">
 <div class="spread"><b>${b?t('Temps personnel','Personal time'):c.name+' · '+v.area}</b><span class="status">${labels()[st]}</span></div>
 ${b?'':`<p>${service(v.service)} · ${money(price(v))} · ${payments[v.id]?paymentName(payments[v.id].method)+' · '+calendarDate(payments[v.id].day):contactMethod(v.method)}</p>`}
 ${active?`<small>${family[v.id]?t('Demande d’un proche · ','Family request · '):''}${c.phone} · ${t('Vérifier l’adresse et le trajet','Check address and route')}</small>`:''}
 <div class="actions">
 ${pending?primary('approve',t('Confirmer','Confirm')):st==='confirmed'?primary('finish',t('Terminer la visite','Complete visit')):st==='done'?primary('payment',t('Encaisser','Record payment')):st==='paid'?secondary('receipt',t('Voir le reçu','View receipt')):''}
 ${active?secondary('move',t('Déplacer','Move')):''}
 ${active||b?secondary('cancel',b?t('Libérer','Unblock'):pending?t('Refuser','Decline'):t('Annuler','Cancel')):''}
 </div></div></article>`;
}
function agenda(){
 const items=sorted(S.visits.filter(v=>v.day===day&&v.status!=='cancelled'));
 const pending=sorted(S.visits.filter(v=>v.status==='pending'&&v.day!==day));
 return `<div class="agenda"><div class="panel">
 <div class="spread">${fullDate('day',day)}${btn('block',t('Bloquer une heure','Block an hour'),'link small','clock')}</div>
 ${items.map(v=>entry(v)).join('')||`<p class="empty">${t('Aucune visite ce jour-là.','No visits on this day.')}</p>`}
 </div><aside><div class="asidebox"><h2>${t('À faire','To do')}</h2>
 ${calls.map(item=>`<div class="task"><b>${t('Rappeler','Call back')} · ${client(item).name}</b><p>${client(item).phone}</p>${btn('called:'+item,t('Rappel fait','Mark called'),'link small')}</div>`).join('')}
 ${!calls.length&&!pending.length&&!items.some(v=>v.status==='pending')?`<p>${t('Toutes les demandes ont été traitées.','All requests handled.')}</p>`:''}
 ${items.filter(v=>v.status==='pending').map(v=>`<p class="task">${t('Vérifier le trajet','Check route')} · ${hour(v.time)}<br>${v.area}</p>`).join('')}
 ${pending.map(v=>btn('show:'+v.day,pretty(v.day,true)+' · '+client(v.clientId).name,'link small')).join('')}</div>
 <div class="assist"><h3>${t('Trajets prévus','Travel allowances')}</h3><small>${t('30 minutes entre les visites, 60 minutes si vous changez de rive. Vérifiez les trajets avant et après chaque visite.','30 minutes between stops, 60 minutes when crossing the river. Check the trips before and after each visit.')}</small></div>
 </aside></div>`;
}
function directory(){
 return `<section class="panel"><label class="field"><span>${t('Chercher un client fictif','Find a demo client')}</span><input type="search" autocomplete="off" id="search" placeholder="${t('Nom ou numéro de téléphone','Name or phone number')}"></label>
 ${S.clients.map(c=>`<div class="directory-row spread" data-client="${c.id}"><div><b>${c.name} · ${c.area}</b><small>${c.phone}</small></div>${btn('add:'+c.id,t('Planifier','Schedule'),'btn outline compact','plus')}</div>`).join('')}<p id="nomatch" hidden>${t('Aucun résultat','No matches')}</p></section>`;
}
const completedVisits=()=>sorted(S.visits.filter(v=>v.status==='done'||v.status==='paid'));
function excelDate(iso){
 const [y,m,d]=iso.split('-').map(Number);
 return Date.UTC(y,m-1,d)/86400000+25569;
}
// Only the six input columns in Visites. All labels match the French workbook.
function excelRows(bills){
 return bills.map(v=>{
  const payment=v.status==='paid'?payments[v.id]:null;
  const code='DEMO-'+v.day.replaceAll('-','')+'-'+String(v.id).padStart(4,'0');
  return [code,excelDate(v.day),v.service==='first'?'Première':'Suivi',price(v),
   payment?excelDate(payment.day):'',payment?paymentLabels[payment.method]:''].join('\t');
 }).join('\n');
}
async function copyVisits(){
 const bills=completedVisits();
 if(!bills.length)return;
 openModal({type:'excel',years:[...new Set(bills.map(v=>v.day.slice(0,4)))].join(' / ')});
 const area=$('#excel-text'),status=$('#excel-status');
 area.value=excelRows(bills);
 try{
  await navigator.clipboard.writeText(area.value);
  status.textContent=t('Visites fictives copiées sans coordonnées.','Demo visits copied without contact details.');
 }catch{
  if(!modal.open||!area.isConnected)return;
  status.textContent=t('Copiez les lignes sélectionnées. Le modèle convertit les numéros en dates.','Copy the selected rows. The template converts the numbers to dates.');
  area.hidden=false;
  area.focus();
  area.select();
 }
}
function finances(){
 const bills=completedVisits();
 const total=state=>money(bills.filter(v=>v.status===state).reduce((n,v)=>n+price(v),0));
 return `<section class="panel"><h2>${t('Bilan des visites terminées','Completed visits')}</h2><p>${pretty(S.days[0],true)} – ${pretty(S.days.at(-1),true)} · ${t('Simulation en dollars canadiens','Simulation in Canadian dollars')}</p>
 <div class="totals">${[[t('Visites','Visits'),bills.length],[t('Encaissé','Collected'),total('paid')],[t('À encaisser','Due'),total('done')]].map(([k,n])=>`<div><small>${k}</small><strong>${n}</strong></div>`).join('')}</div>
 ${bills.length?`<div class="spread excel"><small>${t('Le total encaissé inclut les paiements reçus après cette période pour ces visites.','The total collected includes later payments for visits in this period.')}</small>${btn('excel',t('Copier pour Excel','Copy for Excel'),'btn outline compact','copy')}</div>`:''}
 ${bills.map(v=>entry(v,true)).join('')||`<div class="empty"><p>${t('Terminez une visite dans l’agenda pour voir le montant à encaisser.','Complete a visit in the schedule to see the amount due.')}</p>${btn('tab:day',t('Voir l’agenda','View schedule'),'link small')}</div>`}
 </section>`;
}
function owner(){
 return `<div class="wrap desk"><div class="spread"><h1>${t('Bonjour Rodrigo','Hello Rodrigo')}</h1>${btn('add',t('Ajouter une visite','Add a visit'),'btn','plus')}</div>
 <div class="tabs">${tabButton('day','calendar',t('Agenda','Schedule'))}${tabButton('clients','users','Clients')}${tabButton('money','dollar',t('Revenus','Revenue'))}</div>
 ${ownerTab==='day'?agenda():ownerTab==='clients'?directory():finances()}
 <p class="fine">${demoNote()} ${t('Actualiser la page réinitialise la démo.','Refreshing the page resets the demo.')}</p></div>`;
}

function dialog(){
 const o=overlay,v=visit(o.id),d=o.data;
 let title='',html='';
 const save=(key,name)=>btn(key,name,'btn full');
 if(o.type==='contact'){
  title=t('Joindre Rodrigo','Contact Rodrigo');
  html=`<p>${t('Vous préférez parler à Rodrigo ou votre ville ne figure pas dans la liste? Demandez un rappel.','Prefer to speak with Rodrigo or live outside the areas listed? Request a callback.')}</p>
  ${field('caller',t('Numéro de rappel fictif','Sample callback number'),S.clients.map(c=>opt(c.id,c.name+' · '+c.phone,o.caller)).join(''))}
  <small>${t('Simulation seulement. Aucun appel ni texto ne sera envoyé.','Demo only. No calls or texts will be sent.')}</small>${save('callback',t('Demander un rappel','Request a callback'))}`;
 }else if(o.type==='sent'){
  title=t('Demande de rappel ajoutée','Callback requested');
  html=`<p>${t('Le rappel apparaît dans l’agenda de démonstration de Rodrigo.','The callback appears in Rodrigo’s demo schedule.')}</p>${save('owner',t('Voir son agenda','View his schedule'))}${btn('close',t('Fermer','Close'),'link')}`;
 }else if(['add','block','move'].includes(o.type)){
  const block=o.type==='block',add=o.type==='add';
  title=block?t('Bloquer une heure','Block an hour'):add?t('Ajouter une visite','Add a visit'):t('Changer l’heure','Change time');
  if(add){
    html=`<p class="micro">${t('Pour une visite déjà convenue par téléphone ou texto.','For a visit already agreed by phone or text.')}</p>
    ${field('person',t('Client fictif','Demo client'),S.clients.map(c=>opt(c.id,c.name+' · '+c.area,d.clientId)).join('')+(S.clients.length<95?opt(0,t('Nouveau client fictif','New demo client'),d.clientId):''))}
    ${d.clientId===0?field('newarea',t('Ville de la visite','Town for this visit'),areas.map(a=>opt(a,a,d.area)).join(''))+'<small>'+t('Coordonnées fictives générées à la confirmation.','Sample contact details are created on confirmation.')+'</small>':''}
    <div class="minirow">${field('type',t('Visite','Visit'),['first','follow'].map(k=>opt(k,service(k),d.service)).join(''))}
    ${field('method',t('Contact','Contact'),['phone','sms'].map(m=>opt(m,contactMethod(m),d.method)).join(''))}</div>`;
  }else if(!block){
    html=`<p>${client(v.clientId).name} · ${v.area} · ${pretty(v.day,true)} · ${hour(v.time)}</p>`;
  }else html=`<p>${t('Cette heure sera indisponible pour les visites. Le lieu de référence est Brossard.','This hour will be unavailable for visits. Travel is based on Brossard.')}</p>`;
  html+=fullDate('editday',d.day)+`<fieldset><legend>${t('Choisir une heure','Choose a time')}</legend>${slots(d,'selectTime')}</fieldset>
    ${add?`<b>${money(price(d))} · 60 min · ${d.area}</b>`:''}
    ${o.type==='move'&&view==='my'?`<p class="sample"><strong>${t('En envoyant cette demande, vous libérez votre plage actuelle.','Submitting this request releases your current time.')}</strong> ${t('Rodrigo devra confirmer la nouvelle heure.','Rodrigo must confirm the new time.')}</p>`:''}
    ${btn('saveVisit',block?t('Bloquer','Block time'):add?t('Ajouter et confirmer','Add and confirm'):view==='my'?t('Demander cette heure','Request this time'):t('Enregistrer','Save'),'btn full','',(!d.time||(v&&v.time===d.time&&v.day===d.day))?'disabled':'')}`;
 }else if(o.type==='cancel'){
  const block=v.status==='blocked';
  title=block?t('Libérer cette heure?','Unblock this time?'):v.status==='pending'&&view==='owner'?t('Refuser cette demande?','Decline this request?'):v.status==='pending'?t('Retirer votre demande?','Withdraw your request?'):t('Annuler cette visite?','Cancel this visit?');
  html=`<p>${pretty(v.day)} · ${hour(v.time)} · ${v.area}</p>${save('release',t('Oui, libérer cette heure','Yes, release this time'))}${btn('close',t('Retour','Go back'),'link')}`;
 }else if(o.type==='payment'){
  title=t('Enregistrer le paiement','Record payment');
  const latest=new Date(Date.parse(v.day+'T00:00:00Z')+31*86400000).toISOString().slice(0,10);
  html=`<p>${client(v.clientId).name} · ${service(v.service)} · <b>${money(price(v))}</b></p>
   ${field('pay',t('Mode de paiement','Payment method'),Object.keys(paymentLabels).map(k=>opt(k,paymentName(k),o.pay)).join(''))}
   <label class="field"><span>${t('Date du paiement','Payment date')}</span>
   <input id="payment-day" type="date" required value="${v.day}" min="${v.day}" max="${latest}" aria-describedby="payment-range"></label>
   <small id="payment-range">${t('Dates possibles','Available dates')} · ${calendarDate(v.day)} – ${calendarDate(latest)}</small>
   <small>${t('Simulation. Aucune transaction réelle.','Simulation. No real transaction.')}</small>${save('paid',t('Marquer comme payée','Mark paid'))}`;
 }else if(o.type==='receipt'){
  title=t('Exemple de reçu','Sample receipt');
  const payment=payments[v.id];
  html=`<div role="img" aria-label="Rodrigo · ${profession()}" class="brand receipt-logo">${signature()}</div><p>${client(v.clientId).name}</p>${summary(v)}<b>${t('Paiement reçu','Payment received')} · ${calendarDate(payment.day)} · ${paymentName(payment.method)}</b><small>${t('Démonstration sans valeur fiscale ou pour les assurances.','Demo only. Invalid for tax or insurance purposes.')}</small>${save('close',t('Fermer','Close'))}`;
 }else if(o.type==='excel'){
  title=t('Copier pour Excel','Copy for Excel');
  html=`<p id="excel-status" role="status">${t('Copie en cours…','Copying…')}</p>
   <textarea id="excel-text" readonly hidden rows="3" wrap="off" aria-label="${t('Visites fictives à copier','Demo visits to copy')}" aria-describedby="excel-status"></textarea>
   <ol class="excel-steps">
   <li>${t('Ouvrez une nouvelle copie du modèle vierge.','Open a fresh copy of the blank template.')}</li>
   <li>${t('Collez les valeurs seulement à partir de','Paste values only starting at')} <b>Visites!A2</b>.</li>
   <li>${t('Dans <b>Bilan!C5</b>, indiquez l’année de la visite','In <b>Bilan!C5</b>, enter the visit year')} (${o.years}).</li>
   </ol>
   <small>${t('Chaque copie contient toutes les visites terminées. Remplacez le relevé précédent pour éviter les doublons.','Each copy includes all completed visits. Replace the previous snapshot to avoid duplicates.')}</small>
   ${save('close',t('Fermer','Close'))}`;
 }else if(o.type==='reset'){
  title=t('Recommencer la démo?','Restart the demo?');
  html=`<p>${t('Vous retrouverez les visites fictives de départ. Les changements de cette session seront effacés.','Restore the original fictional visits and clear changes made in this session.')}</p>${save('restart',t('Recommencer','Restart'))}${btn('close',t('Retour','Go back'),'link')}`;
 }
 modal.innerHTML=`<div class="form"><div class="spread"><h2 id="modal-title">${title}</h2>${btn('close','','iconbtn','close',`aria-label="${t('Fermer','Close')}"`)}</div>${html}</div>`;
 if(!modal.open)modal.showModal();
}
function openModal(o){overlay=o;dialog()}
function closeModal(){if(modal.open)modal.close();overlay=null}
function notify(txt){clearTimeout(noticeTimer);$('#notice').textContent=txt;noticeTimer=setTimeout(()=>$('#notice').textContent='',3000)}
function render(top=false,selector=''){
 const y=window.scrollY;
 document.documentElement.lang=en?'en-CA':'fr-CA';
 document.title='Rodrigo · '+t('Kinésiologie à domicile','In-home kinesiology');
 root.innerHTML=head()+`<main id="content" tabindex="-1" class="${view==='home'?'':'inner'}">${({home,book:booking,my:myVisit,owner})[view]()}</main>`;
 if(top){window.scrollTo(0,0);$('#content').focus({preventScroll:true})}
 else{window.scrollTo(0,y);if(selector)$(selector)?.focus({preventScroll:true})}
}
const toTime=x=>x.slice(0,2)+':'+x.slice(2);
const viewOwner=()=>{view='owner';ownerTab='day';if(last&&visit(last)?.status!=='cancelled')day=visit(last).day};
function action(key){
 const [k,arg]=key.split(':'),id=Number(arg),v=visit(id);
 const same=()=>render(false,'[data-action="'+key+'"]');
 if(k==='menu'){menu=!menu;return same()}
 menu=false;
 switch(k){
  case 'lang': en=!en;return same();
  case 'jump':
    if(view!=='home'){view='home';render(true)}
    $('#nav')?.classList.remove('shown');
    $('.hamburger')?.setAttribute('aria-expanded','false');
    $('#'+arg).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});return;
  case 'home':view='home';draft=null;break;
  case 'my':view='my';break;
  case 'client':view=draft?'book':last?'my':'home';break;
  case 'owner':closeModal();viewOwner();break;
  case 'book':
    if(hasClientVisit()){
      draft=null;view='my';
      notify(t('Vous avez déjà une visite. Vous pouvez la déplacer ici.','You already have a visit. You can change its time here.'));
    }else startBooking(arg);
    break;
  case 'step':draft.step=id;break;
  case 'service':draft.service=arg;return same();
  case 'date':draft.day=S.days[id];draft.time=null;return same();
  case 'time':draft.time=toTime(arg);draft.step=3;break;
  case 'for':draft.relative=arg==='relative';return same();
  case 'method':draft.method=arg;return same();
  case 'request':{
    if(hasClientVisit()){draft=null;view='my';break}
    const d=draft,c=sampleClient(d.area),newVisit=S.add({...d,clientId:c.id,status:'pending'});
    if(!newVisit){d.step=2;d.time=null;notify(t('Cette heure n’est plus disponible.','This time is no longer available.'));break}
    last=newVisit.id;family[last]=d.relative;draft=null;view='my';day=newVisit.day;break;
  }
  case 'contact':
    if($('#nav')?.classList.contains('shown'))render();
    return openModal({type:k,caller:sampleClient(draft?.area)?.id||1});
  case 'callback':
    if(!calls.includes(overlay.caller))calls.push(overlay.caller);
    return openModal({type:'sent'});
  case 'called':calls=calls.filter(c=>c!==id);return render();
  case 'tab':ownerTab=arg;return same();
  case 'show':day=arg;return render(true);
  case 'add':case 'block':{
    const c=client(id)||S.clients[0];
    return openModal({type:k,data:{clientId:k==='block'?0:c.id,area:c.area,service:'follow',method:'sms',day,time:null}});
  }
  case 'move':return openModal({type:k,id,data:{...v,ignore:id,time:null}});
  case 'selectTime':
    overlay.data.time=toTime(arg);dialog();modal.querySelector('[data-action="'+key+'"]')?.focus({preventScroll:true});return;
  case 'saveVisit':{
    const o=overlay,d=o.data;
    if(!d.time)return;
    let result;
    if(o.type==='move'){
      result=S.move(o.id,d.day,d.time);
      if(result&&view==='my')visit(o.id).status='pending';
    }else if(o.type==='add'&&d.clientId===0){
      const next=S.clients.length+1;
      S.clients.push({id:next,name:'Dominique '+next,area:d.area,phone:'450-555-01'+String(next).padStart(2,'0')});
      result=S.add({...d,clientId:next,status:'confirmed'});
      if(!result)S.clients.pop();
    }else result=S.add({...d,status:o.type==='block'?'blocked':'confirmed'});
    if(!result){notify(t('Cette heure n’est plus libre.','This time is no longer open.'));closeModal();return render()}
    day=d.day;ownerTab='day';closeModal();notify(t('Horaire mis à jour','Schedule updated'));break;
  }
  case 'cancel':case 'receipt':case 'payment':case 'reset':return openModal({type:k,id,pay:'transfer'});
  case 'approve':case 'finish': S.set(id,k==='approve'?'confirmed':'done');return render();
  case 'paid':{
   const date=$('#payment-day');
   if(!date.reportValidity())return;
   if(S.set(overlay.id,'paid'))payments[overlay.id]={method:overlay.pay,day:date.value};
   closeModal();return render();
  }
  case 'excel':return copyVisits();
  case 'release':S.set(overlay.id,'cancelled');closeModal();return render();
  case 'restart':S.reset();last=null;draft=null;calls=[];payments={};family={};day=S.days[0];ownerTab='day';closeModal();view='home';break;
  case 'close':return closeModal();
  default:return;
 }
 render(true)
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');
 if(el&&!el.disabled)action(el.dataset.action);
});
document.addEventListener('change',e=>{
 const {id,value}=e.target;
 switch(id){
  case 'area':draft.area=value;draft.time=null;return render(false,'#area');
  case 'date':draft.day=value;draft.time=null;return render(false,'#date');
  case 'day':day=value;return render(false,'#day');
  case 'person':overlay.data.clientId=Number(value);overlay.data.area=client(value)?.area||areas[0];overlay.data.time=null;if(value==='0')overlay.data.service='first';break;
  case 'newarea':overlay.data.area=value;overlay.data.time=null;break;
  case 'editday':overlay.data.day=value;overlay.data.time=null;break;
  case 'type':overlay.data.service=value;break;
  case 'method':overlay.data.method=value;return;
  case 'caller':overlay.caller=Number(value);return;
  case 'pay':overlay.pay=value;return;
  default:return;
 }
 dialog();modal.querySelector('#'+id).focus({preventScroll:true});
});
document.addEventListener('input',e=>{
 if(e.target.id!=='search')return;
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
 let matches=0;
 document.querySelectorAll('[data-client]').forEach(row=>{
   const c=client(row.dataset.client);
   row.hidden=!normalize(c.name+c.phone+c.area).includes(normalize(e.target.value));
   if(!row.hidden)matches++;
 });
 $('#nomatch').hidden=matches>0;
});
modal.addEventListener('cancel',()=>{overlay=null});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu&&!modal.open){menu=false;render(false,'.hamburger')}
});
render();
})();
