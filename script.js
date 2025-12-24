const bubble=document.getElementById("chatbot-bubble");
const windowBox=document.getElementById("chatbot-window");
const messages=document.getElementById("messages");
const input=document.getElementById("userInput");
const sendBtn=document.getElementById("sendBtn");
const typing=document.getElementById("typing");
const emojiBtn=document.getElementById("emojiBtn");
const emojiPanel=document.getElementById("emojiPanel");
const micBtn=document.getElementById("micBtn");
const themeToggle=document.getElementById("themeToggle");
const personality=document.getElementById("personality");

let dark=false;

bubble.onclick=()=>{windowBox.style.display="flex";};

function addMessage(text,type){
 let box=document.createElement("div");
 box.className="message "+type;
 box.textContent=text;
 messages.appendChild(box);
 messages.scrollTop=messages.scrollHeight;
 saveChat();
}

function saveChat(){localStorage.setItem("chatHistory",messages.innerHTML);}
function loadChat(){let d=localStorage.getItem("chatHistory");if(d)messages.innerHTML=d;}
loadChat();

sendBtn.onclick=sendMessage;

async function sendMessage(){
 let text=input.value.trim();if(!text)return;
 addMessage(text,"user");
 input.value="";
 typing.style.display="block";
 let res=await fetch("http://localhost:8000/chat",{
  method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({message:text, personality: personality.value})
 });
 let data=await res.json();
 typing.style.display="none";
 addMessage(data.reply,"bot");
 speak(data.reply);
}

function speak(text){
 let msg=new SpeechSynthesisUtterance(text);
 speechSynthesis.speak(msg);
}

micBtn.onclick=()=>{
 const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SpeechRecognition)return alert("Voice not supported");
 let rec=new SpeechRecognition();
 rec.lang="en-US";
 rec.start();
 rec.onresult=e=>{
   input.value=e.results[0][0].transcript;
   sendMessage();
 };
};

emojiBtn.onclick=()=>{emojiPanel.style.display=emojiPanel.style.display==="block"?"none":"block";}
emojiPanel.onclick=e=>{input.value+=e.target.innerText;}

themeToggle.onclick=()=>{
 dark=!dark;
 document.body.className=dark?"dark":"light";
 themeToggle.textContent=dark?"🌞":"🌓";
};
