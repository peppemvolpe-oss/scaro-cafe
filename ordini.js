(function(){
"use strict";
/* Configurazione ordini: unico punto da compilare all'attivazione del database.
   Finche firebaseConfig e null, gli ordini restano in anteprima su questo telefono. */
var ORDER_CONFIG = {
  firebaseConfig: null,
  ordersCollection: "scaro_orders",
  sessionsCollection: "table_sessions"
};
var MENU = [
 {cat:"hamburger",name:"Il nostro cheeseburger",price:10},{cat:"hamburger",name:"La Federuga",price:10},
 {cat:"hamburger",name:"La nostra smash",price:10},{cat:"hamburger",name:"Lillo Salamone",price:10},
 {cat:"hamburger",name:"Isu'",price:10},
 {cat:"panini",name:"Musicó",price:5},{cat:"panini",name:"San Calò",price:5,variant:"5"},
 {cat:"panini",name:"San Calò",price:6,variant:"6"},{cat:"panini",name:"Vegetariano",price:8},
 {cat:"panini",name:"Cunzato all'antica",price:8},{cat:"panini",name:"Pollo scarista",price:10},
 {cat:"panini",name:"D'Ammari",price:10},{cat:"panini",name:"Tofu scarista",price:10},
 {cat:"stuzzicare",name:"Patatine McScaro's",price:3.5},{cat:"stuzzicare",name:"Panelle di Musicó",price:4},
 {cat:"bere",name:"Birra alla spina",price:null},{cat:"bere",name:"Vino",price:null},
 {cat:"bere",name:"Gin tonic",price:null},{cat:"bere",name:"Cocktail con arrangiato",price:null}
];
var T = {
it:{title:"Ordina dal tavolo",dlTitle:"Scaro Cafè · app clienti",dlAndroid:"Scarica Scaro Cafè per Android",dlSoon:"In costruzione · presto scaricabile da qui",dlWeb:"iPhone e PC: usa questo sito e aggiungilo alla schermata Home, senza scaricare nulla.",dlStaff:"Scaristaff è l'app dello staff, separata e privata, solo per il banco: non si scarica da questo sito.",badge:"Anteprima ordini · presto attivo",lede:"Ordina dal telefono, a giri con chi è al tuo tavolo. Per ora è un'anteprima: l'ordine non arriva ancora al banco.",
table:"Numero tavolo",yourName:"Il tuo nome",join:"Entra al tavolo",people:"Al tavolo",addPerson:"Aggiungi persona",orderingAs:"Stai ordinando come",
hamburger:"Hamburger",panini:"Panini del muratore",stuzzicare:"Da stuzzicare",bere:"Da bere",add:"Aggiungi",atCounter:"prezzo al banco",
cart:"Il giro",empty:"Il giro è vuoto: aggiungi qualcosa dal menu.",notes:"Note",allergies:"Allergie (in evidenza per lo staff)",
split:"Divisione conto",own:"Ognuno il suo",equal:"Parti uguali",one:"Paga uno per tutti",pay:"Pagamento",payNow:"Pago ora al banco",payPickup:"Pago al ritiro",
total:"Totale",partial:"totale parziale, bevande al banco",send:"Invia il giro allo staff",round:"Giro",
st_da_confermare:"Inviato · in attesa di conferma dello staff",st_in_preparazione:"Confermato · in preparazione",st_pronto:"È pronto, vieni al banco",
st_consegnato:"Consegnato",st_annullato:"Annullato",st_rifiutato:"Rifiutato dallo staff",paid:"Pagato",unpaid:"Da pagare",
pager:"Telecomandino di riserva: chiedilo al banco se preferisci, il telefono resta il canale principale.",
cancelReq:"Richiedi annullamento",cancelReason:"Motivo (facoltativo)",cancelSend:"Invia richiesta",cancelWait:"Annullamento richiesto · in attesa dello staff",
cancelWithdraw:"Ritira la richiesta",cancelConfirmed:"Annullamento confermato dallo staff",cancelRejected:"Annullamento rifiutato",
refund:"Rimborso al banco",goCounter:"Per annullare ora rivolgiti al banco.",sim:"Anteprima: simula lo staff per provare il flusso",
simConfirm:"Staff conferma",simPrep:"In preparazione",simReady:"Pronto",simDone:"Consegnato",simPaid:"Segna pagato",
simCancelOk:"Staff conferma annullo",simCancelNo:"Staff rifiuta annullo",simRejectReason:"Già in preparazione",newRound:"Nuovo giro",each:"a testa"},
en:{title:"Order from your table",dlTitle:"Scaro Cafè · customer app",dlAndroid:"Download Scaro Cafè for Android",dlSoon:"In the works · downloadable here soon",dlWeb:"iPhone and PC: use this site and add it to your Home screen, nothing to download.",dlStaff:"Scaristaff is the staff app, separate and private, for the counter only: it cannot be downloaded from this site.",badge:"Order preview · coming soon",lede:"Order from your phone, in rounds with your table. This is a preview for now: orders do not reach the counter yet.",
table:"Table number",yourName:"Your name",join:"Join the table",people:"At the table",addPerson:"Add person",orderingAs:"You are ordering as",
hamburger:"Burgers",panini:"Builder's sandwiches",stuzzicare:"Snacks",bere:"Drinks",add:"Add",atCounter:"price at the counter",
cart:"This round",empty:"The round is empty: add something from the menu.",notes:"Notes",allergies:"Allergies (highlighted for staff)",
split:"Splitting the bill",own:"Each pays their own",equal:"Equal shares",one:"One pays for all",pay:"Payment",payNow:"Pay now at the counter",payPickup:"Pay at pickup",
total:"Total",partial:"partial total, drinks at the counter",send:"Send the round to staff",round:"Round",
st_da_confermare:"Sent · waiting for staff confirmation",st_in_preparazione:"Confirmed · being prepared",st_pronto:"It's ready, come to the counter",
st_consegnato:"Delivered",st_annullato:"Cancelled",st_rifiutato:"Declined by staff",paid:"Paid",unpaid:"To pay",
pager:"Backup pager: ask at the counter if you prefer, your phone stays the main channel.",
cancelReq:"Request cancellation",cancelReason:"Reason (optional)",cancelSend:"Send request",cancelWait:"Cancellation requested · waiting for staff",
cancelWithdraw:"Withdraw request",cancelConfirmed:"Cancellation confirmed by staff",cancelRejected:"Cancellation declined",
refund:"Refund at the counter",goCounter:"To cancel now, please go to the counter.",sim:"Preview: simulate staff to try the flow",
simConfirm:"Staff confirms",simPrep:"Being prepared",simReady:"Ready",simDone:"Delivered",simPaid:"Mark paid",
simCancelOk:"Staff confirms cancellation",simCancelNo:"Staff declines cancellation",simRejectReason:"Already being prepared",newRound:"New round",each:"each"},
fr:{title:"Commande à table",dlTitle:"Scaro Cafè · application clients",dlAndroid:"Télécharger Scaro Cafè pour Android",dlSoon:"En préparation · bientôt téléchargeable ici",dlWeb:"iPhone et PC : utilisez ce site et ajoutez-le à l'écran d'accueil, sans rien télécharger.",dlStaff:"Scaristaff est l'application du personnel, séparée et privée, réservée au comptoir : elle ne se télécharge pas sur ce site.",badge:"Aperçu commandes · bientôt actif",lede:"Commandez depuis votre téléphone, par tournées avec votre table. Pour l'instant c'est un aperçu : la commande n'arrive pas encore au comptoir.",
table:"Numéro de table",yourName:"Votre nom",join:"Rejoindre la table",people:"À la table",addPerson:"Ajouter une personne",orderingAs:"Vous commandez comme",
hamburger:"Burgers",panini:"Sandwichs du maçon",stuzzicare:"À grignoter",bere:"Boissons",add:"Ajouter",atCounter:"prix au comptoir",
cart:"La tournée",empty:"La tournée est vide : ajoutez quelque chose du menu.",notes:"Notes",allergies:"Allergies (en évidence pour le personnel)",
split:"Partage de l'addition",own:"Chacun le sien",equal:"Parts égales",one:"Un paie pour tous",pay:"Paiement",payNow:"Je paie maintenant au comptoir",payPickup:"Je paie au retrait",
total:"Total",partial:"total partiel, boissons au comptoir",send:"Envoyer la tournée au personnel",round:"Tournée",
st_da_confermare:"Envoyé · en attente de confirmation",st_in_preparazione:"Confirmé · en préparation",st_pronto:"C'est prêt, venez au comptoir",
st_consegnato:"Livré",st_annullato:"Annulé",st_rifiutato:"Refusé par le personnel",paid:"Payé",unpaid:"À payer",
pager:"Bipeur de réserve : demandez-le au comptoir si vous préférez, le téléphone reste le canal principal.",
cancelReq:"Demander l'annulation",cancelReason:"Motif (facultatif)",cancelSend:"Envoyer la demande",cancelWait:"Annulation demandée · en attente du personnel",
cancelWithdraw:"Retirer la demande",cancelConfirmed:"Annulation confirmée par le personnel",cancelRejected:"Annulation refusée",
refund:"Remboursement au comptoir",goCounter:"Pour annuler maintenant, adressez-vous au comptoir.",sim:"Aperçu : simulez le personnel pour essayer",
simConfirm:"Le personnel confirme",simPrep:"En préparation",simReady:"Prêt",simDone:"Livré",simPaid:"Marquer payé",
simCancelOk:"Le personnel confirme l'annulation",simCancelNo:"Le personnel refuse l'annulation",simRejectReason:"Déjà en préparation",newRound:"Nouvelle tournée",each:"par personne"},
es:{title:"Pide desde tu mesa",dlTitle:"Scaro Cafè · app de clientes",dlAndroid:"Descargar Scaro Cafè para Android",dlSoon:"En construcción · pronto descargable desde aquí",dlWeb:"iPhone y PC: usa este sitio y añádelo a la pantalla de inicio, sin descargar nada.",dlStaff:"Scaristaff es la app del personal, separada y privada, solo para la barra: no se descarga desde este sitio.",badge:"Vista previa de pedidos · muy pronto",lede:"Pide desde tu teléfono, por rondas con tu mesa. Por ahora es una vista previa: el pedido aún no llega a la barra.",
table:"Número de mesa",yourName:"Tu nombre",join:"Unirse a la mesa",people:"En la mesa",addPerson:"Añadir persona",orderingAs:"Estás pidiendo como",
hamburger:"Hamburguesas",panini:"Bocadillos del albañil",stuzzicare:"Para picar",bere:"Bebidas",add:"Añadir",atCounter:"precio en barra",
cart:"La ronda",empty:"La ronda está vacía: añade algo del menú.",notes:"Notas",allergies:"Alergias (destacadas para el personal)",
split:"División de la cuenta",own:"Cada uno lo suyo",equal:"Partes iguales",one:"Paga uno por todos",pay:"Pago",payNow:"Pago ahora en barra",payPickup:"Pago al recoger",
total:"Total",partial:"total parcial, bebidas en barra",send:"Enviar la ronda al personal",round:"Ronda",
st_da_confermare:"Enviado · esperando confirmación del personal",st_in_preparazione:"Confirmado · en preparación",st_pronto:"Está listo, ven a la barra",
st_consegnato:"Entregado",st_annullato:"Anulado",st_rifiutato:"Rechazado por el personal",paid:"Pagado",unpaid:"Por pagar",
pager:"Avisador de reserva: pídelo en barra si lo prefieres, el teléfono sigue siendo el canal principal.",
cancelReq:"Solicitar anulación",cancelReason:"Motivo (opcional)",cancelSend:"Enviar solicitud",cancelWait:"Anulación solicitada · esperando al personal",
cancelWithdraw:"Retirar la solicitud",cancelConfirmed:"Anulación confirmada por el personal",cancelRejected:"Anulación rechazada",
refund:"Reembolso en barra",goCounter:"Para anular ahora, dirígete a la barra.",sim:"Vista previa: simula al personal para probar el flujo",
simConfirm:"El personal confirma",simPrep:"En preparación",simReady:"Listo",simDone:"Entregado",simPaid:"Marcar pagado",
simCancelOk:"El personal confirma la anulación",simCancelNo:"El personal rechaza la anulación",simRejectReason:"Ya en preparación",newRound:"Nueva ronda",each:"por persona"}
};
function lang(){try{var l=localStorage.getItem("scaro-lang");if(T[l])return l;}catch(e){}return "it";}
function t(){return T[lang()];}
function eur(n){return "€ "+n.toFixed(2).replace(".",",").replace(",00","");}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var KEY="scaro-order-preview-v1";
var state={table:"",me:"",participants:[],cart:[],orders:[],split:"own",pay:"pay_now",notes:"",allergies:""};
try{var saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&saved.orders)state=saved;}catch(e){}
var qs=new URLSearchParams(location.search);
if(qs.get("tavolo"))state.table=qs.get("tavolo").replace(/[^0-9]/g,"").slice(0,3);
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8);}
function cartTotals(){
  var total=0,partial=false,per={};
  state.cart.forEach(function(l){if(l.price==null){partial=true;}else{total+=l.price*l.qty;per[l.person]=(per[l.person]||0)+l.price*l.qty;}});
  return{total:total,partial:partial,per:per};
}
function buildOrderDocument(){
  var ct=cartTotals(),req=uid();
  return{
    code:"SC-"+Math.floor(1000+Math.random()*9000),clientRequestId:req,
    sessionId:"table-"+state.table,tableId:"table-"+state.table,tableNumber:Number(state.table)||null,
    roundNumber:state.orders.length+1,createdByName:state.me,
    items:state.cart.map(function(l){return{name:l.name,variant:l.variant||null,qty:l.qty,price:l.price,participantName:l.person};}),
    notes:state.notes.slice(0,500),allergyNotes:state.allergies.slice(0,300),
    splitMode:state.split,participantTotals:ct.per,totalKnown:ct.total,totalIsPartial:ct.partial,
    paymentChoice:state.pay,paymentStatus:"unpaid",status:"da_confermare",
    alertChannel:"phone",pagerNumbers:[],rejectReason:null,
    cancellationRequest:{status:"none",reason:"",requestedAt:null,decidedAt:null,decisionReason:""},
    cancelledAt:null,refundDueAtCounter:false,createdAt:new Date().toISOString()
  };
}
var sending=false;
function sendRound(){
  if(sending||!state.cart.length||!state.table||!state.me)return;
  sending=true;
  var doc=buildOrderDocument();
  if(ORDER_CONFIG.firebaseConfig){
    /* Attivazione database: qui si scrive doc in ORDER_CONFIG.ordersCollection
       con ID deterministico sessionId + clientRequestId. */
  }
  if(!state.orders.some(function(o){return o.clientRequestId===doc.clientRequestId;}))state.orders.push(doc);
  state.cart=[];state.notes="";state.allergies="";save();sending=false;render();
}
function render(){
  var root=document.getElementById("ordRoot");if(!root)return;
  var x=t(),ct=cartTotals(),html="";
  html+='<span class="ord-badge">'+esc(x.badge)+'</span><h2 class="section" style="margin-top:10px">'+esc(x.title)+'</h2><p class="lede">'+esc(x.lede)+'</p>';
  html+='<div class="ord-card"><h3>'+esc(x.dlTitle)+'</h3>'
    +'<button type="button" class="ord-send" disabled aria-disabled="true">'+esc(x.dlAndroid)+'</button>'
    +'<p class="ord-note">'+esc(x.dlSoon)+'</p><p class="ord-note">'+esc(x.dlWeb)+'</p>'
    +'<p class="ord-note">'+esc(x.dlStaff)+'</p></div>';
  html+='<div class="ord-card"><div class="ord-row">'
    +'<div class="ord-field"><label>'+esc(x.table)+'</label><input id="ordTable" inputmode="numeric" value="'+esc(state.table)+'"></div>'
    +'<div class="ord-field"><label>'+esc(x.yourName)+'</label><input id="ordName" value="'+esc(state.me)+'" placeholder="Es. Maria"></div></div>';
  if(state.participants.length){
    html+='<p class="ord-note" style="margin:12px 0 4px"><b>'+esc(x.people)+'</b> · '+esc(x.orderingAs)+' <b>'+esc(state.me)+'</b></p><div class="ord-people">'
      +state.participants.map(function(p){return '<button type="button" class="ord-person" data-person="'+esc(p)+'" aria-pressed="'+(p===state.me)+'">'+esc(p)+'</button>';}).join("")
      +'</div><div class="ord-row" style="margin-top:10px"><div class="ord-field"><input id="ordNewPerson" placeholder="'+esc(x.addPerson)+'"></div>'
      +'<button type="button" class="ord-ghost" id="ordAddPerson">'+esc(x.addPerson)+'</button></div>';
  }else{
    html+='<button type="button" class="ord-send" id="ordJoin">'+esc(x.join)+'</button>';
  }
  html+='</div>';
  var cats=["hamburger","panini","stuzzicare","bere"];
  cats.forEach(function(cat){
    html+='<h3 class="ord-cat">'+esc(x[cat])+'</h3>';
    MENU.filter(function(m){return m.cat===cat;}).forEach(function(m,i){
      var idx=MENU.indexOf(m);
      html+='<div class="ord-item"><span class="grow"><b>'+esc(m.name)+(m.variant?' · € '+m.variant:'')+'</b></span>'
        +'<span class="ord-price">'+(m.price==null?esc(x.atCounter):eur(m.price))+'</span>'
        +'<button type="button" class="ord-add" data-add="'+idx+'" '+(state.me?'':'disabled style="opacity:.45"')+'>'+esc(x.add)+'</button></div>';
    });
  });
  html+='<div class="ord-card"><h3>'+esc(x.cart)+'</h3>';
  if(!state.cart.length)html+='<p class="ord-note">'+esc(x.empty)+'</p>';
  state.cart.forEach(function(l,i){
    html+='<div class="ord-line"><span class="grow"><b>'+esc(l.name)+(l.variant?' · € '+l.variant:'')+'</b><br><small>'+esc(l.person)+(l.price==null?' · '+esc(x.atCounter):'')+'</small></span>'
      +'<span class="ord-qty"><button type="button" data-dec="'+i+'">−</button> '+l.qty+' <button type="button" data-inc="'+i+'">+</button></span>'
      +'<span class="ord-price">'+(l.price==null?'—':eur(l.price*l.qty))+'</span></div>';
  });
  if(state.cart.length){
    var perLine=Object.keys(ct.per).map(function(p){return esc(p)+': '+eur(ct.per[p]);}).join(' · ');
    html+='<div class="ord-field" style="margin-top:12px"><label>'+esc(x.notes)+'</label><textarea id="ordNotes" rows="2">'+esc(state.notes)+'</textarea></div>'
      +'<div class="ord-field"><label>'+esc(x.allergies)+'</label><input id="ordAllergies" value="'+esc(state.allergies)+'"></div>'
      +'<p class="ord-note"><b>'+esc(x.split)+'</b></p><div class="ord-radio">'
      +[['own',x.own],['equal',x.equal],['one',x.one]].map(function(o){return '<label><input type="radio" name="ordSplit" value="'+o[0]+'" '+(state.split===o[0]?'checked':'')+'> '+esc(o[1])+'</label>';}).join("")
      +'</div><p class="ord-note"><b>'+esc(x.pay)+'</b></p><div class="ord-radio">'
      +[['pay_now',x.payNow],['pay_at_pickup',x.payPickup]].map(function(o){return '<label><input type="radio" name="ordPay" value="'+o[0]+'" '+(state.pay===o[0]?'checked':'')+'> '+esc(o[1])+'</label>';}).join("")
      +'</div>'
      +(perLine?'<p class="ord-note">'+perLine+(state.split==='equal'&&state.participants.length?' · '+eur(ct.total/state.participants.length)+' '+esc(x.each):'')+'</p>':'')
      +'<div class="ord-total"><span>'+esc(x.total)+'</span><span>'+eur(ct.total)+(ct.partial?' <small>('+esc(x.partial)+')</small>':'')+'</span></div>'
      +'<button type="button" class="ord-send" id="ordSend" '+((state.table&&state.me)?'':'disabled')+'>'+esc(x.send)+'</button>';
  }
  html+='</div>';
  state.orders.slice().reverse().forEach(function(o){
    var oi=state.orders.indexOf(o),cr=o.cancellationRequest||{status:"none"};
    html+='<div class="ord-card"><h3>'+esc(x.round)+' '+o.roundNumber+' · '+esc(o.code)+' · '+esc(x.table)+' '+esc(o.tableNumber)+'</h3>';
    if(o.status==="pronto")html+='<div class="ord-alert">'+esc(x.st_pronto)+'</div>';
    html+='<p class="ord-status">'+esc(x["st_"+o.status]||o.status)+' · '+esc(o.paymentStatus==="paid"?x.paid:x.unpaid)+' · '+eur(o.totalKnown)+(o.totalIsPartial?' ('+esc(x.partial)+')':'')+'</p>'
      +o.items.map(function(l){return '<div class="ord-line"><span class="grow">'+l.qty+' × <b>'+esc(l.name)+'</b><br><small>'+esc(l.participantName)+'</small></span><span class="ord-price">'+(l.price==null?esc(x.atCounter):eur(l.price*l.qty))+'</span></div>';}).join("")
      +(o.allergyNotes?'<p class="ord-note"><b>'+esc(x.allergies)+':</b> '+esc(o.allergyNotes)+'</p>':'')
      +(o.notes?'<p class="ord-note">'+esc(o.notes)+'</p>':'')
      +'<p class="ord-note">'+esc(x.pager)+'</p>';
    if(cr.status==="requested"){
      html+='<p class="ord-status">'+esc(x.cancelWait)+(cr.reason?' · '+esc(cr.reason):'')+'</p>'
        +'<button type="button" class="ord-ghost" data-cancel-withdraw="'+oi+'">'+esc(x.cancelWithdraw)+'</button>';
    }else if(cr.status==="confirmed"||o.status==="annullato"){
      html+='<p class="ord-status">'+esc(x.cancelConfirmed)+(o.refundDueAtCounter?' · '+esc(x.refund):'')+'</p>';
    }else if(cr.status==="rejected"){
      html+='<p class="ord-status">'+esc(x.cancelRejected)+(cr.decisionReason?' · '+esc(cr.decisionReason):'')+'</p>';
    }
    if(cr.status!=="requested"&&o.status!=="annullato"){
      if(o.status==="pronto"||o.status==="consegnato"){
        html+='<p class="ord-note">'+esc(x.goCounter)+'</p>';
      }else{
        html+='<div class="ord-row" style="margin-top:10px"><div class="ord-field"><input id="cancelReason-'+oi+'" placeholder="'+esc(x.cancelReason)+'"></div>'
          +'<button type="button" class="ord-danger" data-cancel-req="'+oi+'">'+esc(x.cancelReq)+'</button></div>';
      }
    }
    if(!ORDER_CONFIG.firebaseConfig&&o.status!=="annullato"&&o.status!=="consegnato"){
      html+='<div class="ord-sim"><p>'+esc(x.sim)+'</p><div class="ord-row">';
      if(cr.status==="requested"){
        html+='<button type="button" class="ord-ghost" data-sim-cancel-ok="'+oi+'">'+esc(x.simCancelOk)+'</button>'
             +'<button type="button" class="ord-ghost" data-sim-cancel-no="'+oi+'">'+esc(x.simCancelNo)+'</button>';
      }else{
        if(o.status==="da_confermare")html+='<button type="button" class="ord-ghost" data-sim-status="'+oi+':in_preparazione">'+esc(x.simConfirm)+'</button>';
        if(o.status==="in_preparazione")html+='<button type="button" class="ord-ghost" data-sim-status="'+oi+':pronto">'+esc(x.simReady)+'</button>';
        if(o.status==="pronto")html+='<button type="button" class="ord-ghost" data-sim-status="'+oi+':consegnato">'+esc(x.simDone)+'</button>';
      }
      if(o.paymentStatus!=="paid")html+='<button type="button" class="ord-ghost" data-sim-paid="'+oi+'">'+esc(x.simPaid)+'</button>';
      html+='</div></div>';
    }
    html+='</div>';
  });
  root.innerHTML=html;
  bind(root);
}
function bind(root){
  var q=function(s){return root.querySelector(s);},qa=function(s){return root.querySelectorAll(s);};
  var table=q("#ordTable"),name=q("#ordName");
  if(table)table.addEventListener("input",function(){state.table=table.value.replace(/[^0-9]/g,"").slice(0,3);save();});
  if(name)name.addEventListener("input",function(){state.me=name.value.trim();save();});
  var join=q("#ordJoin");
  if(join)join.addEventListener("click",function(){
    if(!state.me||!state.table){render();return;}
    if(state.participants.indexOf(state.me)<0)state.participants.push(state.me);
    save();render();
  });
  qa("[data-person]").forEach(function(b){b.addEventListener("click",function(){state.me=b.dataset.person;save();render();});});
  var addP=q("#ordAddPerson");
  if(addP)addP.addEventListener("click",function(){
    var v=q("#ordNewPerson").value.trim();if(!v)return;
    if(state.participants.indexOf(v)<0)state.participants.push(v);
    state.me=v;save();render();
  });
  qa("[data-add]").forEach(function(b){b.addEventListener("click",function(){
    var m=MENU[Number(b.dataset.add)];
    var line=state.cart.find(function(l){return l.name===m.name&&l.variant===(m.variant||null)&&l.person===state.me;});
    if(line)line.qty++;else state.cart.push({name:m.name,variant:m.variant||null,price:m.price,qty:1,person:state.me});
    save();render();
  });});
  qa("[data-inc]").forEach(function(b){b.addEventListener("click",function(){state.cart[Number(b.dataset.inc)].qty++;save();render();});});
  qa("[data-dec]").forEach(function(b){b.addEventListener("click",function(){
    var i=Number(b.dataset.dec);state.cart[i].qty--;if(state.cart[i].qty<1)state.cart.splice(i,1);save();render();
  });});
  var notes=q("#ordNotes"),all=q("#ordAllergies");
  if(notes)notes.addEventListener("input",function(){state.notes=notes.value;save();});
  if(all)all.addEventListener("input",function(){state.allergies=all.value;save();});
  qa("input[name=ordSplit]").forEach(function(r){r.addEventListener("change",function(){state.split=r.value;save();render();});});
  qa("input[name=ordPay]").forEach(function(r){r.addEventListener("change",function(){state.pay=r.value;save();});});
  var send=q("#ordSend");
  if(send)send.addEventListener("click",function(){send.disabled=true;sendRound();});
  qa("[data-cancel-req]").forEach(function(b){b.addEventListener("click",function(){
    var o=state.orders[Number(b.dataset.cancelReq)];
    if(!o||o.cancellationRequest.status==="requested")return;
    if(o.status==="pronto"||o.status==="consegnato")return;
    var r=document.getElementById("cancelReason-"+b.dataset.cancelReq);
    o.cancellationRequest={status:"requested",reason:r?r.value.trim():"",requestedAt:new Date().toISOString(),decidedAt:null,decisionReason:""};
    save();render();
  });});
  qa("[data-cancel-withdraw]").forEach(function(b){b.addEventListener("click",function(){
    var o=state.orders[Number(b.dataset.cancelWithdraw)];
    if(o&&o.cancellationRequest.status==="requested")o.cancellationRequest={status:"withdrawn",reason:"",requestedAt:null,decidedAt:null,decisionReason:""};
    save();render();
  });});
  qa("[data-sim-status]").forEach(function(b){b.addEventListener("click",function(){
    var p=b.dataset.simStatus.split(":");state.orders[Number(p[0])].status=p[1];save();render();
    if(p[1]==="pronto"&&navigator.vibrate)navigator.vibrate([200,100,200]);
  });});
  qa("[data-sim-paid]").forEach(function(b){b.addEventListener("click",function(){
    state.orders[Number(b.dataset.simPaid)].paymentStatus="paid";save();render();
  });});
  qa("[data-sim-cancel-ok]").forEach(function(b){b.addEventListener("click",function(){
    var o=state.orders[Number(b.dataset.simCancelOk)];
    o.cancellationRequest.status="confirmed";o.cancellationRequest.decidedAt=new Date().toISOString();
    o.status="annullato";o.cancelledAt=new Date().toISOString();o.refundDueAtCounter=(o.paymentStatus==="paid");
    save();render();
  });});
  qa("[data-sim-cancel-no]").forEach(function(b){b.addEventListener("click",function(){
    var o=state.orders[Number(b.dataset.simCancelNo)];
    o.cancellationRequest.status="rejected";o.cancellationRequest.decidedAt=new Date().toISOString();
    o.cancellationRequest.decisionReason=t().simRejectReason;save();render();
  });});
}
document.querySelectorAll(".lang button").forEach(function(b){
  b.addEventListener("click",function(){setTimeout(render,0);});
});
render();
if(qs.get("tavolo")){
  setTimeout(function(){
    document.querySelectorAll(".screen").forEach(function(s){s.classList.toggle("active",s.id==="screen-ordina");});
    document.querySelectorAll("[data-tab]").forEach(function(b){b.setAttribute("aria-selected",b.dataset.tab==="ordina"?"true":"false");});
  },0);
}
})();
