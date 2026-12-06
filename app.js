document.getElementById('year').textContent = new Date().getFullYear();
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const form=document.getElementById('admission-form');
const status=document.getElementById('form-status');
form?.addEventListener('submit',async e=>{
  e.preventDefault(); status.textContent='Sending your enquiry…';
  const data=Object.fromEntries(new FormData(form).entries());
  data.created_at=new Date().toISOString();
  if(window.raFiSupabaseReady()){
    try{
      const client=window.supabase.createClient(window.RAFI_CONFIG.SUPABASE_URL,window.RAFI_CONFIG.SUPABASE_ANON_KEY);
      const {error}=await client.from('admissions').insert([data]);
      if(error) throw error;
      status.textContent='Thank you. Your enquiry has been submitted. We will contact you soon.';form.reset();
    }catch(err){console.error(err);status.textContent='We could not submit your enquiry. Please email the academy directly.';}
  }else{
    const subject=encodeURIComponent('New admission enquiry – Rafi Islamic Academy');
    const body=encodeURIComponent(Object.entries(data).map(([k,v])=>`${k.replaceAll('_',' ')}: ${v}`).join('\n'));
    window.location.href=`mailto:${window.RAFI_CONFIG.CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    status.textContent='Your email app should open with the enquiry details. Please send the email to complete your enquiry.';
  }
});
if('serviceWorker' in navigator && location.protocol.startsWith('http')) window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(console.warn));
