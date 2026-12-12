/* ===========================================================
   EverAfter  -  auth.js  (LOGIN + CREATE ACCOUNT)
   ===========================================================
   Keep this file AFTER script.js in index.html (it already is).

   What it does
   - "Login" button in the header opens a popup: Log in / Create account.
   - Checkout needs a logged-in account. Name, phone and address are
     filled in automatically from the account.
   - Logged-in popup: edit profile, change password, see your orders, log out.

   IMPORTANT (school-project note)
   GitHub Pages only hosts STATIC files, so there is no server database.
   Accounts here are saved in THIS browser only (localStorage), and
   passwords are stored as a salted PBKDF2 hash, never as plain text.
   That is perfect for a demo, but an account made on one device will not
   exist on another. For real shared accounts, swap the functions in the
   "STORAGE" section for Firebase Auth or Supabase (see README.md).
   =========================================================== */
(function(){
"use strict";

/* ---------- SETTINGS ---------- */
var REQUIRE_LOGIN_TO_CHECKOUT=true;   // false = guests can order too
var MIN_PASSWORD=8;
var MAX_TRIES=5, LOCK_SECONDS=30;     // too many wrong passwords = short wait

/* ---------- STORAGE (swap this part for Firebase/Supabase later) ---------- */
var USERS_KEY="mgy_users", SESSION_KEY="mgy_session";
function readJSON(store,key,def){try{var v=JSON.parse(store.getItem(key));return v==null?def:v}catch(e){return def}}
function writeJSON(store,key,val){try{store.setItem(key,JSON.stringify(val));return true}catch(e){return false}}
function getUsers(){return readJSON(localStorage,USERS_KEY,{})}
function putUsers(u){return writeJSON(localStorage,USERS_KEY,u)}
function sessionEmail(){
  try{return sessionStorage.getItem(SESSION_KEY)||localStorage.getItem(SESSION_KEY)||null}catch(e){return null}
}
function setSession(email,keep){
  try{sessionStorage.removeItem(SESSION_KEY);localStorage.removeItem(SESSION_KEY);
      (keep?localStorage:sessionStorage).setItem(SESSION_KEY,email)}catch(e){}
}
function clearSession(){try{sessionStorage.removeItem(SESSION_KEY);localStorage.removeItem(SESSION_KEY)}catch(e){}}
function currentUser(){var e=sessionEmail();if(!e)return null;var u=getUsers()[e];if(!u){clearSession();return null}return u}
function saveUser(u){var all=getUsers();all[u.email]=u;return putUsers(all)}

/* ---------- PASSWORD HASHING ---------- */
var enc=new TextEncoder();
function toB64(buf){var b=new Uint8Array(buf),s="";for(var i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return btoa(s)}
function fromB64(s){var r=atob(s),a=new Uint8Array(r.length);for(var i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a}
async function hashPassword(pw,saltB64){
  var salt=saltB64?fromB64(saltB64):crypto.getRandomValues(new Uint8Array(16));
  if(window.crypto&&crypto.subtle){
    var key=await crypto.subtle.importKey("raw",enc.encode(pw),"PBKDF2",false,["deriveBits"]);
    var bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:salt,iterations:150000,hash:"SHA-256"},key,256);
    return {salt:toB64(salt),hash:toB64(bits)};
  }
  /* very old / insecure-context fallback (demo only) */
  var h=5381,str=toB64(salt)+pw;
  for(var r=0;r<2000;r++)for(var i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))|0;
  return {salt:toB64(salt),hash:"basic"+h};
}

/* ---------- HELPERS ---------- */
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function say(m){if(typeof toast==="function")toast(m)}
function firstName(u){return (u.name||"").trim().split(/\s+/)[0]||"friend"}
function money(n){return typeof fmt==="function"?fmt(n):"₱"+n}
var EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
var PHONE_RE=/^\+?\d[\d\s-]{6,16}$/;
function strength(pw){
  var s=0;
  if(pw.length>=MIN_PASSWORD)s++;
  if(/[a-z]/.test(pw)&&/[A-Z]/.test(pw))s++;
  if(/\d/.test(pw))s++;
  if(/[^A-Za-z0-9]/.test(pw)||pw.length>=14)s++;
  return pw?Math.max(1,s):0;
}
var STR_TXT=["","Too weak","Okay","Good","Strong"];
function pwProblems(pw){
  var p=[];
  if(pw.length<MIN_PASSWORD)p.push("Password must be at least "+MIN_PASSWORD+" characters.");
  if(!/[A-Za-z]/.test(pw)||!/\d/.test(pw))p.push("Use at least one letter and one number.");
  return p;
}
function showErrors(id,list){
  var el=$(id);if(!el)return;
  el.innerHTML=list.length?(list.length===1?esc(list[0]):"<ul>"+list.map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+"</ul>"):"";
}
function pwField(id,label,auto,extra){
  return '<label>'+label+'<span class="pw"><input id="'+id+'" type="password" autocomplete="'+auto+'" '+(extra||"")+'><button type="button" class="eye" data-eye="'+id+'" aria-label="Show or hide password">👁</button></span></label>';
}

/* ---------- STATE ---------- */
var view="login", tab="profile", note="", pendingCheckout=false, lockUntil={}, fails={};

/* ---------- POPUP SHELL ---------- */
function buildShell(){
  if($("authOverlay"))return;
  var d=document.createElement("div");
  d.className="overlay";d.id="authOverlay";
  d.innerHTML='<div class="modal auth-modal" role="dialog" aria-modal="true" aria-labelledby="authTitle"><div class="modal-head"><h2 id="authTitle"></h2><button class="close" type="button" id="authClose" aria-label="Close">×</button></div><div id="authBody"></div></div>';
  document.body.appendChild(d);
  d.addEventListener("mousedown",function(e){if(e.target===d)closeAuth()});
  $("authClose").addEventListener("click",closeAuth);
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&d.classList.contains("open"))closeAuth()});
  $("authBody").addEventListener("click",onBodyClick);
  $("authBody").addEventListener("input",onBodyInput);
  $("authBody").addEventListener("submit",onBodySubmit);
}
function openAuth(v,message){
  buildShell();
  view=currentUser()?"account":(v||"login");
  note=message||"";
  render();
  $("authOverlay").classList.add("open");
}
function closeAuth(){var o=$("authOverlay");if(o)o.classList.remove("open");pendingCheckout=false;note=""}

/* ---------- VIEWS ---------- */
function tabsHTML(on){
  return '<div class="auth-tabs" role="tablist"><button type="button" role="tab" class="'+(on==="login"?"on":"")+'" data-go="login">Log in</button><button type="button" role="tab" class="'+(on==="signup"?"on":"")+'" data-go="signup">Create account</button></div>';
}
function loginHTML(){
  return (note?'<div class="auth-msg">'+esc(note)+'</div>':"")+tabsHTML("login")+
  '<form id="loginForm" novalidate>'+
   '<label>Email<input id="lEmail" type="email" autocomplete="email" placeholder="you@example.com"></label>'+
   pwField("lPass","Password","current-password")+
   '<label class="chk"><input type="checkbox" id="lKeep" checked> Keep me logged in on this device</label>'+
   '<div class="auth-err" id="lErr" role="alert"></div>'+
   '<button class="auth-primary" type="submit" id="lBtn">Log in</button>'+
  '</form>'+
  '<p class="auth-alt">New to EverAfter? <a href="#" data-go="signup">Create an account</a></p>';
}
function signupHTML(){
  return (note?'<div class="auth-msg">'+esc(note)+'</div>':"")+tabsHTML("signup")+
  '<form id="signupForm" novalidate>'+
   '<label>Full name<input id="sName" type="text" autocomplete="name" placeholder="Juan Dela Cruz"></label>'+
   '<label>Email<input id="sEmail" type="email" autocomplete="email" placeholder="you@example.com"></label>'+
   '<label>Phone <small style="font-weight:400">(optional, used for delivery)</small><input id="sPhone" type="tel" autocomplete="tel" placeholder="09xx xxx xxxx"></label>'+
   pwField("sPass","Password","new-password")+
   '<div class="strength" id="sStr" data-s="0"><i></i><i></i><i></i><i></i></div><div class="str-txt" id="sStrTxt"></div>'+
   pwField("sPass2","Confirm password","new-password")+
   '<label class="chk"><input type="checkbox" id="sTerms"> I understand this is a demo store and I agree to create a practice account.</label>'+
   '<div class="auth-err" id="sErr" role="alert"></div>'+
   '<button class="auth-primary" type="submit" id="sBtn">Create account</button>'+
  '</form>'+
  '<p class="auth-alt">Already have an account? <a href="#" data-go="login">Log in</a></p>';
}
function accountHTML(u){
  var head='<div class="auth-hello"><div class="auth-avatar">'+esc(firstName(u).charAt(0).toUpperCase())+'</div><div><b>Hi, '+esc(firstName(u))+'! ♡</b><small>'+esc(u.email)+'</small></div></div>'+
    '<div class="auth-tabs"><button type="button" class="'+(tab==="profile"?"on":"")+'" data-tab="profile">Profile</button><button type="button" class="'+(tab==="orders"?"on":"")+'" data-tab="orders">My orders</button></div>';
  if(tab==="orders"){
    var os=(u.orders||[]);
    return head+(os.length?os.map(function(o){
      return '<div class="order"><div class="o-top"><span>'+esc(new Date(o.date).toLocaleString("en-PH",{dateStyle:"medium",timeStyle:"short"}))+'</span><span>'+money(o.total)+'</span></div><small>'+esc(o.method||"")+'</small><ul>'+o.items.map(function(i){return"<li>"+esc(i.name)+" × "+i.qty+"</li>"}).join("")+'</ul></div>';
    }).join(""):'<div class="auth-empty">No orders yet. Go find something cute! ✿</div>')+
    '<div class="auth-sec"><button class="auth-ghost" type="button" data-act="logout" style="width:100%">Log out</button></div>';
  }
  return head+
  '<form id="profileForm" novalidate>'+
   '<label>Full name<input id="pName" type="text" autocomplete="name" value="'+esc(u.name)+'"></label>'+
   '<label>Email<input type="email" value="'+esc(u.email)+'" readonly></label>'+
   '<label>Phone<input id="pPhone" type="tel" autocomplete="tel" value="'+esc(u.phone||"")+'"></label>'+
   '<label>Delivery address<textarea id="pAddr" autocomplete="street-address" placeholder="House no., street, barangay, city">'+esc(u.address||"")+'</textarea></label>'+
   '<div class="auth-err" id="pErr" role="alert"></div>'+
   '<button class="auth-primary" type="submit">Save profile</button>'+
  '</form>'+
  '<div class="auth-sec"><h4>Change password</h4><form id="pwForm" novalidate>'+
   pwField("cPass","Current password","current-password")+pwField("nPass","New password","new-password")+
   '<div class="auth-err" id="cErr" role="alert"></div>'+
   '<button class="auth-ghost" type="submit">Update password</button></form></div>'+
  '<div class="auth-sec auth-row"><button class="auth-ghost" type="button" data-act="logout">Log out</button><button class="auth-danger" type="button" data-act="delete">Delete account</button></div>';
}
function render(){
  var u=currentUser();
  if(u)view="account";else if(view==="account")view="login";
  $("authTitle").textContent=view==="signup"?"Create account ✿":view==="login"?"Welcome back ♡":"My account";
  $("authBody").innerHTML=view==="signup"?signupHTML():view==="login"?loginHTML():accountHTML(u);
  var first=$("authBody").querySelector("input:not([readonly]),textarea");
  if(first&&view!=="account")setTimeout(function(){first.focus()},60);
  updateButton();
}

/* ---------- EVENTS ---------- */
function onBodyClick(e){
  var t=e.target.closest("[data-go],[data-tab],[data-eye],[data-act]");if(!t)return;
  if(t.dataset.go){e.preventDefault();view=t.dataset.go;render();return}
  if(t.dataset.tab){tab=t.dataset.tab;render();return}
  if(t.dataset.eye){var i=$(t.dataset.eye);i.type=i.type==="password"?"text":"password";return}
  if(t.dataset.act==="logout")logout();
  if(t.dataset.act==="delete"){
    if(t.dataset.sure!=="1"){t.dataset.sure="1";t.textContent="Click again to confirm";return}
    deleteAccount();
  }
}
function onBodyInput(e){
  if(e.target.id==="sPass"){
    var s=strength(e.target.value);
    $("sStr").dataset.s=s;$("sStrTxt").textContent=STR_TXT[s];
  }
}
function onBodySubmit(e){
  e.preventDefault();
  var id=e.target.id;
  if(id==="loginForm")doLogin();
  else if(id==="signupForm")doSignup();
  else if(id==="profileForm")doProfile();
  else if(id==="pwForm")doChangePw();
}

/* ---------- ACTIONS ---------- */
function finishLogin(u,keep,welcome){
  setSession(u.email,keep);
  var wasPending=pendingCheckout;
  closeAuth();updateButton();
  say(welcome+" ♡");
  if(wasPending&&typeof openCart==="function")openCart();
  else if(typeof renderCart==="function"&&document.getElementById("cartOverlay").classList.contains("open"))renderCart();
}
async function doLogin(){
  var email=$("lEmail").value.trim().toLowerCase(),pw=$("lPass").value,btn=$("lBtn");
  var errs=[];
  if(!EMAIL_RE.test(email))errs.push("Enter a valid email address.");
  if(!pw)errs.push("Enter your password.");
  if(errs.length){showErrors("lErr",errs);return}
  var wait=Math.ceil(((lockUntil[email]||0)-Date.now())/1000);
  if(wait>0){showErrors("lErr",["Too many tries. Please wait "+wait+" seconds."]);return}
  btn.disabled=true;btn.textContent="Checking…";
  try{
    var u=getUsers()[email],ok=false;
    if(u){var h=await hashPassword(pw,u.salt);ok=(h.hash===u.hash)}
    else await hashPassword(pw); // same delay either way
    if(!ok){
      fails[email]=(fails[email]||0)+1;
      if(fails[email]>=MAX_TRIES){lockUntil[email]=Date.now()+LOCK_SECONDS*1000;fails[email]=0;showErrors("lErr",["Too many wrong tries. Wait "+LOCK_SECONDS+" seconds, then try again."])}
      else showErrors("lErr",["Incorrect email or password."]);
      btn.disabled=false;btn.textContent="Log in";return;
    }
    fails[email]=0;
    finishLogin(u,$("lKeep").checked,"Welcome back, "+firstName(u)+"!");
  }catch(err){showErrors("lErr",["Something went wrong. Please try again."]);btn.disabled=false;btn.textContent="Log in"}
}
async function doSignup(){
  var name=$("sName").value.trim().replace(/\s+/g," "),email=$("sEmail").value.trim().toLowerCase(),
      phone=$("sPhone").value.trim(),pw=$("sPass").value,pw2=$("sPass2").value,btn=$("sBtn"),errs=[];
  if(name.length<2)errs.push("Enter your full name.");
  if(!EMAIL_RE.test(email))errs.push("Enter a valid email address.");
  if(phone&&!PHONE_RE.test(phone))errs.push("Phone number looks wrong (digits, spaces, + or - only).");
  errs=errs.concat(pwProblems(pw));
  if(pw&&pw!==pw2)errs.push("Passwords do not match.");
  if(!$("sTerms").checked)errs.push("Please tick the box to continue.");
  if(errs.length){showErrors("sErr",errs);return}
  if(getUsers()[email]){showErrors("sErr",["That email already has an account. Try logging in instead."]);return}
  btn.disabled=true;btn.textContent="Creating…";
  try{
    var h=await hashPassword(pw);
    var u={name:name,email:email,phone:phone,address:"",salt:h.salt,hash:h.hash,created:new Date().toISOString(),orders:[]};
    if(!saveUser(u)){showErrors("sErr",["Your browser is blocking storage, so the account could not be saved."]);btn.disabled=false;btn.textContent="Create account";return}
    finishLogin(u,true,"Account created! Welcome, "+firstName(u));
  }catch(err){showErrors("sErr",["Something went wrong. Please try again."]);btn.disabled=false;btn.textContent="Create account"}
}
function doProfile(){
  var u=currentUser();if(!u)return;
  var name=$("pName").value.trim().replace(/\s+/g," "),phone=$("pPhone").value.trim(),addr=$("pAddr").value.trim(),errs=[];
  if(name.length<2)errs.push("Enter your full name.");
  if(phone&&!PHONE_RE.test(phone))errs.push("Phone number looks wrong.");
  if(errs.length){showErrors("pErr",errs);return}
  u.name=name;u.phone=phone;u.address=addr;saveUser(u);
  say("Profile saved ♡");render();
}
async function doChangePw(){
  var u=currentUser();if(!u)return;
  var cur=$("cPass").value,nw=$("nPass").value,errs=pwProblems(nw);
  if(!cur)errs.unshift("Enter your current password.");
  if(errs.length){showErrors("cErr",errs);return}
  var h=await hashPassword(cur,u.salt);
  if(h.hash!==u.hash){showErrors("cErr",["Current password is incorrect."]);return}
  var n=await hashPassword(nw);
  u.salt=n.salt;u.hash=n.hash;saveUser(u);
  say("Password updated ♡");render();
}
function logout(){clearSession();closeAuth();updateButton();say("You have been logged out. See you soon! ✿");refreshCheckout()}
function deleteAccount(){
  var u=currentUser();if(!u)return;
  var all=getUsers();delete all[u.email];putUsers(all);
  clearSession();closeAuth();updateButton();say("Your account was deleted.");refreshCheckout();
}

/* ---------- HEADER BUTTON ---------- */
function updateButton(){
  var b=$("acctBtn");if(!b)return;
  var u=currentUser();
  b.textContent=u?"👤 "+firstName(u):"👤 Login";
  b.classList.toggle("in",!!u);
  b.title=u?"My account":"Log in or create an account";
}

/* ---------- CHECKOUT CONNECTION (works with the existing script.js) ---------- */
function refreshCheckout(){
  if(typeof renderCart==="function"&&$("cartOverlay")&&$("cartOverlay").classList.contains("open"))renderCart();
}
function decorateCheckout(){
  var form=document.querySelector("#checkoutArea form");if(!form)return;
  var u=currentUser(),strip=form.querySelector(".auth-strip");
  if(!strip){strip=document.createElement("div");strip.className="auth-strip";var h=form.querySelector("h3");h?h.after(strip):form.prepend(strip)}
  if(u){
    strip.innerHTML='<span>Ordering as <b>'+esc(u.name)+'</b></span>';
    [["customerName",u.name],["customerPhone",u.phone],["customerAddress",u.address]].forEach(function(f){
      var el=$(f[0]);if(el&&!el.dataset.pf&&!el.value&&f[1]){el.value=f[1]}
      if(el)el.dataset.pf="1";
    });
  }else if(REQUIRE_LOGIN_TO_CHECKOUT){
    strip.innerHTML='<span>🔒 Log in to place your order</span><button type="button" id="stripLogin">Log in / Sign up</button>';
    var sb=$("stripLogin");if(sb)sb.onclick=function(){askLogin()};
  }else strip.remove();
}
function askLogin(){
  if(typeof closeCart==="function")closeCart();
  pendingCheckout=true;
  openAuth("login","Log in or create an account to place your order ♡");
}
function hookShop(){
  if(typeof renderCart==="function"){
    var origRender=renderCart;
    window.renderCart=function(){var r=origRender.apply(this,arguments);decorateCheckout();return r};
  }
  if(typeof placeOrder==="function"){
    var origPlace=placeOrder;
    window.placeOrder=function(e){
      var u=currentUser();
      if(!u&&REQUIRE_LOGIN_TO_CHECKOUT){e.preventDefault();askLogin();return}
      var snap=null;
      try{
        var t=totals();
        snap={items:t.items.map(function(p){var pr=products.find(function(x){return x.id==p[0]});return{name:pr.name,qty:p[1]}}),total:t.total};
        var m=document.querySelector('input[name="payment"]:checked');snap.method=m?m.value:"";
      }catch(err){}
      var res=origPlace.apply(this,arguments);
      try{
        /* the cart is emptied only when the order really went through */
        if(u&&snap&&snap.items.length&&Object.keys(cart).length===0){
          var fresh=currentUser();
          if(fresh){
            fresh.orders=[{date:new Date().toISOString(),items:snap.items,total:snap.total,method:snap.method}].concat(fresh.orders||[]).slice(0,25);
            saveUser(fresh);
          }
        }
      }catch(err){}
      return res;
    };
  }
}

/* ---------- START ---------- */
function init(){
  buildShell();
  var b=$("acctBtn");
  if(b)b.addEventListener("click",function(){openAuth(currentUser()?"account":"login")});
  hookShop();
  updateButton();
  window.addEventListener("storage",function(e){if(e.key===SESSION_KEY||e.key===USERS_KEY){updateButton();refreshCheckout()}});
  window.EverAfterAuth={open:openAuth,user:currentUser,logout:logout};
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
