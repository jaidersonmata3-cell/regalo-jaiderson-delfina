const $=s=>document.querySelector(s);
const song=$('#song');song.loop=true;song.volume=0.55;
$('#open').addEventListener('click',()=>{
 $('#welcome').classList.add('hidden');$('#story').classList.remove('hidden');window.scrollTo(0,0);
 // El toque en “Abrir mi regalo” es la acción del usuario que habilita el audio en móviles.
 song.play().catch(()=>{const t=$('#toast');t.textContent='Toca ▶ en el reproductor para escuchar nuestra canción.';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),6000)});
});
// Si Delfina sale de la página o la manda al fondo, pausamos. Al volver se intenta reanudar.
document.addEventListener('visibilitychange',()=>{if(document.hidden){song.pause()}else if(!$('#story').classList.contains('hidden')&&!$('#video-dialog').open){song.play().catch(()=>{})}});
window.addEventListener('pagehide',()=>song.pause());
// Personalización: sustituye las imágenes de muestra y los textos en config.js (si lo agregas) o edita este arreglo.
const fotos=[
 {src:'assets/recuerdo-1.jpg',texto:'Un recuerdo que guardo en el corazón'},
 {src:'assets/recuerdo-2.jpg',texto:'3 de noviembre de 2008'},
 {src:'assets/recuerdo-3.jpg',texto:'Un día especial juntos'},
 {src:'assets/recuerdo-4.jpg',texto:'Otro momento de nuestra historia'},
 {src:'assets/recuerdo-5.jpg',texto:'Siempre juntos'}
];
const galeria=$('#gallery');fotos.forEach(f=>{const fig=document.createElement('figure');fig.className='polaroid';const img=document.createElement('img');img.src=f.src;img.alt=f.texto;const cap=document.createElement('figcaption');cap.textContent=f.texto;fig.append(img,cap);galeria.append(fig)});
// Desde la fecha compartida: 3 de diciembre de 2005. Contador cada segundo.
function update(){const start=new Date(2005,11,3,0,0,0);const now=new Date();let y=now.getFullYear()-start.getFullYear();let m=now.getMonth()-start.getMonth();let d=now.getDate()-start.getDate();if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}if(m<0){y--;m+=12}$('#years').textContent=y;$('#months').textContent=m;$('#days').textContent=d;$('#hours').textContent=now.getHours();$('#minutes').textContent=now.getMinutes();$('#seconds').textContent=now.getSeconds()}
update();setInterval(update,1000);
$('#open-letter').addEventListener('click',()=>{
 const envelope=$('#envelope'); const section=$('#letter-section'); const after=$('#after-letter');
 const isOpen=envelope.classList.toggle('open');
 $('#open-letter').setAttribute('aria-expanded',String(isOpen));
 $('#open-letter').innerHTML=isOpen?'Carta abierta ♥':'Abrir mi carta <span>♥</span>';
 section.classList.toggle('opened',isOpen);
 if(isOpen){setTimeout(()=>{after.hidden=false;after.scrollIntoView({behavior:'smooth',block:'center'});},750)}else{after.hidden=true;}
});
$('#yes').addEventListener('click',()=>{const finale=$('#final-ending');const layer=$('#sparkle-layer');finale.hidden=false;requestAnimationFrame(()=>finale.classList.add('revealed'));layer.replaceChildren();const symbols=['✦','✧','✶','⋆'];for(let i=0;i<34;i++){const star=document.createElement('span');star.className='sparkle';star.textContent=symbols[i%symbols.length];star.style.left=(3+Math.random()*94)+'%';star.style.top=(5+Math.random()*90)+'%';star.style.setProperty('--delay',(Math.random()*1.4)+'s');star.style.setProperty('--size',(12+Math.random()*22)+'px');layer.append(star)}finale.scrollIntoView({behavior:'smooth',block:'start'});const t=$('#toast');t.textContent='¡Claro que sí, vida mía! Te amo. — Jaiderson ♥';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),5000)});

const videoDialog=$('#video-dialog');const youtubeFrame=$('#youtube-frame');$('#play-video').addEventListener('click',()=>{song.pause();youtubeFrame.src='https://www.youtube-nocookie.com/embed/QDaYDSB5iPA?autoplay=1&rel=0';videoDialog.showModal()});function closeVideo(){videoDialog.close();youtubeFrame.src=''}$('#close-video').addEventListener('click',closeVideo);videoDialog.addEventListener('click',e=>{if(e.target===videoDialog)closeVideo()});videoDialog.addEventListener('close',()=>{youtubeFrame.src='';if(!document.hidden){song.play().catch(()=>{const t=$('#toast');t.textContent='Toca ▶ en el reproductor para reanudar nuestra canción.';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),6000)})}});
