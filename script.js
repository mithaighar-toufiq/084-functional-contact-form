
"use strict";
var KEY="tousi084_messages";
var $=function(id){return document.getElementById(id)};
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}}
function save(m){localStorage.setItem(KEY,JSON.stringify(m))}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function validate(v){
 var e={};
 if(v.name.trim().length<2)e.name="Enter your name (at least 2 characters).";
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))e.email="Enter a valid email address, e.g. you@example.com.";
 if(!v.topic)e.topic="Choose a topic.";
 if(v.subject.trim().length<5||v.subject.trim().length>80)e.subject="Subject must be 5–80 characters.";
 if(v.message.trim().length<20)e.message="Message must be at least 20 characters.";
 if(v.message.length>1000)e.message="Message must be 1000 characters or less.";
 return e;
}
function render(){
 var msgs=load(),q=$("search").value.toLowerCase(),f=$("filter").value;
 $("inboxCount").textContent=msgs.length;
 var shown=msgs.filter(function(m){return(!f||m.topic===f)&&(!q||(m.name+" "+m.email+" "+m.subject+" "+m.message).toLowerCase().indexOf(q)>-1)});
 if(!shown.length){$("inbox").innerHTML='<div class="empty">'+(msgs.length?"No messages match your search/filter.":"Inbox is empty. Send the form and your locally stored message will appear here.")+"</div>";return}
 $("inbox").innerHTML=shown.map(function(m){
  return '<article class="msg"><b>'+esc(m.subject)+'</b> <span class="pill">'+esc(m.topic)+'</span><div class="meta">From '+esc(m.name)+' &lt;'+esc(m.email)+'&gt; · '+esc(new Date(m.at).toLocaleString())+' · Simulated send — not emailed</div><p>'+esc(m.message)+'</p><button class="alt" data-del="'+m.id+'">Delete</button></article>';
 }).join("");
 Array.prototype.forEach.call(document.querySelectorAll("[data-del]"),function(b){b.onclick=function(){save(load().filter(function(m){return String(m.id)!==b.getAttribute("data-del")}));render()}});
}
$("message").addEventListener("input",function(){$("count").textContent=$("message").value.length});
$("form").addEventListener("submit",function(ev){
 ev.preventDefault();
 var v={name:$("name").value,email:$("email").value,topic:$("topic").value,subject:$("subject").value,message:$("message").value};
 var e=validate(v);
 ["name","email","topic","subject","message"].forEach(function(k){$("e-"+k).textContent=e[k]||""});
 if(Object.keys(e).length){$("status").textContent="Please fix the highlighted errors. Nothing was saved.";return}
 var msgs=load();msgs.unshift({id:Date.now(),name:v.name.trim(),email:v.email.trim(),topic:v.topic,subject:v.subject.trim(),message:v.message.trim(),at:new Date().toISOString(),simulated:true});
 save(msgs);render();
 $("status").textContent="Simulated send complete — saved only in this browser's localStorage. No real email was sent.";
 $("form").reset();$("count").textContent="0";
});
$("clearForm").onclick=function(){$("form").reset();$("count").textContent="0";$("status").textContent="Form cleared.";["name","email","topic","subject","message"].forEach(function(k){$("e-"+k).textContent=""})};
$("search").addEventListener("input",render);$("filter").addEventListener("change",render);
$("clearInbox").onclick=function(){save([]);render();$("status").textContent="Local inbox cleared."};
$("exportBtn").onclick=function(){
 var blob=new Blob([JSON.stringify(load(),null,2)],{type:"application/json"});
 if(window.URL&&URL.createObjectURL){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="contact-inbox.json";a.click()}
};
render();
window.__tousi084={validate:validate,load:load};
