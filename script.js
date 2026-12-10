const $=s=>document.querySelector(s);const welcome=$('#welcome'),theme=$('#theme'),main=$('#main'),music=$('#music'),musicPill=$('#musicPill');
$('#enter').addEventListener('click',()=>{welcome.classList.add('hidden');theme.classList.remove('hidden')});
$('#toPaper').addEventListener('click',async()=>{theme.classList.add('hidden');main.classList.remove('hidden');musicPill.hidden=false;try{await music.play()}catch(e){$('#musicToggle').innerHTML='♫ <span>Tap to play</span> ▶'}});
$('#musicToggle').addEventListener('click',async()=>{if(music.paused){try{await music.play();$('#musicToggle').innerHTML='♫ <span>Music on</span> ⏸'}catch(e){}}else{music.pause();$('#musicToggle').innerHTML='♫ <span>Music off</span> ▶'}});
$('#menuBtn').addEventListener('click',()=>{panels.forEach(p=>$('#'+p).classList.add('hidden'));$('#newspaper').classList.remove('hidden');$('#projects').classList.remove('hidden');$('#ending').classList.remove('hidden');});
const panels=['letters','hunt','voice','capsule'];
function showPanel(id){
 panels.forEach(p=>$('#'+p).classList.toggle('hidden',p!==id));
 $('#newspaper').classList.add('hidden');$('#projects').classList.add('hidden');$('#ending').classList.add('hidden');
}

document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>showPanel(b.dataset.open)));
document.querySelectorAll('.panel > .back').forEach(b=>b.addEventListener('click',()=>{panels.forEach(p=>$('#'+p).classList.add('hidden'));$('#newspaper').classList.remove('hidden');$('#projects').classList.remove('hidden');$('#ending').classList.remove('hidden');}));
const letters=[
['You Were Always on My Mind ❤️',`Heyyy meri jaan ❤️\nAgar tum ye letter padh rahi ho, toh shayad tum mujhe miss kar rahi ho. Kaash iss waqt main tumhare paas hota aur tumhe bata pata ki tum mujhe kitni yaad aati ho.\nPata hai, kabhi-kabhi mann karta hai ki bas tumse baatein karta rahun, tumhari smile dekhta rahun aur tumhare saath waqt bitata rahun.\nChahe hum kitni bhi door kyun na hon, tum meri life ka ek bahut special part ho.\nAur haan, ek baat yaad rakhna, tumhe mujhe miss karne ka haq hai, lekin ye kabhi mat sochna ki tum akeli ho.\nI miss you too, meri pagal ladki. 🥹\nSending you the biggest hug and lots of kisses.\nI love you! ❤️`],
['A Little Sunshine for You ☀️',`Meri pyaari Dimple ❤️\n\nSabse pehle ek baat, plz aap kud ko itna pareshan mt kiya karo.\n\nik babyy ki har din achha nahi hota. Kabhi kabhi bina Koi wajah ke Humara mann sad ho jata hai aur kuchh karne ka man nhi karta hai aur sab kuchh Ajeeb Sa bekar lagne lagta hai aur kabhi Sab kuchh bahut hard lagta hai irritation hoti hai Sabse nafrat hone lagti Hai.\n\nLekin meri jaan, jab bhi aap udaas hoti ho na, toh mera mann bhi nahi lagta. Mera dil karta hai ki bas kisi tarike se aapke chehre par woh smile wapas la doon. Phir chahe mujhe kuchh bhi kyun na karna pade, aapki us smile ke liye main sab kuchh karunga. ❤️🥹\n\nAur meri pyaari princess, aap kabhi apne aapko underestimate mat karna. Aap bahut kuch kar sakti ho, aapke andar bahut potential hai. Bas logon ki baaton ka bura mat maana kabhi, theek hai meri jaan? ❤️\n\nAur haan, zyada sad rehne ki permission nahi hai aapko, warna aapka Dudu apne saare bekaar jokes lekar aa jayega. 😂❤️\n\nI Love you so much, Mera Cutuuuuu Babydoll!❤️💐`],
['Everything I Adore About You ❤️',`Mera Brightest Star, Meri Dimple! ❤️✨\n\nPta hai meri jaan, aapki kuch aadatein na mujhe bahut pasand hain. Jaise bina baat ke mujhe pareshan karna, choti choti baaton par rooth jana aur phir mera aapko apni cute cute baaton se manana. 😂❤️\n\nMujhe aapki choti choti baatein bahut pasand hain. Aapka childish nature, aapki pyari pyari cute si harkatein, aapka gussa aur aapki smile sabse jyada pasand hai. Aur aapka pyar karne ka tareeka, meri care karne ka tareeka, ye sab cheezein mujhe bahut achhi lagti hain. ❤️\n\nAbhi aur bhi bahut si cheezein hai jo mujhe aapko batani hai, lekin woh sab abhi nhi… aage ke parts me bataunga. Aur ha,, ek smile toh kar do meri jaan, mere liye 😊❤️\n\nBas aap aise hi rehna aur sirf mere rehna 🫂🧿i Bubuu.\n\nI Love You So Much! 💗`],
['My Favourite Late-Night Talks 🌙',`Ha toh meri pyaari Sleepyhead! 🌙❤️\n\nPta hai meri jaan, kabhi kabhi  jab aapko neend nhii aati na, toh mera bahut mann karta hai ki me us time aapke paas rhu. aur apko apne paas vc per baitha kar aapse dher sari baatein karu , kabhi aap meri sily baatein sunte aur kabhi apni baat batate.aur fir apko thoda tang karta aur phir apni pyari pyari baaton se sula deta. 🥹❤️\n\nAur sach kahu toh mujhe aapke sath ye late night wali baatein bahut pasand hai. Jab na koi jaldi hoti hai, na kisi aur cheez ki tension, bas aap aur me aur humari dher sari baatein. aur mann karta hai ki aisi baatein kabhi khatam hi na ho🤗❤️\n\nI Love You My Sleepyhead ❤️🫂`],
['Three Months Since That First Hello 🥹❤️',`Meri jaan!\n\nDekhte hi dekhte hum dono ko sath aaye hue 3 months ho gaye. 🥹❤️ Pta hi nahi chala kab itna time nikal gya. In teen mahino me humne kitni sari baatein ki, kitne Sare moments, kitni sari care Ki Hai Ek dusre ki, kitni hamari choti choti nok-jhok hui. Aur in sab ke beech humne kitni sari pyari memories bana li.\n\nSabse pehle, Happy 3 Months to us! 🥹❤️\n\nYaad hai 10 September ka woh din, jab hum pehli bar mile the? 🥹❤️ Us din toh bas ek normal conversation ne hamri zindegi bdl di 🥺❤️lekin dekho aaj us ek Hy I'm looking for an video editor ki wajah hum log aaj 3 month anniversary celebrate kar rhe hai.🤭 aaj bhi mujhe us din ki har baat yad hai..\n\nAgar us din aap reply nhi karte toh shayad aaj humare paas ye sari precious memories bhi nhi hoti aurr nah nah mere aapke jaisi ek cute beautiful gorgeous Aur meri itna Dhyan rakhne wali Girlfriend bhi nhi hoti but aaj main bahut khush hun kyunki mere pass aap ho aur aap hamesha mere sath rahana kabhi Mujhe hod Kar mat jana 🫂🧿\n\nMe bus itna chahta hu ki aage bhi hum aise hi sath rahein, baatein karte rahein aur ek doosre ke sath naye naye moments banate rhe.💐☺️\n\nThank you meri life mein itni sari pyaari memories add karne ke liye. Aur meri life mein aane ke liye isko bahut hi bright banane ke liye 💋❤️🫂\n\nHere's to 10 September, our first meeting and all the beautiful memories that came after it. ❤️\n\nHappy 3 Months Since We First Met, Meri Jaan! 🥹❤️\n\nI love you, Dimple. ❤️`]
];
const list=$('#letterList');
let activeLetter=0;
function renderLetter(index){
 activeLetter=index;
 const l=letters[index];
 const paper=$('#letterPaper');
 paper.dataset.letter=String(index);
 $('#letterContent').innerHTML=`<h3></h3><div></div><nav class="letter-nav" aria-label="Letter navigation"><button type="button" id="prevLetter">← Previous</button><span class="letter-progress">LETTER ${String(index+1).padStart(2,'0')} / 05</span><button type="button" id="nextLetter">Next Letter →</button></nav>`;
 $('#letterContent h3').textContent=l[0];
 $('#letterContent>div').textContent=l[1];
 $('#letterList').classList.add('hidden');
 paper.classList.remove('hidden');
 $('#prevLetter').disabled=index===0;
 $('#nextLetter').textContent=index===letters.length-1?'Continue to next surprise →':'Next Letter →';
 $('#prevLetter').addEventListener('click',()=>renderLetter(Math.max(0,activeLetter-1)));
 $('#nextLetter').addEventListener('click',()=>{
   if(activeLetter<letters.length-1) renderLetter(activeLetter+1);
   else showPanel('hunt');
 });
}
letters.forEach((l,i)=>{
 const b=document.createElement('button');b.className='envelope';
 const seal=document.createElement('span');seal.className='seal';seal.textContent='✉';
 const title=document.createElement('b');title.textContent=`${i+1}. ${l[0]}`;
 const open=document.createElement('span');open.textContent='Open ♥';
 b.append(seal,title,open);b.addEventListener('click',()=>renderLetter(i));list.appendChild(b);
});
$('#closeLetter').addEventListener('click',()=>{$('#letterPaper').classList.add('hidden');$('#letterList').classList.remove('hidden')});
const clues=[{title:'The Walk That Started It All',text:'Think back to the day our paths first crossed. Where were we helping set up a stall, and what did you ask me for?',answers:['hal','hal durgapandal','durgapandal'],hint:'Hint: Think of the place where the Durgapandal stall was being set up.'},{title:'The Secret Language of Us',text:'Your special nickname for him is hidden in your little language. What is it?',answers:['apple'],hint:'Hint: It is also the name of a fruit.'},{title:'The Final Picture Puzzle',text:'You made it to the final clue. One last little message is waiting for you.',answers:['reveal'],hint:'Type REVEAL to finish the mystery hunt.'}];let ci=0;$('#checkClue').addEventListener('click',()=>{const val=$('#clueAnswer').value.trim().toLowerCase();if(clues[ci].answers.includes(val)){ci++;if(ci===2){$('#clueNumber').textContent='CLUE 03 / 03';$('#clueTitle').textContent=clues[ci].title;$('#clueText').textContent=clues[ci].text;$('#clueAnswer').value='reveal';$('#clueAnswer').placeholder='Type REVEAL to open the picture';$('#hint').textContent='Final clue unlocked ❤️'}else{$('#clueNumber').textContent=`CLUE 0${ci+1} / 03` ;$('#clueTitle').textContent=clues[ci].title;$('#clueText').textContent=clues[ci].text;$('#clueAnswer').value='';$('#hint').textContent='Correct! The next clue is unlocked ❤️'}}else{$('#hint').textContent=clues[ci].hint}});
$('#checkClue').addEventListener('click',()=>{if(ci===3 && $('#clueAnswer').value.trim().toLowerCase()==='reveal'){$('#finalPuzzle').classList.remove('hidden');$('#clueAnswer').disabled=true;$('#checkClue').disabled=true;$('#hint').textContent='You found the final message. ❤️'}});
