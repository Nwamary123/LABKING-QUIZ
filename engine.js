const CR=window.COURSE,$=i=>document.getElementById(i);
document.head.insertAdjacentHTML('beforeend','<style>body{margin:0;background:#070d24;color:#eef2ff;font:16px/1.7 system-ui,sans-serif}header{background:linear-gradient(135deg,#be185d,#4f46e5);padding:22px 16px;font-size:20px;font-weight:700}main{max-width:640px;margin:auto;padding:16px}.c{box-sizing:border-box;display:block;width:100%;text-align:left;background:#101c44;border:1px solid #24336a;border-radius:16px;padding:15px;margin:0 0 12px;color:inherit;font:inherit;text-decoration:none;overflow-x:auto}.ok{border-color:#35d08a;background:#0f3b30}.no{border-color:#ff6b74;background:#3d1724}input,textarea{box-sizing:border-box;width:100%;padding:13px;margin:6px 0;border-radius:12px;background:#0c1638;color:#fff;font:inherit}img{max-width:100%}td{border:1px solid #45579a;padding:4px 8px}</style>');
document.body.innerHTML='<header>'+CR.title+'</header><main id="app">Loading…</main>';
let sb,user,L,i,score,max,done;
const show=h=>{$('app').innerHTML=h;scrollTo(0,0)},btn=(t,f)=>`<button class="c" onclick="${f}">${t}</button>`,card=(h,b,k='')=>`<div class="c ${k}"><h3>${h}</h3>${b}</div>`;
function home(){const r=(user.user_metadata.results||[]).filter(x=>x.label.startsWith(CR.code));
show(`<h2>Hi, ${String(user.user_metadata.name||'').split(' ')[0].replace(/[<>&]/g,'')}! 👋</h2>${btn('📖 Summary','summary()')}${btn('🎯 '+CR.obj.length+' objectives','startO()')}${btn('✍️ '+CR.essays.length+' essays and calculations','startE()')}${card('Your recent scores',r.map(x=>x.label+': <b>'+x.score+'</b>').join('<br>')||'No scores yet')}<a class="c" href="./">← Home</a>`)}
function summary(){show(CR.summary.map(s=>card(s[0],s[1])).join('')+btn('Back','home()'))}
async function save(kind){if(done||!max)return;done=true;const r=[{label:CR.code+' '+kind,score:Math.round(score/max*100)+'%',at:new Date().toLocaleDateString()},...(user.user_metadata.results||[])].slice(0,60);const x=await sb.auth.updateUser({data:{results:r}});if(x.data.user)user=x.data.user;else alert('Score not saved. Check your internet.')}
async function end(kind){const t=`You scored ${score} out of ${max}`;await save(kind);show(card(t,max?Math.round(score/max*100)+'%':'','ok')+btn('Back','home()'))}
function startO(){L=[...CR.obj].sort(()=>Math.random()-.5);i=0;score=0;max=0;done=false;ask()}
function ask(){const q=L[i];show(`<p>Question ${i+1} of ${L.length} · Score ${score}</p>${card(q[0],'')}${[0,1,2,3].map(k=>`<button class="c o" onclick="pick(${k})"><b>${'ABCD'[k]}.</b> ${q[k+1]}</button>`).join('')}<div id="r"></div>${btn('Stop and save score',"end('objectives')")}`)}
function pick(k){const q=L[i],a=+q[5];max++;if(k===a||q[k+1]===q[a+1])score++;document.querySelectorAll('.o').forEach((b,j)=>{b.disabled=true;if(j===a)b.classList.add('ok');else if(j===k)b.classList.add('no')});
$('r').innerHTML=card(k===a||q[k+1]===q[a+1]?'✅ Correct':'❌ The answer is '+'ABCD'[a],q[6])+btn('Next →',++i<L.length?'ask()':"end('objectives')")}
function startE(){i=0;score=0;max=0;done=false;essay()}
function essay(){const q=CR.essays[i];show(`<p>${i+1} of ${CR.essays.length} · 5 marks · Score ${score} of ${max}</p>${card(q.q,q.d||'')}
${q.v?'<p>Work it on paper. You may snap your working to keep it beside the solution (the photo is not marked).</p><input type="file" accept="image/*" onchange="if(this.files[0])$(\'im\').src=URL.createObjectURL(this.files[0])"><img id="im"><input id="t" placeholder="Final answer (number only)">':'<textarea id="t" rows="9" placeholder="Type your answer"></textarea>'}
<div id="r"><button class="c" onclick="submit()">Submit</button></div>${btn('Skip','nextE()')}${btn('Stop and save score',"end('essays')")}`)}
function submit(){const q=CR.essays[i],t=$('t').value.trim();if(!t)return alert('Type your answer first');let m=0;
if(q.v!=null){const n=parseFloat((t.match(/-?\d+(\.\d+)?/)||[])[0]);m=Math.abs(n-q.v)<=Math.abs(q.v)*(q.tol||.02)?5:0}
else{const low=t.toLowerCase(),hit=q.k.filter(w=>low.includes(w)).length;m=Math.min(5,Math.round(hit/q.k.length*7))}
score+=m;max+=5;$('r').innerHTML=card('Your mark: '+m+' out of 5','Full answer:<br>'+q.s,m>=3?'ok':'no')+btn('Next →','nextE()')}
function nextE(){if(++i<CR.essays.length)essay();else end('essays')}
(async()=>{try{sb=supabase.createClient('https://oyyieihiufvclpkmyrez.supabase.co','sb_publishable_vuckrIzszHMSXFplSpmvJg_AmDRyPLz');const{data}=await sb.auth.getSession();if(data.session){user=(await sb.auth.getUser()).data.user||data.session.user;home()}else show('<p>Please log in first.</p><a class="c" href="./">Go to log in</a>')}catch(e){show('Could not connect. Check your internet and reload.')}})();
