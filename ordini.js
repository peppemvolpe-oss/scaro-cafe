(function(){
"use strict";
/* Configurazione ordini: unico punto con i valori pubblici del progetto.
   La chiave pubblicabile identifica il progetto; la protezione vera sta
   in Auth, regole di accesso e funzioni lato server. */
var SUPABASE_CONFIG = {
  url: "https://tdaxblmzsmmterggyche.supabase.co",
  publishableKey: "sb_publishable_JksqKiKHkCmaPSoN2l23pQ_7DLlGYLu"
};
/* Menu di riserva sul telefono, usato e dichiarato finche il menu del
   database non e leggibile. */
var MENU_LOCAL = [
 {slug:"il-nostro-cheeseburger",cat:"hamburger",name:"Il nostro cheeseburger",price:10},{slug:"la-federuga",cat:"hamburger",name:"La Federuga",price:10},
 {slug:"la-nostra-smash",cat:"hamburger",name:"La nostra smash",price:10},{slug:"lillo-salamone",cat:"hamburger",name:"Lillo Salamone",price:10},
 {slug:"isu",cat:"hamburger",name:"Isu'",price:10},
 {slug:"musico",cat:"panini",name:"Musicó",price:5},{slug:"san-calo-5",cat:"panini",name:"San Calò",price:5,variant:"5"},
 {slug:"san-calo-6",cat:"panini",name:"San Calò",price:6,variant:"6"},{slug:"vegetariano",cat:"panini",name:"Vegetariano",price:8},
 {slug:"cunzato-allantica",cat:"panini",name:"Cunzato all'antica",price:8},{slug:"pollo-scarista",cat:"panini",name:"Pollo scarista",price:10},
 {slug:"dammari",cat:"panini",name:"D'Ammari",price:10},{slug:"tofu-scarista",cat:"panini",name:"Tofu scarista",price:10},
 {slug:"patatine-mcscaros",cat:"stuzzicare",name:"Patatine McScaro's",price:3.5},{slug:"panelle-di-musico",cat:"stuzzicare",name:"Panelle di Musicó",price:4},
 {slug:"birra-alla-spina",cat:"bere",name:"Birra alla spina",price:null},{slug:"vino",cat:"bere",name:"Vino",price:null},
 {slug:"gin-tonic",cat:"bere",name:"Gin tonic",price:null},{slug:"cocktail-con-arrangiato",cat:"bere",name:"Cocktail con arrangiato",price:null}
];
var T = {
it:{title:"Ordina dal tavolo",dlTitle:"Scaro Cafè · app clienti",dlAndroid:"Scarica Scaro Cafè per Android",dlSoon:"In costruzione · presto scaricabile da qui",dlWeb:"iPhone e PC: usa questo sito e aggiungilo alla schermata Home, senza scaricare nulla.",dlStaff:"Scaristaff è l'app dello staff, separata e privata, solo per il banco: non si scarica da questo sito.",badge:"Ordini dal tavolo spenti",lede:"Ordina dal telefono, a giri con chi è al tuo tavolo. In questo momento gli ordini dal tavolo sono spenti: rivolgiti al banco.",
badgeLive:"Ordini attivi",ledeLive:"Ordina dal telefono, a giri con chi è al tuo tavolo. Il giro arriva allo staff appena lo invii; paghi al banco, ora o al ritiro.",
badgePaused:"Ordini in pausa",ledePaused:"In questo momento la cucina non prende ordini dal tavolo. Puoi guardare il menu; per ordinare rivolgiti al banco.",
checking:"Controllo se gli ordini sono attivi…",backendOff:"Il sistema ordini non è ancora attivo al locale: rivolgiti al banco.",ordersOff:"Gli ordini dal tavolo non sono ancora attivi al locale: rivolgiti al banco.",kitchenClosed:"La cucina è chiusa in questo momento: i nuovi giri sono in pausa.",authOff:"L'accesso al tavolo non è ancora attivo: rivolgiti al banco.",
menuLive:"Menu aggiornato dal locale.",menuLocal:"Menu del locale: prezzi e disponibilità da confermare al banco.",
table:"Numero tavolo",yourName:"Il tuo nome",join:"Entra al tavolo",joining:"Entro al tavolo…",people:"Al tavolo",addPerson:"Aggiungi persona",orderingAs:"Stai ordinando come",
inviteNote:"Sei stato invitato a questo tavolo: scrivi il tuo nome ed entra, siete tutti nella stessa sessione.",inviteTitle:"Invita chi è al tavolo",inviteText:"Manda questo link agli altri del tavolo: entrano nella stessa sessione e vedono gli stessi giri.",shareInvite:"Condividi link tavolo",copyInvite:"Copia link",copied:"Link copiato.",shareText:"Entra nella sessione del nostro tavolo allo Scaro Cafè:",
leaveTable:"Esci da questo tavolo",leaveConfirm:"Uscire da questo tavolo su questo telefono? I giri già inviati restano allo staff.",updateName:"Aggiorna nome",host:"host",you:"tu",
alertsEnable:"Avvisami quando è pronto",alertsOn:"Avviso pronto attivo",alertsText:"Tieni questa pagina aperta: quando il giro è pronto il telefono vibra e suona.",
connLive:"Aggiornamento in tempo reale attivo.",connAuto:"Aggiornamento automatico attivo.",
hamburger:"Hamburger",panini:"Panini del muratore",stuzzicare:"Da stuzzicare",bere:"Da bere",add:"Aggiungi",atCounter:"prezzo al banco",
cart:"Il giro",empty:"Il giro è vuoto: aggiungi qualcosa dal menu.",notes:"Note",allergies:"Allergie (in evidenza per lo staff)",
split:"Divisione conto",own:"Ognuno il suo",equal:"Parti uguali",one:"Paga uno per tutti",payer:"Paga",pay:"Pagamento",payNow:"Pago ora al banco",payPickup:"Pago al ritiro",
total:"Totale",partial:"totale parziale, bevande al banco",send:"Invia il giro allo staff",sending:"Invio in corso…",joinFirst:"Entra prima al tavolo per inviare il giro.",round:"Giro",sentOk:"Giro inviato allo staff.",
st_da_confermare:"Inviato · in attesa di conferma dello staff",st_nuovo:"Confermato dallo staff",st_in_preparazione:"Confermato · in preparazione",st_pronto:"È pronto, vieni al banco",
st_consegnato:"Consegnato",st_annullato:"Annullato",st_rifiutato:"Rifiutato dallo staff",paid:"Pagato",unpaid:"Da pagare",
pager:"Telecomandino di riserva: chiedilo al banco se preferisci, il telefono resta il canale principale.",
cancelReq:"Richiedi annullamento",cancelReason:"Motivo (facoltativo)",cancelSend:"Invia richiesta",cancelWait:"Annullamento richiesto · in attesa dello staff",cancelByOther:"Annullamento già richiesto da un compagno di tavolo · in attesa dello staff",
cancelWithdraw:"Ritira la richiesta",cancelConfirmed:"Annullamento confermato dallo staff",cancelRejected:"Annullamento rifiutato",
refund:"Rimborso al banco",goCounter:"Per annullare ora rivolgiti al banco.",newRound:"Nuovo giro",each:"a testa",
errGeneric:"Qualcosa non ha funzionato. Riprova tra un attimo o rivolgiti al banco.",errNetwork:"Connessione assente o lenta: controlla la rete e riprova, il giro non è stato inviato due volte.",errOrdersOff:"Gli ordini non sono attivi in questo momento: rivolgiti al banco.",errSession:"Sessione tavolo non valida o scaduta: rientra dal link del tavolo o rivolgiti al banco.",errTable:"Questo tavolo non è attivo per gli ordini: controlla il numero o rivolgiti al banco.",errTooMany:"Troppi giri o sessioni ravvicinati: aspetta un attimo e riprova.",errItem:"Un articolo non è più disponibile o un partecipante non è nella sessione: ricontrolla il giro.",errCancel:"Questo giro non è più annullabile dall'app: rivolgiti al banco.",errCancelAlready:"C'è già una richiesta di annullamento in attesa per questo giro.",errName:"Scrivi un nome valido per entrare al tavolo."},
en:{title:"Order from your table",dlTitle:"Scaro Cafè · customer app",dlAndroid:"Download Scaro Cafè for Android",dlSoon:"In the works · downloadable here soon",dlWeb:"iPhone and PC: use this site and add it to your Home screen, nothing to download.",dlStaff:"Scaristaff is the staff app, separate and private, for the counter only: it cannot be downloaded from this site.",badge:"Table ordering off",lede:"Order from your phone, in rounds with your table. Table ordering is off right now: please ask at the counter.",
badgeLive:"Ordering is live",ledeLive:"Order from your phone, in rounds with your table. Your round reaches the staff as soon as you send it; you pay at the counter, now or at pickup.",
badgePaused:"Ordering paused",ledePaused:"The kitchen is not taking table orders right now. You can browse the menu; please order at the counter.",
checking:"Checking whether ordering is live…",backendOff:"The ordering system is not active at the venue yet: please ask at the counter.",ordersOff:"Table ordering is not active at the venue yet: please ask at the counter.",kitchenClosed:"The kitchen is closed right now: new rounds are paused.",authOff:"Table access is not active yet: please ask at the counter.",
menuLive:"Menu updated by the venue.",menuLocal:"Venue menu: prices and availability to confirm at the counter.",
table:"Table number",yourName:"Your name",join:"Join the table",joining:"Joining the table…",people:"At the table",addPerson:"Add person",orderingAs:"You are ordering as",
inviteNote:"You were invited to this table: enter your name and join, you all share the same session.",inviteTitle:"Invite your table",inviteText:"Send this link to the others at your table: they join the same session and see the same rounds.",shareInvite:"Share table link",copyInvite:"Copy link",copied:"Link copied.",shareText:"Join our table session at Scaro Cafè:",
leaveTable:"Leave this table",leaveConfirm:"Leave this table on this phone? Rounds already sent stay with the staff.",updateName:"Update name",host:"host",you:"you",
alertsEnable:"Alert me when it's ready",alertsOn:"Ready alert on",alertsText:"Keep this page open: when your round is ready your phone vibrates and rings.",
connLive:"Real-time updates on.",connAuto:"Automatic updates on.",
hamburger:"Burgers",panini:"Builder's sandwiches",stuzzicare:"Snacks",bere:"Drinks",add:"Add",atCounter:"price at the counter",
cart:"This round",empty:"The round is empty: add something from the menu.",notes:"Notes",allergies:"Allergies (highlighted for staff)",
split:"Splitting the bill",own:"Each pays their own",equal:"Equal shares",one:"One pays for all",payer:"Payer",pay:"Payment",payNow:"Pay now at the counter",payPickup:"Pay at pickup",
total:"Total",partial:"partial total, drinks at the counter",send:"Send the round to staff",sending:"Sending…",joinFirst:"Join the table first to send the round.",round:"Round",sentOk:"Round sent to staff.",
st_da_confermare:"Sent · waiting for staff confirmation",st_nuovo:"Confirmed by staff",st_in_preparazione:"Confirmed · being prepared",st_pronto:"It's ready, come to the counter",
st_consegnato:"Delivered",st_annullato:"Cancelled",st_rifiutato:"Declined by staff",paid:"Paid",unpaid:"To pay",
pager:"Backup pager: ask at the counter if you prefer, your phone stays the main channel.",
cancelReq:"Request cancellation",cancelReason:"Reason (optional)",cancelSend:"Send request",cancelWait:"Cancellation requested · waiting for staff",cancelByOther:"Cancellation already requested by someone at your table · waiting for staff",
cancelWithdraw:"Withdraw request",cancelConfirmed:"Cancellation confirmed by staff",cancelRejected:"Cancellation declined",
refund:"Refund at the counter",goCounter:"To cancel now, please go to the counter.",newRound:"New round",each:"each",
errGeneric:"Something went wrong. Try again in a moment or ask at the counter.",errNetwork:"No connection or too slow: check your network and retry, the round was not sent twice.",errOrdersOff:"Ordering is not active right now: please ask at the counter.",errSession:"Table session invalid or expired: rejoin from the table link or ask at the counter.",errTable:"This table is not active for ordering: check the number or ask at the counter.",errTooMany:"Too many rounds or sessions in a row: wait a moment and retry.",errItem:"An item is no longer available or a participant is not in the session: check the round.",errCancel:"This round can no longer be cancelled from the app: please go to the counter.",errCancelAlready:"A cancellation request is already pending for this round.",errName:"Enter a valid name to join the table."},
fr:{title:"Commande à table",dlTitle:"Scaro Cafè · application clients",dlAndroid:"Télécharger Scaro Cafè pour Android",dlSoon:"En préparation · bientôt téléchargeable ici",dlWeb:"iPhone et PC : utilisez ce site et ajoutez-le à l'écran d'accueil, sans rien télécharger.",dlStaff:"Scaristaff est l'application du personnel, séparée et privée, réservée au comptoir : elle ne se télécharge pas sur ce site.",badge:"Commandes à table désactivées",lede:"Commandez depuis votre téléphone, par tournées avec votre table. Les commandes à table sont désactivées en ce moment : adressez-vous au comptoir.",
badgeLive:"Commandes actives",ledeLive:"Commandez depuis votre téléphone, par tournées avec votre table. La tournée arrive au personnel dès l'envoi ; vous payez au comptoir, maintenant ou au retrait.",
badgePaused:"Commandes en pause",ledePaused:"La cuisine ne prend pas de commandes à table en ce moment. Vous pouvez regarder le menu ; pour commander, adressez-vous au comptoir.",
checking:"Vérification des commandes…",backendOff:"Le système de commande n'est pas encore actif : adressez-vous au comptoir.",ordersOff:"La commande à table n'est pas encore active : adressez-vous au comptoir.",kitchenClosed:"La cuisine est fermée en ce moment : les nouvelles tournées sont en pause.",authOff:"L'accès à la table n'est pas encore actif : adressez-vous au comptoir.",
menuLive:"Menu mis à jour par l'établissement.",menuLocal:"Menu de l'établissement : prix et disponibilité à confirmer au comptoir.",
table:"Numéro de table",yourName:"Votre nom",join:"Rejoindre la table",joining:"Connexion à la table…",people:"À la table",addPerson:"Ajouter une personne",orderingAs:"Vous commandez comme",
inviteNote:"Vous avez été invité à cette table : écrivez votre nom et rejoignez, vous partagez la même session.",inviteTitle:"Invitez votre table",inviteText:"Envoyez ce lien aux autres personnes à votre table : elles rejoignent la même session et voient les mêmes tournées.",shareInvite:"Partager le lien de la table",copyInvite:"Copier le lien",copied:"Lien copié.",shareText:"Rejoins la session de notre table au Scaro Cafè :",
leaveTable:"Quitter cette table",leaveConfirm:"Quitter cette table sur ce téléphone ? Les tournées déjà envoyées restent au personnel.",updateName:"Mettre à jour le nom",host:"hôte",you:"vous",
alertsEnable:"Me prévenir quand c'est prêt",alertsOn:"Alerte prêt active",alertsText:"Gardez cette page ouverte : quand la tournée est prête, le téléphone vibre et sonne.",
connLive:"Mise à jour en temps réel active.",connAuto:"Mise à jour automatique active.",
hamburger:"Burgers",panini:"Sandwichs du maçon",stuzzicare:"À grignoter",bere:"Boissons",add:"Ajouter",atCounter:"prix au comptoir",
cart:"La tournée",empty:"La tournée est vide : ajoutez quelque chose du menu.",notes:"Notes",allergies:"Allergies (en évidence pour le personnel)",
split:"Partage de l'addition",own:"Chacun le sien",equal:"Parts égales",one:"Un paie pour tous",payer:"Paie",pay:"Paiement",payNow:"Je paie maintenant au comptoir",payPickup:"Je paie au retrait",
total:"Total",partial:"total partiel, boissons au comptoir",send:"Envoyer la tournée au personnel",sending:"Envoi en cours…",joinFirst:"Rejoignez d'abord la table pour envoyer la tournée.",round:"Tournée",sentOk:"Tournée envoyée au personnel.",
st_da_confermare:"Envoyé · en attente de confirmation",st_nuovo:"Confirmé par le personnel",st_in_preparazione:"Confirmé · en préparation",st_pronto:"C'est prêt, venez au comptoir",
st_consegnato:"Livré",st_annullato:"Annulé",st_rifiutato:"Refusé par le personnel",paid:"Payé",unpaid:"À payer",
pager:"Bipeur de réserve : demandez-le au comptoir si vous préférez, le téléphone reste le canal principal.",
cancelReq:"Demander l'annulation",cancelReason:"Motif (facultatif)",cancelSend:"Envoyer la demande",cancelWait:"Annulation demandée · en attente du personnel",cancelByOther:"Annulation déjà demandée par une personne à votre table · en attente du personnel",
cancelWithdraw:"Retirer la demande",cancelConfirmed:"Annulation confirmée par le personnel",cancelRejected:"Annulation refusée",
refund:"Remboursement au comptoir",goCounter:"Pour annuler maintenant, adressez-vous au comptoir.",newRound:"Nouvelle tournée",each:"par personne",
errGeneric:"Quelque chose n'a pas fonctionné. Réessayez dans un instant ou adressez-vous au comptoir.",errNetwork:"Connexion absente ou lente : vérifiez le réseau et réessayez, la tournée n'a pas été envoyée deux fois.",errOrdersOff:"Les commandes ne sont pas actives en ce moment : adressez-vous au comptoir.",errSession:"Session de table invalide ou expirée : rejoignez depuis le lien de la table ou adressez-vous au comptoir.",errTable:"Cette table n'est pas active pour les commandes : vérifiez le numéro ou adressez-vous au comptoir.",errTooMany:"Trop de tournées ou sessions rapprochées : attendez un instant et réessayez.",errItem:"Un article n'est plus disponible ou un participant n'est pas dans la session : vérifiez la tournée.",errCancel:"Cette tournée ne peut plus être annulée depuis l'application : adressez-vous au comptoir.",errCancelAlready:"Une demande d'annulation est déjà en attente pour cette tournée.",errName:"Écrivez un nom valide pour rejoindre la table."},
es:{title:"Pide desde tu mesa",dlTitle:"Scaro Cafè · app de clientes",dlAndroid:"Descargar Scaro Cafè para Android",dlSoon:"En construcción · pronto descargable desde aquí",dlWeb:"iPhone y PC: usa este sitio y añádelo a la pantalla de inicio, sin descargar nada.",dlStaff:"Scaristaff es la app del personal, separada y privada, solo para la barra: no se descarga desde este sitio.",badge:"Pedidos desde la mesa desactivados",lede:"Pide desde tu teléfono, por rondas con tu mesa. Los pedidos desde la mesa están desactivados ahora mismo: dirígete a la barra.",
badgeLive:"Pedidos activos",ledeLive:"Pide desde tu teléfono, por rondas con tu mesa. La ronda llega al personal en cuanto la envías; pagas en barra, ahora o al recoger.",
badgePaused:"Pedidos en pausa",ledePaused:"La cocina no acepta pedidos desde la mesa ahora mismo. Puedes ver el menú; para pedir, dirígete a la barra.",
checking:"Comprobando si los pedidos están activos…",backendOff:"El sistema de pedidos aún no está activo en el local: dirígete a la barra.",ordersOff:"El pedido desde la mesa aún no está activo en el local: dirígete a la barra.",kitchenClosed:"La cocina está cerrada ahora mismo: las nuevas rondas están en pausa.",authOff:"El acceso a la mesa aún no está activo: dirígete a la barra.",
menuLive:"Menú actualizado por el local.",menuLocal:"Menú del local: precios y disponibilidad por confirmar en barra.",
table:"Número de mesa",yourName:"Tu nombre",join:"Unirse a la mesa",joining:"Uniéndote a la mesa…",people:"En la mesa",addPerson:"Añadir persona",orderingAs:"Estás pidiendo como",
inviteNote:"Te han invitado a esta mesa: escribe tu nombre y únete, compartís la misma sesión.",inviteTitle:"Invita a tu mesa",inviteText:"Envía este enlace a los demás de tu mesa: entran en la misma sesión y ven las mismas rondas.",shareInvite:"Compartir enlace de la mesa",copyInvite:"Copiar enlace",copied:"Enlace copiado.",shareText:"Únete a la sesión de nuestra mesa en Scaro Cafè:",
leaveTable:"Salir de esta mesa",leaveConfirm:"¿Salir de esta mesa en este teléfono? Las rondas ya enviadas quedan con el personal.",updateName:"Actualizar nombre",host:"anfitrión",you:"tú",
alertsEnable:"Avísame cuando esté listo",alertsOn:"Aviso de listo activo",alertsText:"Mantén esta página abierta: cuando la ronda esté lista el teléfono vibra y suena.",
connLive:"Actualización en tiempo real activa.",connAuto:"Actualización automática activa.",
hamburger:"Hamburguesas",panini:"Bocadillos del albañil",stuzzicare:"Para picar",bere:"Bebidas",add:"Añadir",atCounter:"precio en barra",
cart:"La ronda",empty:"La ronda está vacía: añade algo del menú.",notes:"Notas",allergies:"Alergias (destacadas para el personal)",
split:"División de la cuenta",own:"Cada uno lo suyo",equal:"Partes iguales",one:"Paga uno por todos",payer:"Paga",pay:"Pago",payNow:"Pago ahora en barra",payPickup:"Pago al recoger",
total:"Total",partial:"total parcial, bebidas en barra",send:"Enviar la ronda al personal",sending:"Enviando…",joinFirst:"Únete primero a la mesa para enviar la ronda.",round:"Ronda",sentOk:"Ronda enviada al personal.",
st_da_confermare:"Enviado · esperando confirmación del personal",st_nuovo:"Confirmado por el personal",st_in_preparazione:"Confirmado · en preparación",st_pronto:"Está listo, ven a la barra",
st_consegnato:"Entregado",st_annullato:"Anulado",st_rifiutato:"Rechazado por el personal",paid:"Pagado",unpaid:"Por pagar",
pager:"Avisador de reserva: pídelo en barra si lo prefieres, el teléfono sigue siendo el canal principal.",
cancelReq:"Solicitar anulación",cancelReason:"Motivo (opcional)",cancelSend:"Enviar solicitud",cancelWait:"Anulación solicitada · esperando al personal",cancelByOther:"Anulación ya solicitada por alguien de tu mesa · esperando al personal",
cancelWithdraw:"Retirar la solicitud",cancelConfirmed:"Anulación confirmada por el personal",cancelRejected:"Anulación rechazada",
refund:"Reembolso en barra",goCounter:"Para anular ahora, dirígete a la barra.",newRound:"Nueva ronda",each:"por persona",
errGeneric:"Algo no ha funcionado. Inténtalo de nuevo en un momento o dirígete a la barra.",errNetwork:"Sin conexión o demasiado lenta: comprueba la red e inténtalo de nuevo, la ronda no se envió dos veces.",errOrdersOff:"Los pedidos no están activos ahora mismo: dirígete a la barra.",errSession:"Sesión de mesa no válida o caducada: vuelve a unirte desde el enlace de la mesa o dirígete a la barra.",errTable:"Esta mesa no está activa para pedidos: comprueba el número o dirígete a la barra.",errTooMany:"Demasiadas rondas o sesiones seguidas: espera un momento e inténtalo de nuevo.",errItem:"Un artículo ya no está disponible o un participante no está en la sesión: revisa la ronda.",errCancel:"Esta ronda ya no se puede anular desde la app: dirígete a la barra.",errCancelAlready:"Ya hay una solicitud de anulación en espera para esta ronda.",errName:"Escribe un nombre válido para unirte a la mesa."}
};
function lang(){try{var l=localStorage.getItem("scaro-lang");if(T[l])return l;}catch(e){}return "it";}
function t(){return T[lang()];}
function eur(n){return "€ "+Number(n||0).toFixed(2).replace(".",",").replace(",00","");}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function uuid(){
  if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();
  var b=new Uint8Array(16);
  if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(b);
  else for(var i=0;i<16;i++)b[i]=Math.floor(Math.random()*256);
  b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;
  var h=Array.prototype.map.call(b,function(x){return ("0"+x.toString(16)).slice(-2);}).join("");
  return h.slice(0,8)+"-"+h.slice(8,12)+"-"+h.slice(12,16)+"-"+h.slice(16,20)+"-"+h.slice(20);
}
var KEY="scaro-order-v2", AUTH_KEY="scaro-table-auth-v1";
var state={table:"",me:"",participants:[],cart:[],orders:[],split:"own",pay:"pay_at_pickup",
  notes:"",allergies:"",liveSession:null,orderingId:"",alertsEnabled:false,pendingSubmit:null};
try{
  var saved=JSON.parse(localStorage.getItem(KEY)||"null");
  if(saved&&typeof saved==="object"){
    Object.keys(state).forEach(function(k){if(saved[k]!==undefined)state[k]=saved[k];});
    if(!Array.isArray(state.cart))state.cart=[];
    if(!Array.isArray(state.orders))state.orders=[];
    if(!Array.isArray(state.participants))state.participants=[];
  }
}catch(e){}
if(state.pay==="pay_now"||state.pay==="pay_at_pickup"){}else state.pay="pay_at_pickup";
var qs=new URLSearchParams(location.search);
var invite={sessionId:qs.get("sessione")||qs.get("session")||"",token:qs.get("invito")||qs.get("invite")||""};
if(qs.get("tavolo"))state.table=qs.get("tavolo").replace(/[^0-9]/g,"").slice(0,3);
if(invite.sessionId||invite.token){
  try{
    var clean=new URL(location.href);
    ["sessione","session","invito","invite"].forEach(function(p){clean.searchParams.delete(p);});
    history.replaceState(null,"",clean.pathname+(clean.search||"")+(clean.hash||""));
  }catch(e){}
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}

/* Stato del collegamento, tenuto fuori dai dati salvati sul telefono. */
var backend={status:"checking",settings:null,menuSource:"local",tables:null,anonAuth:null};
var menuItems=MENU_LOCAL.slice();
var live={session:null,participants:[],orders:[],loaded:false,sig:""};
var auth=null;
try{auth=JSON.parse(localStorage.getItem(AUTH_KEY)||"null");}catch(e){auth=null;}
var uiError="",uiNotice="",sending=false,joining=false,prefsDirty=false;
var cancelBusy={},cancelReasons={},prevOrderStatus={},firstLiveLoad=true;
var settingsTimer=null,liveTimer=null,menuLoadedAt=0,liveFailures=0;

function hasLiveSession(){return !!(state.liveSession&&state.liveSession.sessionId);}
function ordersOn(){return !!(backend.settings&&backend.settings.orders_enabled);}
function kitchenOn(){return !!(backend.settings&&backend.settings.kitchen_open);}
function canCreateLive(){return ordersOn()&&kitchenOn()&&backend.anonAuth!==false;}
function canSubmitLive(){return hasLiveSession()&&ordersOn()&&kitchenOn();}
function myParticipantId(){return state.liveSession?state.liveSession.participantId||"":"";}
function participantById(id){return live.participants.find(function(p){return p.id===id;})||null;}
function orderingName(){
  if(hasLiveSession()){
    var p=participantById(state.orderingId)||participantById(myParticipantId());
    return p?p.display_name:state.me;
  }
  return state.me;
}
function splitToDb(s){return s==="one"?"one_pays":s;}
function splitFromDb(s){return s==="one_pays"?"one":(s||"own");}

function saveAuth(){
  try{
    if(auth)localStorage.setItem(AUTH_KEY,JSON.stringify(auth));
    else localStorage.removeItem(AUTH_KEY);
  }catch(e){}
}
function authExpiresAt(){
  if(!auth)return 0;
  if(auth.expires_at)return Number(auth.expires_at)*1000;
  return Number(auth.obtained_at||0)+Number(auth.expires_in||3600)*1000;
}
function normalizeAuth(data){
  if(!data||!data.access_token)return null;
  return{access_token:data.access_token,refresh_token:data.refresh_token||"",
    expires_in:data.expires_in||3600,expires_at:data.expires_at||null,
    obtained_at:Date.now(),user_id:data.user&&data.user.id?data.user.id:""};
}
function fetchJson(url,opts){
  opts=opts||{};
  var ctrl=window.AbortController?new AbortController():null;
  var timer=ctrl?setTimeout(function(){ctrl.abort();},12000):null;
  var init={method:opts.method||"GET",headers:opts.headers||{}};
  if(ctrl)init.signal=ctrl.signal;
  if(opts.body!==undefined)init.body=JSON.stringify(opts.body);
  return fetch(url,init).then(function(res){
    return res.text().then(function(text){
      var data=null;
      if(text){try{data=JSON.parse(text);}catch(e){data=text;}}
      if(!res.ok){
        var err=new Error((data&&data.message)||(data&&data.msg)||("HTTP "+res.status));
        err.status=res.status;err.code=data&&data.code;err.data=data;
        throw err;
      }
      return data;
    });
  }).finally(function(){if(timer)clearTimeout(timer);});
}
function apiHeaders(useAuth){
  var h={"apikey":SUPABASE_CONFIG.publishableKey,"Content-Type":"application/json","Accept":"application/json"};
  h["Authorization"]="Bearer "+((useAuth&&auth&&auth.access_token)?auth.access_token:SUPABASE_CONFIG.publishableKey);
  return h;
}
function rest(path,opts,retried){
  opts=opts||{};
  return fetchJson(SUPABASE_CONFIG.url+path,{
    method:opts.method||"GET",headers:apiHeaders(opts.auth!==false),body:opts.body
  }).catch(function(err){
    if(err&&err.status===401&&auth&&auth.refresh_token&&!retried){
      return refreshAuth().then(function(){return rest(path,opts,true);});
    }
    throw err;
  });
}
function rpc(name,body){
  return rest("/rest/v1/rpc/"+name,{method:"POST",body:body||{}});
}
function refreshAuth(){
  if(!auth||!auth.refresh_token)return Promise.reject(new Error("no-refresh"));
  return fetchJson(SUPABASE_CONFIG.url+"/auth/v1/token?grant_type=refresh_token",{
    method:"POST",
    headers:{"apikey":SUPABASE_CONFIG.publishableKey,"Content-Type":"application/json"},
    body:{refresh_token:auth.refresh_token}
  }).then(function(data){
    var next=normalizeAuth(data);
    if(!next)throw new Error("auth-refresh");
    auth=next;saveAuth();realtimeSendToken();
    return auth;
  }).catch(function(err){
    if(err&&err.status&&err.status<500){auth=null;saveAuth();}
    throw err;
  });
}
function ensureAuth(){
  if(auth&&auth.access_token&&authExpiresAt()>Date.now()+90000)return Promise.resolve(auth);
  if(auth&&auth.refresh_token){
    return refreshAuth().catch(function(err){
      if(auth&&auth.access_token&&authExpiresAt()>Date.now())return auth;
      if(err&&!err.status)throw err;
      return signInAnonymously();
    });
  }
  return signInAnonymously();
}
function signInAnonymously(){
  return fetchJson(SUPABASE_CONFIG.url+"/auth/v1/signup",{
    method:"POST",
    headers:{"apikey":SUPABASE_CONFIG.publishableKey,"Content-Type":"application/json"},
    body:{}
  }).then(function(data){
    var next=normalizeAuth(data);
    if(!next)throw new Error("auth-anonymous");
    auth=next;saveAuth();backend.anonAuth=true;
    return auth;
  });
}
function checkAnonAuth(){
  return fetchJson(SUPABASE_CONFIG.url+"/auth/v1/settings",{
    headers:{"apikey":SUPABASE_CONFIG.publishableKey}
  }).then(function(data){
    if(data&&data.external&&typeof data.external.anonymous_users==="boolean"){
      backend.anonAuth=data.external.anonymous_users;
    }
  }).catch(function(){});
}
function errorText(err){
  var x=t(),msg=String((err&&err.message)||err||"");
  if(err&&!err.status)return x.errNetwork;
  if(/Anonymous sign-ins are disabled|anonymous.*disabled/i.test(msg))return x.authOff;
  if(msg.indexOf("Ordini non attivi")>=0)return x.errOrdersOff;
  if(/Sessione (non valida|chiusa|non accessibile)|Ordine non accessibile/.test(msg))return x.errSession;
  if(msg.indexOf("Tavolo non attivo")>=0)return x.errTable;
  if(/Tropp|Sessione piena|Limite giri/.test(msg))return x.errTooMany;
  if(/Articolo non disponibile|Partecipante non/.test(msg))return x.errItem;
  if(msg.indexOf("non annullabile")>=0)return x.errCancel;
  if(msg.indexOf("gia in attesa")>=0||msg.indexOf("già in attesa")>=0)return x.errCancelAlready;
  if(msg.indexOf("Nome non valido")>=0)return x.errName;
  if(err&&(err.status===404||err.code==="PGRST205"))return x.backendOff;
  return x.errGeneric;
}
function setError(err){uiError=err?errorText(err):"";if(uiError)uiNotice="";}
function setNotice(msg){uiNotice=msg||"";if(uiNotice)uiError="";}

function mapDbMenu(rows){
  return rows.map(function(r){
    return{id:r.id,slug:r.slug,cat:r.category,name:r.name,description:r.description||"",
      variant:r.variant||null,price:r.price_cents==null?null:r.price_cents/100};
  });
}
function remapCartToMenu(){
  var changed=false;
  state.cart.forEach(function(line){
    var m=menuItems.find(function(i){return (line.slug&&i.slug===line.slug)||
      (i.name===line.name&&(i.variant||null)===(line.variant||null));});
    if(m){
      if(line.menuItemId!==(m.id||null)){line.menuItemId=m.id||null;changed=true;}
      if(line.slug!==m.slug){line.slug=m.slug;changed=true;}
      if(line.price!==m.price){line.price=m.price;changed=true;}
      line.name=m.name;line.variant=m.variant||null;
    }else if(backend.menuSource==="db"&&line.menuItemId){line.menuItemId=null;changed=true;}
  });
  if(changed)save();
}
function loadBackend(){
  var menuFresh=backend.menuSource==="db"&&Date.now()-menuLoadedAt<180000;
  var jobs=[
    rest("/rest/v1/venue_settings?select=name,orders_enabled,kitchen_open&limit=1")
      .then(function(rows){
        backend.settings=Array.isArray(rows)&&rows.length?rows[0]:null;
        backend.status=backend.settings?"ready":"unavailable";
      }).catch(function(){backend.settings=null;backend.status="unavailable";})
  ];
  if(!menuFresh){
    jobs.push(rest("/rest/v1/menu_items?select=id,slug,name,category,description,price_cents,variant,available,sort_order&available=eq.true&order=sort_order.asc")
      .then(function(rows){
        if(Array.isArray(rows)&&rows.length){
          menuItems=mapDbMenu(rows);backend.menuSource="db";menuLoadedAt=Date.now();remapCartToMenu();
        }
      }).catch(function(){}));
  }
  if(!backend.tables){
    jobs.push(rest("/rest/v1/tables?select=number,label,active&active=eq.true&order=number.asc")
      .then(function(rows){if(Array.isArray(rows))backend.tables=rows;}).catch(function(){}));
  }
  return Promise.all(jobs).then(function(){
    if(ordersOn()&&kitchenOn())return checkAnonAuth();
  });
}
function scheduleSettingsCheck(){
  clearTimeout(settingsTimer);
  settingsTimer=setTimeout(function(){
    if(document.hidden){scheduleSettingsCheck();return;}
    var before=JSON.stringify([backend.status,backend.settings,backend.menuSource,backend.anonAuth]);
    loadBackend().then(function(){
      var after=JSON.stringify([backend.status,backend.settings,backend.menuSource,backend.anonAuth]);
      if(before!==after)render();
      scheduleSettingsCheck();
    });
  },45000);
}

function mapDbOrder(o){
  var items=(o.order_items||[]).slice().sort(function(a,b){
    return String(a.created_at||"").localeCompare(String(b.created_at||""));
  }).map(function(l){
    return{name:l.name_snapshot,variant:l.variant_snapshot||null,qty:l.qty,
      price:l.unit_price_cents==null?null:l.unit_price_cents/100,
      person:l.participant_name,participantId:l.participant_id};
  });
  return{id:o.id,code:o.code,roundNumber:o.round_number,tableNumber:o.table_number,
    status:o.status,paymentStatus:o.payment_status,totalKnown:(o.total_known_cents||0)/100,
    totalIsPartial:!!o.total_is_partial,items:items,notes:o.notes||"",
    allergyNotes:o.allergy_notes||"",rejectReason:o.reject_reason||"",
    cancellationRequest:{status:o.cancellation_status||"none",reason:o.cancellation_reason||"",
      decisionReason:o.cancellation_decision_reason||""},
    cancellationBy:o.cancellation_requested_by_participant_id||"",
    refundDueAtCounter:!!o.refund_due_at_counter,
    createdByName:o.created_by_name||"",createdAt:o.created_at||""};
}
function alertReady(order){
  if(navigator.vibrate)navigator.vibrate([250,120,250,120,400]);
  if(state.alertsEnabled){
    try{
      var AC=window.AudioContext||window.webkitAudioContext;
      if(AC){
        var ctx=alertReady.ctx||(alertReady.ctx=new AC());
        if(ctx.state==="suspended")ctx.resume();
        [880,1174].forEach(function(freq,i){
          var osc=ctx.createOscillator(),gain=ctx.createGain();
          osc.frequency.value=freq;osc.type="sine";
          gain.gain.setValueAtTime(0.0001,ctx.currentTime+i*0.28);
          gain.gain.exponentialRampToValueAtTime(0.18,ctx.currentTime+i*0.28+0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+i*0.28+0.24);
          osc.connect(gain);gain.connect(ctx.destination);
          osc.start(ctx.currentTime+i*0.28);osc.stop(ctx.currentTime+i*0.28+0.26);
        });
      }
    }catch(e){}
    try{
      if(window.Notification&&Notification.permission==="granted"&&document.hidden){
        new Notification("Scaro Cafè",{body:t().st_pronto+" · "+order.code});
      }
    }catch(e){}
  }
}
function refreshLiveData(){
  if(!hasLiveSession())return Promise.resolve();
  var sid=state.liveSession.sessionId;
  return ensureAuth().then(function(){
    return Promise.all([
      rest("/rest/v1/table_sessions?id=eq."+encodeURIComponent(sid)+
        "&select=id,table_number,status,split_mode,payment_choice,payer_participant_id,expires_at"),
      rest("/rest/v1/session_participants?session_id=eq."+encodeURIComponent(sid)+
        "&select=id,display_name,is_host,auth_user_id,joined_at&order=joined_at.asc"),
      rest("/rest/v1/orders?session_id=eq."+encodeURIComponent(sid)+
        "&select=*,order_items(*)&order=created_at.asc")
    ]);
  }).then(function(parts){
    var sessions=parts[0],participants=parts[1],orders=parts[2];
    if(!Array.isArray(sessions)||!sessions.length){
      return recoverSession();
    }
    live.session=sessions[0];
    live.participants=Array.isArray(participants)?participants:[];
    live.orders=(Array.isArray(orders)?orders:[]).map(mapDbOrder);
    live.loaded=true;liveFailures=0;
    var mine=live.participants.find(function(p){return p.id===myParticipantId();})||
      live.participants.find(function(p){return auth&&p.auth_user_id===auth.user_id;});
    if(mine){
      state.liveSession.participantId=mine.id;
      if(!state.orderingId||!participantById(state.orderingId))state.orderingId=mine.id;
    }
    state.table=String(live.session.table_number||state.table);
    if(!prefsDirty){
      state.split=splitFromDb(live.session.split_mode);
      state.pay=live.session.payment_choice||state.pay;
    }
    save();
    var readyNow=[];
    live.orders.forEach(function(o){
      if(!firstLiveLoad&&o.status==="pronto"&&prevOrderStatus[o.id]&&prevOrderStatus[o.id]!=="pronto")readyNow.push(o);
      prevOrderStatus[o.id]=o.status;
    });
    firstLiveLoad=false;
    var sig=JSON.stringify([live.session,live.participants,live.orders,state.split,state.pay,state.orderingId]);
    if(sig!==live.sig){live.sig=sig;render();}
    readyNow.forEach(alertReady);
  }).catch(function(err){
    liveFailures++;
    if(!live.loaded){setError(err);render();}
  });
}
function recoverSession(){
  var s=state.liveSession;
  if(!s||!s.inviteToken||!state.me){
    setError(new Error("Sessione non valida"));render();
    return Promise.resolve();
  }
  return rpc("join_table_session",{
    p_session_id:s.sessionId,p_invite_token:s.inviteToken,p_display_name:state.me
  }).then(function(rows){
    var row=Array.isArray(rows)?rows[0]:rows;
    if(row&&row.participant_id)state.liveSession.participantId=row.participant_id;
    save();live.sig="";
    return refreshLiveData();
  }).catch(function(err){setError(err);render();});
}
function inviteLink(){
  var s=state.liveSession;
  if(!s||!s.inviteToken)return "";
  var url=new URL(location.href);
  url.search="";url.hash="";
  url.searchParams.set("tavolo",String(s.tableNumber||state.table||""));
  url.searchParams.set("sessione",s.sessionId);
  url.searchParams.set("invito",s.inviteToken);
  return url.toString();
}
function adoptCartParticipants(){
  state.cart.forEach(function(line){
    var match=live.participants.find(function(p){return p.display_name===line.person;});
    if(match){line.participantId=match.id;line.person=match.display_name;}
    else{line.participantId=myParticipantId();line.person=state.me;}
  });
  save();
}
function joinOrCreateLive(){
  if(joining)return;
  var name=state.me.trim();
  if(!name){setError(new Error("Nome non valido"));render();return;}
  if(!invite.sessionId){
    var num=Number(state.table);
    if(!num){setError(new Error("Tavolo non attivo"));render();return;}
    if(backend.tables&&backend.tables.length&&
       !backend.tables.some(function(tb){return tb.number===num;})){
      setError(new Error("Tavolo non attivo"));render();return;
    }
  }
  joining=true;setError(null);setNotice("");render();
  ensureAuth().then(function(){
    if(invite.sessionId&&invite.token){
      return rpc("join_table_session",{
        p_session_id:invite.sessionId,p_invite_token:invite.token,p_display_name:name
      }).then(function(rows){
        var row=Array.isArray(rows)?rows[0]:rows;
        state.liveSession={sessionId:row.session_id,participantId:row.participant_id,
          tableNumber:row.table_number,inviteToken:invite.token};
      });
    }
    return rpc("create_table_session",{
      p_table_number:Number(state.table),p_display_name:name,
      p_split_mode:splitToDb(state.split),p_payment_choice:state.pay
    }).then(function(rows){
      var row=Array.isArray(rows)?rows[0]:rows;
      state.liveSession={sessionId:row.session_id,participantId:row.participant_id,
        tableNumber:row.table_number,inviteToken:row.invite_token,expiresAt:row.expires_at};
    });
  }).then(function(){
    invite={sessionId:"",token:""};
    state.table=String(state.liveSession.tableNumber||state.table);
    state.orderingId=state.liveSession.participantId;
    firstLiveLoad=true;prevOrderStatus={};live.sig="";
    save();
    return refreshLiveData().then(function(){
      if(backend.menuSource!=="db")return loadBackend();
    }).then(function(){
      adoptCartParticipants();
      if(state.split==="one")return syncPreferences(true);
    });
  }).then(function(){
    joining=false;connectRealtime();scheduleLivePoll();render();
  }).catch(function(err){
    joining=false;setError(err);
    loadBackend().then(function(){render();});
  });
}
function updateLiveName(){
  if(joining||!hasLiveSession())return;
  var name=state.me.trim(),s=state.liveSession;
  if(!name){setError(new Error("Nome non valido"));render();return;}
  if(!s.inviteToken){setError(new Error("Sessione non valida"));render();return;}
  joining=true;render();
  ensureAuth().then(function(){
    return rpc("join_table_session",{
      p_session_id:s.sessionId,p_invite_token:s.inviteToken,p_display_name:name
    });
  }).then(function(){joining=false;live.sig="";return refreshLiveData();})
  .then(function(){render();})
  .catch(function(err){joining=false;setError(err);render();});
}
function leaveTable(){
  disconnectRealtime();
  state.liveSession=null;state.orderingId="";state.pendingSubmit=null;
  live={session:null,participants:[],orders:[],loaded:false,sig:""};
  prevOrderStatus={};firstLiveLoad=true;
  state.cart.forEach(function(l){l.participantId=null;});
  save();setError(null);setNotice("");render();
}
function syncPreferences(force){
  if(!hasLiveSession())return Promise.resolve();
  var payer=state.split==="one"?(state.orderingId||myParticipantId()):null;
  if(!force&&live.session&&splitFromDb(live.session.split_mode)===state.split&&
     live.session.payment_choice===state.pay&&
     (live.session.payer_participant_id||null)===payer){
    prefsDirty=false;return Promise.resolve();
  }
  return ensureAuth().then(function(){
    return rpc("update_session_preferences",{
      p_session_id:state.liveSession.sessionId,
      p_split_mode:splitToDb(state.split),
      p_payment_choice:state.pay,
      p_payer_participant_id:payer
    });
  }).then(function(row){
    prefsDirty=false;
    if(row&&!Array.isArray(row))live.session=row;
    live.sig="";
  });
}
function cartTotals(){
  var total=0,partial=false,per={};
  state.cart.forEach(function(l){
    if(l.price==null){partial=true;}
    else{total+=l.price*l.qty;per[l.person]=(per[l.person]||0)+l.price*l.qty;}
  });
  return{total:total,partial:partial,per:per};
}
function sendLiveRound(){
  if(sending||!state.cart.length)return;
  remapCartToMenu();
  var missing=state.cart.some(function(l){return !l.menuItemId||!l.participantId;});
  if(missing){setError(new Error("Articolo non disponibile"));render();return;}
  var fp=JSON.stringify([state.liveSession.sessionId,state.cart,state.notes,state.allergies,state.split,state.pay,state.orderingId]);
  if(!state.pendingSubmit||state.pendingSubmit.fp!==fp){
    state.pendingSubmit={id:uuid(),fp:fp};save();
  }
  var requestId=state.pendingSubmit.id;
  var items=state.cart.map(function(l){
    return{menu_item_id:l.menuItemId,participant_id:l.participantId,qty:l.qty,notes:""};
  });
  sending=true;setError(null);setNotice("");render();
  syncPreferences(false).then(function(){return ensureAuth();}).then(function(){
    return rpc("submit_order",{
      p_session_id:state.liveSession.sessionId,
      p_client_request_id:requestId,
      p_items:items,
      p_notes:state.notes.slice(0,500),
      p_allergy_notes:state.allergies.slice(0,300)
    });
  }).then(function(){
    state.cart=[];state.notes="";state.allergies="";state.pendingSubmit=null;save();
    sending=false;setNotice(t().sentOk);live.sig="";
    return refreshLiveData();
  }).then(function(){render();})
  .catch(function(err){
    sending=false;setError(err);
    loadBackend().then(function(){render();});
  });
}
function sendRound(){
  if(sending||joining||!state.cart.length)return;
  if(!hasLiveSession()){setNotice(t().joinFirst);render();return;}
  if(backend.settings&&!canSubmitLive()){setError(new Error("Ordini non attivi"));render();return;}
  sendLiveRound();
}
function cancelAction(order,action,reason){
  if(!order||cancelBusy[order.id])return;
  cancelBusy[order.id]=true;setError(null);render();
  ensureAuth().then(function(){
    if(action==="request"){
      return rpc("request_order_cancellation",{p_order_id:order.id,p_reason:reason||null});
    }
    return rpc("withdraw_order_cancellation",{p_order_id:order.id});
  }).then(function(){
    delete cancelBusy[order.id];delete cancelReasons[order.id];live.sig="";
    return refreshLiveData();
  }).then(function(){render();})
  .catch(function(err){
    delete cancelBusy[order.id];setError(err);live.sig="";
    refreshLiveData().then(function(){render();});
  });
}

/* Aggiornamenti dal vivo: canale realtime leggero, con ricarica periodica
   di riserva se il canale non e disponibile. */
var rt={ws:null,connected:false,ref:0,heartbeat:null,reconnect:null,attempts:0,topic:"",refreshQueued:null};
function realtimeSend(obj){
  if(rt.ws&&rt.ws.readyState===1)rt.ws.send(JSON.stringify(obj));
}
function realtimeSendToken(){
  if(rt.connected&&auth&&auth.access_token){
    realtimeSend({topic:rt.topic,event:"access_token",
      payload:{access_token:auth.access_token},ref:String(++rt.ref)});
  }
}
function queueLiveRefresh(){
  clearTimeout(rt.refreshQueued);
  rt.refreshQueued=setTimeout(function(){refreshLiveData();},350);
}
function connectRealtime(){
  if(!hasLiveSession()||!window.WebSocket)return;
  if(rt.ws&&(rt.ws.readyState===0||rt.ws.readyState===1))return;
  ensureAuth().then(function(){
    if(!hasLiveSession())return;
    var sid=state.liveSession.sessionId;
    rt.topic="realtime:scaro-table-"+sid;
    var wsUrl=SUPABASE_CONFIG.url.replace(/^https:/,"wss:").replace(/^http:/,"ws:")+
      "/realtime/v1/websocket?apikey="+encodeURIComponent(SUPABASE_CONFIG.publishableKey)+"&vsn=1.0.0";
    var ws;
    try{ws=new WebSocket(wsUrl);}catch(e){scheduleRealtimeReconnect();return;}
    rt.ws=ws;
    ws.onopen=function(){
      realtimeSend({topic:rt.topic,event:"phx_join",ref:String(++rt.ref),payload:{
        config:{broadcast:{ack:false,self:false},presence:{key:""},postgres_changes:[
          {event:"*",schema:"public",table:"orders",filter:"session_id=eq."+sid},
          {event:"*",schema:"public",table:"session_participants",filter:"session_id=eq."+sid},
          {event:"*",schema:"public",table:"table_sessions",filter:"id=eq."+sid}
        ]},
        access_token:auth.access_token
      }});
      clearInterval(rt.heartbeat);
      rt.heartbeat=setInterval(function(){
        realtimeSend({topic:"phoenix",event:"heartbeat",payload:{},ref:String(++rt.ref)});
      },25000);
    };
    ws.onmessage=function(ev){
      var msg;
      try{msg=JSON.parse(ev.data);}catch(e){return;}
      if(msg.event==="phx_reply"&&msg.payload&&msg.payload.status==="ok"&&msg.topic===rt.topic){
        if(!rt.connected){rt.connected=true;rt.attempts=0;render();}
        queueLiveRefresh();
      }else if(msg.event==="postgres_changes"){
        queueLiveRefresh();
      }else if(msg.event==="phx_error"||msg.event==="phx_close"){
        try{ws.close();}catch(e){}
      }
    };
    ws.onclose=function(){
      clearInterval(rt.heartbeat);
      if(rt.ws===ws)rt.ws=null;
      if(rt.connected){rt.connected=false;render();}
      scheduleRealtimeReconnect();
    };
    ws.onerror=function(){try{ws.close();}catch(e){}};
  }).catch(function(){scheduleRealtimeReconnect();});
}
function scheduleRealtimeReconnect(){
  if(!hasLiveSession())return;
  clearTimeout(rt.reconnect);
  rt.attempts++;
  var wait=Math.min(30000,2000*Math.pow(2,Math.min(rt.attempts,4)));
  rt.reconnect=setTimeout(connectRealtime,wait);
}
function disconnectRealtime(){
  clearTimeout(rt.reconnect);clearInterval(rt.heartbeat);
  rt.connected=false;rt.attempts=0;
  if(rt.ws){var ws=rt.ws;rt.ws=null;ws.onclose=null;try{ws.close();}catch(e){}}
}
function scheduleLivePoll(){
  clearTimeout(liveTimer);
  if(!hasLiveSession())return;
  var wait=rt.connected?20000:6000;
  if(liveFailures>2)wait=Math.min(30000,wait*liveFailures);
  liveTimer=setTimeout(function(){
    if(document.hidden){scheduleLivePoll();return;}
    refreshLiveData().then(scheduleLivePoll);
  },wait);
}

function topTexts(){
  var x=t();
  if(hasLiveSession()){
    if(backend.settings&&!(ordersOn()&&kitchenOn()))return{badge:x.badgePaused,lede:x.ledePaused};
    return{badge:x.badgeLive,lede:x.ledeLive};
  }
  if(ordersOn()&&!kitchenOn())return{badge:x.badgePaused,lede:x.ledePaused};
  if(canCreateLive())return{badge:x.badgeLive,lede:x.ledeLive};
  return{badge:x.badge,lede:x.lede};
}
function statusNotes(){
  var x=t(),notes=[];
  if(backend.status==="checking")notes.push(x.checking);
  else if(backend.status==="unavailable")notes.push(x.backendOff);
  else if(!ordersOn())notes.push(x.ordersOff);
  else if(!kitchenOn())notes.push(x.kitchenClosed);
  else if(backend.anonAuth===false&&!hasLiveSession())notes.push(x.authOff);
  notes.push(backend.menuSource==="db"?x.menuLive:x.menuLocal);
  if(hasLiveSession())notes.push(rt.connected?x.connLive:x.connAuto);
  return notes;
}
function render(){
  var root=document.getElementById("ordRoot");if(!root)return;
  var active=document.activeElement,focusId="",focusVal=null,selStart=null,selEnd=null;
  if(active&&root.contains(active)&&active.id&&/^(INPUT|TEXTAREA)$/.test(active.tagName)){
    focusId=active.id;focusVal=active.value;
    try{selStart=active.selectionStart;selEnd=active.selectionEnd;}catch(e){}
  }
  var x=t(),ct=cartTotals(),top=topTexts(),html="";
  var liveSession=hasLiveSession();
  var submitBlocked=liveSession&&backend.settings&&!(ordersOn()&&kitchenOn());
  html+='<span class="ord-badge">'+esc(top.badge)+'</span><h2 class="section" style="margin-top:10px">'+esc(x.title)+'</h2><p class="lede">'+esc(top.lede)+'</p>';
  html+='<p class="ord-note">'+statusNotes().map(esc).join(" ")+'</p>';
  if(uiError)html+='<div class="ord-error" role="alert">'+esc(uiError)+'</div>';
  if(uiNotice)html+='<div class="ord-notice" role="status">'+esc(uiNotice)+'</div>';
  html+='<div class="ord-card"><h3>'+esc(x.dlTitle)+'</h3>'
    +'<button type="button" class="ord-send" disabled aria-disabled="true">'+esc(x.dlAndroid)+'</button>'
    +'<p class="ord-note">'+esc(x.dlSoon)+'</p><p class="ord-note">'+esc(x.dlWeb)+'</p>'
    +'<p class="ord-note">'+esc(x.dlStaff)+'</p></div>';
  html+='<div class="ord-card"><div class="ord-row">'
    +'<div class="ord-field"><label>'+esc(x.table)+'</label><input id="ordTable" inputmode="numeric" value="'+esc(state.table)+'"'+((liveSession||(invite.sessionId&&canCreateLive()))?' disabled':'')+'></div>'
    +'<div class="ord-field"><label>'+esc(x.yourName)+'</label><input id="ordName" value="'+esc(state.me)+'" placeholder="Es. Maria" maxlength="40"></div></div>';
  if(liveSession){
    html+='<p class="ord-note" style="margin:12px 0 4px"><b>'+esc(x.people)+'</b> · '+esc(x.orderingAs)+' <b>'+esc(orderingName())+'</b></p><div class="ord-people">'
      +live.participants.map(function(p){
          var label=p.display_name+(p.id===myParticipantId()?" ("+x.you+")":"")+(p.is_host?" · "+x.host:"");
          return '<button type="button" class="ord-person" data-participant="'+esc(p.id)+'" aria-pressed="'+(p.id===state.orderingId)+'">'+esc(label)+'</button>';
        }).join("")
      +'</div>';
    if(inviteLink()){
      html+='<p class="ord-note" style="margin-top:14px"><b>'+esc(x.inviteTitle)+'</b><br>'+esc(x.inviteText)+'</p>'
        +'<div class="ord-row"><button type="button" class="ord-ghost" id="ordShare">'+esc(x.shareInvite)+'</button>'
        +'<button type="button" class="ord-ghost" id="ordCopy">'+esc(x.copyInvite)+'</button></div>';
    }
    html+='<p class="ord-note" style="margin-top:14px">'+esc(x.alertsText)+'</p>'
      +'<div class="ord-row"><button type="button" class="ord-ghost" id="ordAlerts" aria-pressed="'+!!state.alertsEnabled+'">'+esc(state.alertsEnabled?x.alertsOn:x.alertsEnable)+'</button>'
      +'<button type="button" class="ord-ghost" id="ordUpdateName" '+(joining?'disabled':'')+'>'+esc(x.updateName)+'</button>'
      +'<button type="button" class="ord-ghost" id="ordLeave">'+esc(x.leaveTable)+'</button></div>';
  }else{
    if(invite.sessionId&&canCreateLive())html+='<p class="ord-note" style="margin-top:12px">'+esc(x.inviteNote)+'</p>';
    html+='<button type="button" class="ord-send" id="ordJoin" '+(joining?'disabled':'')+'>'
      +esc(joining?x.joining:x.join)+'</button>';
  }
  html+='</div>';
  var cats=["hamburger","panini","stuzzicare","bere"];
  menuItems.forEach(function(m){if(cats.indexOf(m.cat)<0)cats.push(m.cat);});
  cats.forEach(function(cat){
    var items=menuItems.filter(function(m){return m.cat===cat;});
    if(!items.length)return;
    html+='<h3 class="ord-cat">'+esc(x[cat]||cat)+'</h3>';
    items.forEach(function(m){
      var idx=menuItems.indexOf(m);
      html+='<div class="ord-item"><span class="grow"><b>'+esc(m.name)+(m.variant?' · € '+esc(m.variant):'')+'</b>'
        +(m.description?'<br><small class="ord-desc">'+esc(m.description)+'</small>':'')+'</span>'
        +'<span class="ord-price">'+(m.price==null?esc(x.atCounter):eur(m.price))+'</span>'
        +'<button type="button" class="ord-add" data-add="'+idx+'" '+((state.me||liveSession)&&!joining?'':'disabled style="opacity:.45"')+'>'+esc(x.add)+'</button></div>';
    });
  });
  html+='<div class="ord-card"><h3>'+esc(x.cart)+'</h3>';
  if(!state.cart.length)html+='<p class="ord-note">'+esc(x.empty)+'</p>';
  state.cart.forEach(function(l,i){
    html+='<div class="ord-line"><span class="grow"><b>'+esc(l.name)+(l.variant?' · € '+esc(l.variant):'')+'</b><br><small>'+esc(l.person)+(l.price==null?' · '+esc(x.atCounter):'')+'</small></span>'
      +'<span class="ord-qty"><button type="button" data-dec="'+i+'">−</button> '+l.qty+' <button type="button" data-inc="'+i+'">+</button></span>'
      +'<span class="ord-price">'+(l.price==null?'—':eur(l.price*l.qty))+'</span></div>';
  });
  if(state.cart.length){
    var peopleCount=liveSession?Math.max(live.participants.length,1):Math.max(state.participants.length,1);
    var perLine=Object.keys(ct.per).map(function(p){return esc(p)+': '+eur(ct.per[p]);}).join(' · ');
    html+='<div class="ord-field" style="margin-top:12px"><label>'+esc(x.notes)+'</label><textarea id="ordNotes" rows="2" maxlength="500">'+esc(state.notes)+'</textarea></div>'
      +'<div class="ord-field"><label>'+esc(x.allergies)+'</label><input id="ordAllergies" value="'+esc(state.allergies)+'" maxlength="300"></div>'
      +'<p class="ord-note"><b>'+esc(x.split)+'</b></p><div class="ord-radio">'
      +[['own',x.own],['equal',x.equal],['one',x.one]].map(function(o){return '<label><input type="radio" name="ordSplit" value="'+o[0]+'" '+(state.split===o[0]?'checked':'')+'> '+esc(o[1])+'</label>';}).join("")
      +'</div>'
      +(state.split==='one'?'<p class="ord-note">'+esc(x.payer)+': <b>'+esc(orderingName()||state.me)+'</b></p>':'')
      +'<p class="ord-note"><b>'+esc(x.pay)+'</b></p><div class="ord-radio">'
      +[['pay_now',x.payNow],['pay_at_pickup',x.payPickup]].map(function(o){return '<label><input type="radio" name="ordPay" value="'+o[0]+'" '+(state.pay===o[0]?'checked':'')+'> '+esc(o[1])+'</label>';}).join("")
      +'</div>'
      +(perLine?'<p class="ord-note">'+perLine+(state.split==='equal'?' · '+eur(ct.total/peopleCount)+' '+esc(x.each):'')+'</p>':'')
      +'<div class="ord-total"><span>'+esc(x.total)+'</span><span>'+eur(ct.total)+(ct.partial?' <small>('+esc(x.partial)+')</small>':'')+'</span></div>';
    if(!liveSession){
      html+='<p class="ord-note">'+esc(x.joinFirst)+'</p>'
        +'<button type="button" class="ord-send" id="ordSend" disabled>'+esc(x.send)+'</button>';
    }else{
      if(submitBlocked)html+='<p class="ord-note">'+esc(ordersOn()?x.kitchenClosed:x.ordersOff)+'</p>';
      html+='<button type="button" class="ord-send" id="ordSend" '+((!sending&&!submitBlocked)?'':'disabled')+'>'+esc(sending?x.sending:x.send)+'</button>';
    }
  }
  html+='</div>';
  var orders=liveSession?live.orders:[];
  orders.slice().reverse().forEach(function(o){
    var cr=o.cancellationRequest||{status:"none",reason:"",decisionReason:""};
    var busy=!!cancelBusy[o.id];
    html+='<div class="ord-card"><h3>'+esc(x.round)+' '+o.roundNumber+' · '+esc(o.code)+' · '+esc(x.table)+' '+esc(o.tableNumber)+'</h3>';
    if(o.status==="pronto")html+='<div class="ord-alert">'+esc(x.st_pronto)+'</div>';
    html+='<p class="ord-status">'+esc(x["st_"+o.status]||o.status)+' · '+esc(o.paymentStatus==="paid"?x.paid:x.unpaid)+' · '+eur(o.totalKnown)+(o.totalIsPartial?' ('+esc(x.partial)+')':'')+'</p>'
      +(o.items||[]).map(function(l){return '<div class="ord-line"><span class="grow">'+l.qty+' × <b>'+esc(l.name)+'</b><br><small>'+esc(l.person||l.participantName||"")+'</small></span><span class="ord-price">'+(l.price==null?esc(x.atCounter):eur(l.price*l.qty))+'</span></div>';}).join("")
      +(o.allergyNotes?'<p class="ord-note"><b>'+esc(x.allergies)+':</b> '+esc(o.allergyNotes)+'</p>':'')
      +(o.notes?'<p class="ord-note">'+esc(o.notes)+'</p>':'')
      +(o.status==="rifiutato"&&o.rejectReason?'<p class="ord-note">'+esc(o.rejectReason)+'</p>':'')
      +'<p class="ord-note">'+esc(x.pager)+'</p>';
    if(cr.status==="requested"){
      var mine=o.cancellationBy===myParticipantId();
      html+='<p class="ord-status">'+esc(mine?x.cancelWait:x.cancelByOther)+(cr.reason?' · '+esc(cr.reason):'')+'</p>';
      if(mine)html+='<button type="button" class="ord-ghost" data-cancel-withdraw="'+esc(o.id)+'" '+(busy?'disabled':'')+'>'+esc(x.cancelWithdraw)+'</button>';
    }else if(cr.status==="confirmed"||o.status==="annullato"){
      html+='<p class="ord-status">'+esc(x.cancelConfirmed)+(o.refundDueAtCounter?' · '+esc(x.refund):'')+'</p>';
    }else if(cr.status==="rejected"){
      html+='<p class="ord-status">'+esc(x.cancelRejected)+(cr.decisionReason?' · '+esc(cr.decisionReason):'')+'</p>';
    }
    var cancellable=["da_confermare","nuovo","in_preparazione"].indexOf(o.status)>=0;
    if(cr.status!=="requested"&&o.status!=="annullato"){
      if(o.status==="pronto"||o.status==="consegnato"){
        html+='<p class="ord-note">'+esc(x.goCounter)+'</p>';
      }else if(cancellable){
        html+='<div class="ord-row" style="margin-top:10px"><div class="ord-field"><input id="cancelReason-'+esc(o.id)+'" data-cancel-reason="'+esc(o.id)+'" placeholder="'+esc(x.cancelReason)+'" maxlength="300" value="'+esc(cancelReasons[o.id]||"")+'"></div>'
          +'<button type="button" class="ord-danger" data-cancel-req="'+esc(o.id)+'" '+(busy?'disabled':'')+'>'+esc(x.cancelReq)+'</button></div>';
      }
    }
    html+='</div>';
  });
  root.innerHTML=html;
  bind(root);
  if(focusId){
    var el=document.getElementById(focusId);
    if(el){
      if(focusVal!==null&&el.value!==focusVal)el.value=focusVal;
      el.focus();
      if(selStart!==null&&el.setSelectionRange){try{el.setSelectionRange(selStart,selEnd);}catch(e){}}
    }
  }
}
function findOrder(id){
  return live.orders.find(function(o){return o.id===id;})||
    state.orders.find(function(o){return o.id===id;})||null;
}
function copyText(text){
  if(navigator.clipboard&&navigator.clipboard.writeText){
    return navigator.clipboard.writeText(text);
  }
  return new Promise(function(resolve,reject){
    var ta=document.createElement("textarea");
    ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
    document.body.appendChild(ta);ta.select();
    try{document.execCommand("copy");resolve();}catch(e){reject(e);}
    document.body.removeChild(ta);
  });
}

function bind(root){
  var q=function(s){return root.querySelector(s);},qa=function(s){return root.querySelectorAll(s);};
  var table=q("#ordTable"),name=q("#ordName");
  if(table)table.addEventListener("input",function(){state.table=table.value.replace(/[^0-9]/g,"").slice(0,3);save();});
  if(name){
    name.addEventListener("input",function(){state.me=name.value.trim().slice(0,40);save();});
    name.addEventListener("change",function(){render();});
  }
  var join=q("#ordJoin");
  if(join)join.addEventListener("click",function(){
    if(!state.me||(!state.table&&!invite.sessionId)){setError(new Error(state.me?"Tavolo non attivo":"Nome non valido"));render();return;}
    joinOrCreateLive();
  });
  qa("[data-person]").forEach(function(b){b.addEventListener("click",function(){state.me=b.dataset.person;save();render();});});
  qa("[data-participant]").forEach(function(b){b.addEventListener("click",function(){
    state.orderingId=b.dataset.participant;save();
    if(state.split==="one"){prefsDirty=true;syncPreferences(false).catch(function(err){setError(err);render();});}
    render();
  });});
  var addP=q("#ordAddPerson");
  if(addP)addP.addEventListener("click",function(){
    var v=q("#ordNewPerson").value.trim().slice(0,40);if(!v)return;
    if(state.participants.indexOf(v)<0)state.participants.push(v);
    state.me=v;save();render();
  });
  var share=q("#ordShare"),copy=q("#ordCopy");
  if(share)share.addEventListener("click",function(){
    var link=inviteLink();
    if(navigator.share){
      navigator.share({title:"Scaro Cafè",text:t().shareText,url:link}).catch(function(){});
    }else{
      copyText(link).then(function(){setNotice(t().copied);render();}).catch(function(){});
    }
  });
  if(copy)copy.addEventListener("click",function(){
    copyText(inviteLink()).then(function(){setNotice(t().copied);render();})
      .catch(function(){setError(new Error("copy"));render();});
  });
  var alerts=q("#ordAlerts");
  if(alerts)alerts.addEventListener("click",function(){
    state.alertsEnabled=!state.alertsEnabled;save();
    if(state.alertsEnabled){
      if(navigator.vibrate)navigator.vibrate(60);
      try{
        if(window.Notification&&Notification.permission==="default")Notification.requestPermission();
      }catch(e){}
    }
    render();
  });
  var upd=q("#ordUpdateName");
  if(upd)upd.addEventListener("click",updateLiveName);
  var leave=q("#ordLeave");
  if(leave)leave.addEventListener("click",function(){
    if(window.confirm(t().leaveConfirm))leaveTable();
  });
  qa("[data-add]").forEach(function(b){b.addEventListener("click",function(){
    var m=menuItems[Number(b.dataset.add)];if(!m)return;
    var person=orderingName(),pid=hasLiveSession()?state.orderingId:null;
    if(!person)return;
    var line=state.cart.find(function(l){
      return (l.slug?l.slug===m.slug:l.name===m.name&&(l.variant||null)===(m.variant||null))&&
        (pid?l.participantId===pid:l.person===person);
    });
    if(line)line.qty=Math.min(50,line.qty+1);
    else state.cart.push({menuItemId:m.id||null,slug:m.slug||null,name:m.name,
      variant:m.variant||null,price:m.price,qty:1,person:person,participantId:pid});
    save();render();
  });});
  qa("[data-inc]").forEach(function(b){b.addEventListener("click",function(){
    var l=state.cart[Number(b.dataset.inc)];l.qty=Math.min(50,l.qty+1);save();render();
  });});
  qa("[data-dec]").forEach(function(b){b.addEventListener("click",function(){
    var i=Number(b.dataset.dec);state.cart[i].qty--;if(state.cart[i].qty<1)state.cart.splice(i,1);save();render();
  });});
  var notes=q("#ordNotes"),all=q("#ordAllergies");
  if(notes)notes.addEventListener("input",function(){state.notes=notes.value.slice(0,500);save();});
  if(all)all.addEventListener("input",function(){state.allergies=all.value.slice(0,300);save();});
  function prefsChanged(){
    save();
    if(hasLiveSession()){
      prefsDirty=true;
      syncPreferences(false).then(function(){render();})
        .catch(function(err){setError(err);render();});
    }
    render();
  }
  qa("input[name=ordSplit]").forEach(function(r){r.addEventListener("change",function(){state.split=r.value;prefsChanged();});});
  qa("input[name=ordPay]").forEach(function(r){r.addEventListener("change",function(){state.pay=r.value;prefsChanged();});});
  var send=q("#ordSend");
  if(send)send.addEventListener("click",function(){send.disabled=true;sendRound();});
  qa("[data-cancel-reason]").forEach(function(inp){
    inp.addEventListener("input",function(){cancelReasons[inp.dataset.cancelReason]=inp.value.slice(0,300);});
  });
  qa("[data-cancel-req]").forEach(function(b){b.addEventListener("click",function(){
    var o=findOrder(b.dataset.cancelReq);
    cancelAction(o,"request",(cancelReasons[b.dataset.cancelReq]||"").trim());
  });});
  qa("[data-cancel-withdraw]").forEach(function(b){b.addEventListener("click",function(){
    cancelAction(findOrder(b.dataset.cancelWithdraw),"withdraw","");
  });});
}
document.querySelectorAll(".lang button").forEach(function(b){
  b.addEventListener("click",function(){setTimeout(render,0);});
});
document.addEventListener("visibilitychange",function(){
  if(document.hidden)return;
  loadBackend().then(function(){render();});
  if(hasLiveSession()){refreshLiveData();connectRealtime();}
});
window.addEventListener("online",function(){
  loadBackend().then(function(){render();});
  if(hasLiveSession()){refreshLiveData();connectRealtime();}
});
render();
if(qs.get("tavolo")||invite.sessionId||hasLiveSession()){
  setTimeout(function(){
    document.querySelectorAll(".screen").forEach(function(s){s.classList.toggle("active",s.id==="screen-ordina");});
    document.querySelectorAll("[data-tab]").forEach(function(b){b.setAttribute("aria-selected",b.dataset.tab==="ordina"?"true":"false");});
  },0);
}
loadBackend().then(function(){
  render();
  if(hasLiveSession()){
    refreshLiveData().then(function(){connectRealtime();scheduleLivePoll();});
  }
  scheduleSettingsCheck();
});
})();
