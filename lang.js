// English / Spanish switch for the home page (Dec 31, 2026).
// The page is written in English. This swaps every visible line for its Spanish line, and back.
// The choice is kept on the visitor's device, so it stays after a reload.
// Brand names stay as they are: Blu, Blu Dog, Oli Black, CASES, Assistant One, BLUDORANT, Kitty Detector, Power Hub, Blu Dog Coin.
(function(){
var T={
"Two tripods that set up anywhere":"Dos tripiés que se arman donde sea",
"The two things that make the Blu case different.":"Las dos cosas que hacen diferente al estuche Blu.",
"Your own alarm hub on the front door, with two motion sensors, a 360 camera and a 12 volt backup battery that keeps it on. Every door and locker locks with a key.":"Tu propia central de alarma en la puerta delantera, con dos sensores de movimiento, una cámara 360 y una batería de respaldo de 12 voltios que la mantiene encendida. Cada puerta y cada casillero cierra con llave.",
"Being designed to handle rain and road spray on a moped.":"Lo estamos diseñando para aguantar la lluvia y el agua del camino en moto.",
"Tripods":"Tripiés",
"Two tripods ride in the side bricks, on every case. Each stands 5 feet tall on flip-lock legs, with a ball head, a phone clamp with a side camera insert, a cue rest and a camera mount. Film your match, hold your phone or camera, and set up anywhere.":"Cada estuche trae dos tripiés guardados en los bloques de los lados. Cada uno mide 5 pies (1.5 m) de alto, con patas de seguro abatible, cabeza de bola, pinza para celular con inserto lateral para cámara, apoyo para el taco y montura para cámara. Graba tu partida, sostén tu celular o tu cámara y ármalo donde sea.",
"On every case":"En cada estuche",
"Security: the top front door of the Blu case open with the alarm hub mounted on it and the backup battery inside":"Seguridad: la puerta delantera de arriba del estuche Blu abierta, con la central de alarma montada y la batería de respaldo adentro",
"Tripods: a printed tripod with a ball head, a phone clamp, a cue rest and a camera mount":"Tripiés: un tripié impreso con cabeza de bola, pinza para celular, apoyo para el taco y montura para cámara",
"The top door holds your alarm hub: two motion sensors, a 360 camera, and a 12 volt backup battery inside to keep it on.":"La puerta de arriba lleva tu central de alarma: dos sensores de movimiento, una cámara 360 y una batería de respaldo de 12 voltios adentro para que siga encendida.",
"Two tripods on every case. 5 feet tall, flip-lock legs, ball head, phone clamp, cue rest and camera mount. Film, stream or set up anywhere.":"Dos tripiés en cada estuche. 5 pies (1.5 m) de alto, patas de seguro abatible, cabeza de bola, pinza para celular, apoyo para el taco y montura para cámara. Graba, transmite o ármalo donde sea.",
// top of the page
"The case":"El estuche","Modules":"Módulos","Models":"Modelos","Giveaway":"Sorteo","More":"Más","Pre-order list":"Lista de preventa",
"Free preview: no token, no wallet, no gas fees. Look around.":"Vista previa gratis: sin token, sin wallet, sin comisiones de gas. Échale un vistazo.",
"A modular rolling pool cue case, printed and built by Oli Black. The newest and only case with:":"Un estuche rodante y modular para tacos de billar, impreso y armado por Oli Black. El más nuevo y el único con:",
"Security and protection, ready to go":"Seguridad y protección, listo para usarse",
"Projection for training":"Proyección para entrenar",
"Live streaming, stream ready":"Transmisión en vivo, listo para stream",
"Referee ready":"Listo para arbitrar",
"Ready to build":"Listo para fabricarse",
"Custom designs available":"Diseños personalizados disponibles",
"Join the pre-order list":"Únete a la lista de preventa",
"Giveaway signup":"Regístrate al sorteo",
"Images are representative of the planned build. Final production appearance and specifications may vary slightly.":"Las imágenes representan la construcción planeada. La apariencia y las especificaciones finales de producción pueden variar ligeramente.",
"Every picture here comes from the real 3D model of the case: black with lime green diamond edges, M3 hardware, a Blu stamp on every piece.":"Cada imagen aquí sale del modelo 3D real del estuche: negro con bordes de diamante verde lima, tornillería M3 y un sello Blu en cada pieza.",
"Closed and locked":"Cerrado y con llave","Front doors open":"Puertas delanteras abiertas","Back lockers and lid open":"Casilleros traseros y tapa abiertos",
// modules
"Each one is part of the actual build, not just a concept.":"Cada uno es parte de la construcción real, no solo un concepto.",
"Safe box":"Caja fuerte",
"The bottom front door has its own key lock, for your wallet, keys and phone.":"La puerta delantera de abajo tiene su propia chapa con llave, para tu cartera, tus llaves y tu celular.",
"Security":"Seguridad","Built in":"Integrado","Alarm model":"Modelo con alarma","Accessory boxes":"Cajas para accesorios","Stream ready":"Listo para stream","Custom":"Personalizado",
"Lunchbox tray":"Charola lonchera",
"The middle door folds down into a tray for food, with a ring that holds your cup or can.":"La puerta de en medio se abate y queda como charola para comida, con un aro que sostiene tu vaso o tu lata.",
"Electronics and alarm":"Electrónica y alarma",
"The top door holds the alarm hub kit, with a backup battery inside to keep it on.":"La puerta de arriba lleva el kit de la central de alarma, con una batería de respaldo adentro para que siga encendida.",
"Back lockers":"Casilleros traseros",
"Three locking lockers on the back: a 14 inch laptop, an iPad and two phones.":"Tres casilleros con llave atrás: para una laptop de 14 pulgadas, un iPad y dos celulares.",
"Lockboxes":"Cajitas con llave",
"Two small locking boxes under the lid for chalk, tips and small gear.":"Dos cajitas con llave debajo de la tapa para tiza, puntas y accesorios chicos.",
"Action camera clip":"Clip para cámara de acción",
"Slides up out of either top corner. A standard three-finger action camera mount, flush when packed.":"Sale deslizándose de cualquiera de las esquinas de arriba. Montura estándar de tres dedos para cámara de acción, queda al ras cuando lo guardas.",
"Phone tripod":"Tripié para celular",
"Two tripods ride in the side bricks. Ball head, phone clamp, a cue rest and a camera mount.":"Dos tripiés van guardados en los bloques de los lados. Cabeza de bola, pinza para celular, apoyo para el taco y montura para cámara.",
"Boom rig":"Brazo boom",
"A tall rig with a boom arm and a gimbal mount up high, to hang a phone or a small projector over the table.":"Un soporte alto con brazo boom y montura para gimbal arriba, para colgar un celular o un proyector chico sobre la mesa.",
"Jump handle box":"Caja para el mango de salto",
"A tall, thin box that hangs inside a side brick and holds your jump cue handle.":"Una caja alta y delgada que cuelga dentro de un bloque lateral y guarda el mango de tu taco de salto.",
"Backpack mode":"Modo mochila",
"Soft back pads, shoulder pads and strap loops, so you can wear it.":"Almohadillas suaves para la espalda, hombreras y presillas para correas, para que lo cargues en la espalda.",
"Wheels and pull handle":"Ruedas y asa para jalar",
"Two wheels and a pull handle. It rolls like a carry-on.":"Dos ruedas y un asa para jalar. Rueda como maleta de mano.",
"Prosthetic locker":"Casillero para prótesis",
"A tall locker with its own key lock, in place of the safe box and lunchbox. Soft holders are shaped to fit your own prosthetic arm. Still being designed, not tested yet.":"Un casillero alto con su propia chapa, en lugar de la caja fuerte y la lonchera. Los soportes suaves se hacen a la forma de tu propia prótesis de brazo. Todavía lo estamos diseñando y aún no está probado.",
"Option, coming soon":"Opción, próximamente",
"Prosthetic locker: the tall front door of the Blu case open, with a stand-in prosthetic arm held by soft holders and two lime green straps":"Casillero para prótesis: la puerta alta del estuche Blu abierta, con una prótesis de brazo de muestra sujeta con soportes suaves y dos correas verde lima",
"Custom designs":"Diseños personalizados",
"Every door has a flat pocket for a full-color custom skin, made to your design.":"Cada puerta tiene un hueco plano para un vinil personalizado a todo color, hecho con tu diseño.",
// models
"Tell us which one you want on the pre-order list. Prices come later.":"Dinos cuál quieres en la lista de preventa. Los precios vienen después.",
"Base":"Base","Alarm":"Alarma","Tester":"Probador",
"The rolling case with every locking door, the lockers, the tripods and the camera clips.":"El estuche rodante con todas las puertas con llave, los casilleros, los tripiés y los clips para cámara.",
"Everything in the Base, plus the alarm hub kit and backup battery behind the front electronics door.":"Todo lo de la Base, más el kit de la central de alarma y la batería de respaldo detrás de la puerta delantera de electrónica.",
"Want to try an early case and tell us what works? Pick Tester on the list.":"¿Quieres probar uno de los primeros estuches y decirnos qué funciona? Escoge Probador en la lista.",
// pre-order form
"Join the list and be first in line. It's free and you don't pay anything now.":"Únete a la lista y sé de los primeros. Es gratis y no pagas nada ahora.",
"Name":"Nombre","Phone or WhatsApp":"Teléfono o WhatsApp","City":"Ciudad","Where do you play?":"¿Dónde juegas?",
"Do you film your training?":"¿Grabas tus entrenamientos?","Yes":"Sí","No":"No","Which one interests you?":"¿Cuál te interesa?","Notes":"Notas",
"Join the list":"Unirme a la lista",
"Your signup goes to Oli Black on WhatsApp, and it's only used for the Blu case list.":"Tu registro le llega a Oli Black por WhatsApp y solo se usa para la lista del estuche Blu.",
"You're almost on the list!":"¡Ya casi estás en la lista!",
"We opened WhatsApp with your signup filled in.":"Abrimos WhatsApp con tu registro ya escrito.",
"Tap Send in WhatsApp to finish your signup.":"Toca Enviar en WhatsApp para terminar tu registro.",
"Open WhatsApp to send":"Abrir WhatsApp para enviar",
"WhatsApp didn't open? Tap the button above.":"¿No se abrió WhatsApp? Toca el botón de arriba.",
"How it works":"Cómo funciona","1. Fill in the form.":"1. Llena el formulario.","2. WhatsApp opens with your signup.":"2. Se abre WhatsApp con tu registro.","3. Tap Send. You're on the list.":"3. Toca Enviar. Ya estás en la lista.",
"Spread the word":"Corre la voz","Share":"Compartir",
// giveaway
"We may give away a Blu case. Sign up to hear first if it happens. No purchase needed. No tokens, no wallet, no gas fees.":"Puede que regalemos un estuche Blu. Regístrate para enterarte primero si pasa. No necesitas comprar nada. Sin tokens, sin wallet, sin comisiones de gas.",
"Sign me up":"Regístrame",
"Signing up is only interest. It isn't an entry and there are no rules or prizes yet.":"Registrarte solo muestra tu interés. No es una participación y todavía no hay reglas ni premios.",
"Almost done!":"¡Ya casi!","We opened WhatsApp with your giveaway signup.":"Abrimos WhatsApp con tu registro al sorteo.",
// more from Oli Black
"More from Oli Black":"Más de Oli Black",
"A wearable helper that keeps you safe. It can show you the way out of a house: walk away from red, toward green.":"Un asistente que te pones y que te cuida. Te puede enseñar la salida de una casa: aléjate del rojo y ve hacia el verde.",
"The leather case holds your BLUDORANT. Kitty Detector, the carbon monoxide alarm, comes standard. This is a concept design.":"El estuche de piel guarda tu BLUDORANT. Kitty Detector, la alarma de monóxido de carbono, viene incluida. Es un diseño conceptual.",
"Try the escape plan":"Prueba el plan de escape","Coming soon":"Muy pronto","Something new is coming.":"Algo nuevo viene en camino.",
"Front":"Frente","Back":"Atrás","Concept design, drawn from my working mock-up.":"Diseño conceptual, dibujado de mi prototipo que ya funciona.",
"Leave your cues. Keep an eye on them.":"Deja tus tacos. Tenlos vigilados.",
"Assistant One for pool players. It holds the case you already own, streams your match and watches your things when you walk away.":"Assistant One para jugadores de billar. Sostiene el estuche que ya tienes, transmite tu partida y vigila tus cosas cuando te alejas.",
"Holds your own case, locked":"Sostiene tu propio estuche, con llave","Siren and keypad":"Sirena y teclado","Live camera":"Cámara en vivo","Scoreboard":"Marcador",
"Hot and cold cups":"Vasos para frío y caliente","Video saved locally":"Video guardado en el equipo",
"This is a concept design. The alarm kit is next.":"Es un diseño conceptual. Lo que sigue es el kit de alarma.",
"Check it from your phone":"Revísalo desde tu celular","See your cues live. Know every piece is still there.":"Ve tus tacos en vivo. Asegúrate de que cada pieza sigue ahí.",
"The real one, in testing":"El de verdad, en pruebas",
"My working rig, with the alarm, the camera and the things players really leave by the table.":"Mi equipo funcionando, con la alarma, la cámara y las cosas que los jugadores de verdad dejan junto a la mesa.",
"The alarm kit":"El kit de alarma",
"One sling bag, five pieces: keypad, pan-tilt camera, door sensors, Kitty Detector and the bag itself. Your data stays local.":"Una bolsa cruzada, cinco piezas: teclado, cámara que gira, sensores de puerta, Kitty Detector y la bolsa misma. Tus datos se quedan contigo.",
"See the alarm kit":"Ver el kit de alarma","Snap on what you need":"Engancha lo que necesites","Every part snaps on and locks.":"Cada pieza se engancha y se asegura.",
"A carbon monoxide alarm, standard on every Assistant One. Motel rooms don't always have one. It has its own battery and stays on the charger.":"Una alarma de monóxido de carbono, incluida en cada Assistant One. Los cuartos de motel no siempre tienen una. Tiene su propia batería y se queda en el cargador.",
"12 volt power for many devices at once. Add the 110 option to run a fan.":"Corriente de 12 voltios para muchos aparatos a la vez. Agrega la opción de 110 para conectar un ventilador.",
"Leather case":"Estuche de piel","Black leather, checkerboard stitching, velvet inside. Made for BLUDORANT.":"Piel negra, costura de cuadros, terciopelo por dentro. Hecho para BLUDORANT.",
"Concept designs. Not for sale yet.":"Diseños conceptuales. Todavía no están a la venta.",
"Hot pink":"Rosa fuerte","Color deodorant you wear like makeup. Pick a color.":"Desodorante de color que usas como maquillaje. Escoge un color.",
"Teal blue":"Azul turquesa","Black":"Negro","Coming soon.":"Muy pronto.","This is the design. The formula is still in the works.":"Este es el diseño. La fórmula todavía está en proceso.",
"A coin for trading skills, crafts and help. You do something good, you get a coin. No set price.":"Una moneda para intercambiar habilidades, artesanías y ayuda. Haces algo bueno y recibes una moneda. Sin precio fijo.",
"Open Blu Dog Coin":"Abrir Blu Dog Coin","Look for the tag":"Busca la etiqueta","If it has this tag, it came off my board.":"Si tiene esta etiqueta, salió de mi mesa de trabajo.","On the board":"En la mesa de trabajo",
"© 2026 Oli Black. All rights reserved.":"© 2026 Oli Black. Todos los derechos reservados.",
"The Blu case":"El estuche Blu","Contact":"Contacto","Message me on WhatsApp":"Escríbeme por WhatsApp","Share this site":"Comparte este sitio",
// attributes
"Sections":"Secciones","Footer":"Pie de página","Pool hall or league":"Billar o liga","Custom colors, questions, anything":"Colores personalizados, preguntas, lo que sea",
"Coming soon. An old black and white TV screen fading in and out.":"Muy pronto. Una tele vieja en blanco y negro que aparece y desaparece.",
"The Blu Dog by Oli Black CASES banner: the black and lime Blu case with its pole and projector up, next to a black pool table with blue drill lines on the cloth, and oliblack.xyz.":"El banner CASES de Blu Dog by Oli Black: el estuche Blu negro con verde lima, con su tubo y su proyector arriba, junto a una mesa de billar negra con líneas azules de ejercicio en el paño, y oliblack.xyz.",
"The Blu case in black with lime green edges and the alarm panel on its front door, beside a real 9 foot pool table. The case's own pole runs up out of the lid, and its boom reaches over the table, where a projector shines a lime shot drill onto the cloth.":"El estuche Blu en negro con bordes verde lima y el panel de alarma en la puerta delantera, junto a una mesa de billar real de 9 pies. El tubo del propio estuche sube por la tapa y su brazo boom llega sobre la mesa, donde un proyector marca un ejercicio de tiro en verde lima sobre el paño.",
"The Blu case closed and locked, black with lime green diamond edges, carry handle on top":"El estuche Blu cerrado y con llave, negro con bordes de diamante verde lima y asa arriba",
"The Blu case with its three front doors open: safe box at the bottom, lunchbox tray in the middle, electronics and alarm at the top":"El estuche Blu con sus tres puertas delanteras abiertas: caja fuerte abajo, charola lonchera en medio, electrónica y alarma arriba",
"The back of the Blu case with three locker doors open and the lid up":"La parte de atrás del estuche Blu con tres casilleros abiertos y la tapa arriba",
// messages made by the page
"Email":"Correo","Email or phone, whichever you like. You only need one.":"Correo o teléfono, el que prefieras. Solo necesitas uno.",
"Your signup goes straight to Oli Black, and it's only used for the Blu case list.":"Tu registro le llega directo a Oli Black y solo se usa para la lista del estuche Blu.",
"You're on the list!":"¡Ya estás en la lista!","Thanks. Oli Black has your signup.":"Gracias. Oli Black ya tiene tu registro.",
"You don't need to do anything else.":"No tienes que hacer nada más.","Want to say hi on WhatsApp too? That's up to you.":"¿Quieres saludar también por WhatsApp? Tú decides.",
"Message Oli on WhatsApp":"Escríbele a Oli por WhatsApp","2. Tap Join the list.":"2. Toca Unirme a la lista.","3. You're on the list. WhatsApp is optional.":"3. Ya estás en la lista. WhatsApp es opcional.",
"You're signed up!":"¡Ya estás registrado!","Thanks. You'll hear first if the giveaway happens.":"Gracias. Te enterarás primero si hay sorteo.",
"Please add your email or your phone.":"Agrega tu correo o tu teléfono.","Please check your email.":"Revisa tu correo.","Saving...":"Guardando...",
"Sorry, that didn't save. Please try again, or ":"Perdón, no se guardó. Inténtalo otra vez o ","send it on WhatsApp":"mándalo por WhatsApp",
"Please fill in: ":"Llena: ","Please check your phone or WhatsApp number.":"Revisa tu número de teléfono o WhatsApp.",
"Blu case pre-order list":"Lista de preventa del estuche Blu","Blu case giveaway signup":"Registro al sorteo del estuche Blu",
"Phone/WhatsApp":"Teléfono/WhatsApp","Plays at":"Juega en","Films training":"Graba sus entrenamientos","Interest":"Le interesa",
"The Blu case by Oli Black. Join the pre-order list. #TeamBlu #OliBlack #BluDogCoin":"El estuche Blu de Oli Black. Únete a la lista de preventa. #TeamBlu #OliBlack #BluDogCoin",
"The Blu case by Oli Black":"El estuche Blu de Oli Black","Link copied":"Enlace copiado","Copy this link: ":"Copia este enlace: ",
"The Blu case | Blu Dog by Oli Black":"El estuche Blu | Blu Dog by Oli Black"
};
// headings with a colored word inside: swapped whole, keyed by their English text
var H={
"Security first. Tripods everywhere.":"Seguridad primero. <em>Tripiés donde sea.</em>",
"The Blu case":"El estuche <em>Blu</em>",
"Our design. Our build.":"Nuestro diseño. <em>Nuestra construcción.</em>",
"The modules":"Los <em>módulos</em>",
"Pick your Blu case":"Escoge tu <em>estuche Blu</em>",
"Pre-order list":"Lista de <span style=\"color:#fff;-webkit-text-stroke:2px #000\">preventa</span>",
"Possible giveaway":"Posible <span style=\"color:#000\">sorteo</span>"
};
var X=window.BLU_I18N||{};for(var k in X)T[k]=X[k];
var P=window.BLU_I18N_P||[];
var KEY='blu-lang',cur='en',heads=[],busy=false;
var norm=function(s){return s.replace(/\s+/g,' ').trim()};
function tr(s){var k=norm(s);if(T[k]!==undefined)return T[k];for(var i=0;i<P.length;i++){var m=k.match(P[i][0]);if(m){var r=P[i][1](m,function(x){return T[x]!==undefined?T[x]:x});if(r!=null)return r}}return null}
var ATTRS=['placeholder','alt','aria-label','title'];
function skip(p){return !p||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(p.nodeName)||(p.closest&&p.closest('[data-i18n],.lang'))}
function doText(n){
 if(skip(n.parentNode))return;
 if(cur==='es'){var v=n.nodeValue,es=tr(v);if(es!=null&&es!==norm(v)){n.__en=v;n.nodeValue=v.match(/^\s*/)[0]+es+v.match(/\s*$/)[0];}}
 else if(n.__en!==undefined){n.nodeValue=n.__en;delete n.__en}
}
function doEl(el){
 if(el.closest&&el.closest('.lang'))return;
 ATTRS.forEach(function(a){if(!el.hasAttribute(a))return;var v=el.getAttribute(a);el.__ena=el.__ena||{};
  if(cur==='es'){var es=tr(v);if(es!=null&&es!==v){el.__ena[a]=v;el.setAttribute(a,es)}}
  else if(el.__ena[a]!==undefined){el.setAttribute(a,el.__ena[a]);delete el.__ena[a]}});
}
function walk(root){
 if(root.nodeType===3){doText(root);return}
 if(root.nodeType!==1)return;
 doEl(root);
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);var n;
 while((n=w.nextNode())){if(n.nodeType===3)doText(n);else doEl(n)}
}
function collectHeads(){document.querySelectorAll('h1,h2').forEach(function(h){var k=norm(h.textContent);if(H[k]&&h.children.length){heads.push({el:h,en:h.innerHTML,es:H[k]});h.dataset.i18n='1'}})}
function apply(l){
 cur=l==='es'?'es':'en';var es=cur==='es';
 busy=true;
 heads.forEach(function(h){h.el.innerHTML=es?h.es:h.en});
 walk(document.body);
 busy=false;
 document.documentElement.lang=cur;
 if(!window.__enTitle)window.__enTitle=document.title;
 var tt=tr(window.__enTitle);document.title=es&&tt?tt:window.__enTitle;
 document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===cur?'true':'false')});
 try{localStorage.setItem(KEY,cur);localStorage.setItem('bd-lang',JSON.stringify(cur))}catch(e){}
 document.dispatchEvent(new CustomEvent('blu-lang',{detail:cur}));
}
// text the page draws later (maps, buttons, notes) gets switched too
new MutationObserver(function(ms){if(busy||cur!=='es')return;busy=true;ms.forEach(function(m){
 if(m.type==='childList')m.addedNodes.forEach(walk);else if(m.type==='characterData')doText(m.target);else if(m.type==='attributes')doEl(m.target)});busy=false})
 .observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
if(!document.getElementById('lang-css')){var st=document.createElement('style');st.id='lang-css';st.textContent='.lang{display:inline-flex;border:2px solid #b6ff3b;border-radius:999px;overflow:hidden;background:#000;vertical-align:middle}.lang button{appearance:none;border:0;border-radius:0;background:transparent;color:#fff;font:inherit;font-size:15px;font-weight:800;padding:9px 16px;min-height:40px;cursor:pointer;letter-spacing:.02em}.lang button[aria-pressed="true"]{background:#b6ff3b;color:#000}.lang button:focus-visible{outline:3px solid #fff;outline-offset:-5px}';document.head.appendChild(st)}
window.bluT=function(s){return cur==='es'&&T[s]!==undefined?T[s]:s};
window.bluLang=function(){return cur};
collectHeads();
document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){apply(b.dataset.l)})});
var start='en',q=(location.search.match(/[?&]lang=(en|es)/)||[])[1],saved=null;
try{saved=localStorage.getItem(KEY);if(!saved){var bd=localStorage.getItem('bd-lang');if(bd)saved=JSON.parse(bd)}}catch(e){}
if(q)start=q;else if(saved==='es'||saved==='en')start=saved;else if((navigator.language||'').toLowerCase().indexOf('es')===0)start='es';
apply(start);
})();
