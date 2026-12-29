const $ = (id) => document.getElementById(id);
const pages = ["home","chat","english","translator","jobs","tools","tasks","profile"];
function go(page){
  pages.forEach(p=>$(p).classList.toggle("active",p===page));
  document.querySelectorAll("[data-go]").forEach(b=>b.classList.toggle("active",b.dataset.go===page));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));

const daily = [
 ["How are you?","آپ کیسے ہیں؟"],
 ["I am fine.","میں ٹھیک ہوں۔"],
 ["What are you doing?","آپ کیا کر رہے ہیں؟"],
 ["I am working.","میں کام کر رہا ہوں۔"],
 ["Where are you going?","آپ کہاں جا رہے ہیں؟"],
 ["I am going home.","میں گھر جا رہا ہوں۔"],
 ["I don't understand.","مجھے سمجھ نہیں آئی۔"],
 ["Please help me.","براہ کرم میری مدد کریں۔"],
 ["I want to learn English.","میں انگلش سیکھنا چاہتا ہوں۔"],
 ["I will try my best.","میں اپنی پوری کوشش کروں گا۔"]
];
function renderLesson(){
 $("sentences").innerHTML=daily.map((s,i)=>`<div class="sentence"><strong>${i+1}. ${s[0]}</strong><button data-speak="${s[0].replaceAll('"','&quot;')}">🔊</button><small>${s[1]}</small></div>`).join("");
 document.querySelectorAll("[data-speak]").forEach(b=>b.onclick=()=>speak(b.dataset.speak));
}
renderLesson();
$("newLesson").onclick=()=>{renderLesson();toast("Today's lesson is ready!");};

function speak(text){
 if(!("speechSynthesis" in window)){toast("Speech is not supported in this browser.");return;}
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=.88;speechSynthesis.speak(u);
}
$("speakButton").onclick=()=>speak($("speakText").value.trim());
$("checkAnswer").onclick=()=>{
 const a=$("practiceAnswer").value.trim().toLowerCase();
 $("practiceFeedback").textContent = a.includes("pakistan") ? "Excellent! Your answer is correct. Well done! 🎉" : "Good try! Example: “I am from Pakistan.” یعنی میں پاکستان سے ہوں۔ دوبارہ کوشش کریں۔";
};

function addMessage(text,who){
 const el=document.createElement("div");el.className="bubble "+who;
 const b=document.createElement("b");b.textContent=who==="user"?"YOU":"MQR AI";
 const p=document.createElement("p");p.textContent=text;
 el.append(b,p);$("chatLog").append(el);$("chatLog").scrollTop=$("chatLog").scrollHeight;
}
function assistantReply(q){
 const s=q.toLowerCase();
 if(s.includes("teach")||s.includes("english")||s.includes("sentence"))
   return "Let's learn English! Today's sentence: “I want to improve my English.”\nاردو: میں اپنی انگلش بہتر کرنا چاہتا ہوں۔\nNow write one English sentence and I will help you practise.";
 if(s.includes("translate:")||s.includes("translation"))
   return "I can help with common phrases in this starter version. For full Urdu/English translation, connect a translation service or AI backend. آپ اپنا جملہ بھیجیں۔";
 if(s.includes("job")||s.includes("visa")||s.includes("sponsor"))
   return "I can help prepare your CV and check job-offer details. Always verify the employer and visa process through official sources. Never pay an unverified agent.";
 if(s.includes("tailor")||s.includes("sewing")||s.includes("curtain"))
   return "I can help with sewing-work CVs, job applications, production planning and customer messages. What would you like to prepare?";
 if(s.includes("mobile")||s.includes("repair"))
   return "Tell me the phone model and the problem. I can guide you through safe troubleshooting and repair basics.";
 if(s.includes("hello")||s.includes("hi")||s.includes("salam"))
   return "Wa-alaikum-assalam! 😊 How can I help you today? آپ اردو یا Roman Urdu میں بھی بات کر سکتے ہیں۔";
 return "Thanks for your message. This is the starter assistant, so its replies are limited. To get intelligent answers to any question, connect a secure AI backend. ابھی آپ مجھے اردو یا انگلش میں اپنا کام بتا سکتے ہیں۔";
}
function sendChat(){
 const q=$("chatInput").value.trim();if(!q)return;
 addMessage(q,"user");$("chatInput").value="";
 setTimeout(()=>addMessage(assistantReply(q),"assistant"),180);
}
$("sendChat").onclick=sendChat;
$("chatInput").addEventListener("keydown",e=>{if(e.key==="Enter")sendChat();});
$("voiceInput").onclick=()=>{
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){toast("Voice typing is not supported here. Use your keyboard microphone.");return;}
 const rec=new SR();rec.lang="ur-PK";rec.onresult=e=>{$("chatInput").value=e.results[0][0].transcript;};rec.onerror=()=>toast("Could not hear clearly. Please try again.");rec.start();
};

const phraseMap={
 "how are you?":"آپ کیسے ہیں؟","i am fine.":"میں ٹھیک ہوں۔","thank you":"آپ کا شکریہ","please help me":"براہ کرم میری مدد کریں","i need a job":"مجھے نوکری چاہیے","i am looking for a job.":"میں نوکری تلاش کر رہا ہوں۔","good morning":"صبح بخیر","good night":"شب بخیر"
};
$("translateToUrdu").onclick=()=>{
 const q=$("translateInput").value.trim().toLowerCase();
 $("translationOutput").textContent=phraseMap[q]||"اس جملے کا ترجمہ اس starter version میں موجود نہیں۔ مکمل ترجمے کے لیے online translation/AI service جوڑنی ہوگی۔";
};
$("translateToEnglish").onclick=()=>{
 const q=$("translateInput").value.trim();
 const map={"آپ کیسے ہیں؟":"How are you?","میں ٹھیک ہوں۔":"I am fine.","مجھے نوکری چاہیے":"I need a job.","آپ کا شکریہ":"Thank you.","میں پاکستان سے ہوں۔":"I am from Pakistan."};
 $("translationOutput").textContent=map[q]||"اس جملے کا ترجمہ اس starter version میں موجود نہیں۔ مکمل ترجمے کے لیے online translation/AI service جوڑنی ہوگی۔";
};
document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);toast("Copied!");}catch{toast("Copy not available.");}});
$("jobChecklist").onclick=()=>{$("jobResult").textContent="Checklist: Updated CV ✓ Passport validity ✓ Written offer ✓ Employer verification ✓ Work permit rules ✓ Salary and accommodation in writing ✓";};

function getTasks(){try{return JSON.parse(localStorage.getItem("mqr_tasks")||"[]");}catch{return [];}}
function saveTasks(t){localStorage.setItem("mqr_tasks",JSON.stringify(t));renderTasks();}
function renderTasks(){
 const tasks=getTasks();$("taskList").innerHTML="";
 if(!tasks.length){$("taskList").innerHTML='<p class="muted">No tasks yet. Add your first task above.</p>';return;}
 tasks.forEach((t,i)=>{
  const row=document.createElement("div");row.className="task"+(t.done?" done":"");
  const cb=document.createElement("input");cb.type="checkbox";cb.checked=t.done;cb.onchange=()=>{const a=getTasks();a[i].done=cb.checked;saveTasks(a);};
  const label=document.createElement("span");label.textContent=t.text;
  const del=document.createElement("button");del.textContent="×";del.setAttribute("aria-label","Delete task");del.onclick=()=>{const a=getTasks();a.splice(i,1);saveTasks(a);};
  row.append(cb,label,del);$("taskList").append(row);
 });
}
$("addTask").onclick=()=>{const v=$("taskInput").value.trim();if(!v)return;const a=getTasks();a.push({text:v,done:false});saveTasks(a);$("taskInput").value="";};
$("taskInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("addTask").click();});
$("clearDone").onclick=()=>saveTasks(getTasks().filter(t=>!t.done));
renderTasks();

let deferredPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installButton").hidden=false;});
$("installButton").onclick=async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("installButton").hidden=true;};
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
