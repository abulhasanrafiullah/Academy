let db=null;
function configured(){return window.raFiSupabaseReady&&window.raFiSupabaseReady();}
function show(msg){const el=document.getElementById('status');if(el)el.textContent=msg;}
if(configured()) db=window.supabase.createClient(window.RAFI_CONFIG.SUPABASE_URL,window.RAFI_CONFIG.SUPABASE_ANON_KEY);
const login=document.getElementById('login');
login?.addEventListener('submit',async e=>{e.preventDefault();if(!db){show('First add your Supabase URL and public key in js/config.js.');return;}const f=new FormData(login);const {error}=await db.auth.signInWithPassword({email:f.get('email'),password:f.get('password')});if(error){show(error.message);return;}location.href='dashboard.html';});
const logout=document.getElementById('logout');
logout?.addEventListener('click',async()=>{if(db)await db.auth.signOut();location.href='login.html';});
async function loadDashboard(){if(!db){show('Supabase is not configured. Follow SETUP.md first.');return;}const {data:{session}}=await db.auth.getSession();if(!session){location.href='login.html';return;}show('Signed in. Loading enquiries…');const {data,error}=await db.from('admissions').select('created_at,parent_name,student_name,country,course,email').order('created_at',{ascending:false}).limit(100);if(error){show('Could not load records: '+error.message);return;}const tbody=document.getElementById('rows');tbody.innerHTML='';(data||[]).forEach(x=>{const tr=document.createElement('tr');[x.created_at?new Date(x.created_at).toLocaleDateString():'',x.parent_name,x.student_name,x.country,x.course,x.email].forEach(v=>{const td=document.createElement('td');td.textContent=v||'';tr.appendChild(td);});tbody.appendChild(tr);});show(`${data.length} enquiry record(s) loaded.`);}
if(document.getElementById('rows'))loadDashboard();
