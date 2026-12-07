
const menuButton=document.querySelector('[data-menu-button]');
const nav=document.querySelector('[data-nav]');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('img[data-local]').forEach((img)=>{img.loading='lazy';img.decoding='async';});
const form=document.querySelector('[data-contact-form]');
if(form){form.addEventListener('submit',async(e)=>{e.preventDefault();const status=form.querySelector('[data-form-status]');const key=form.dataset.accessKey||'';if(!key||key==='YOUR_WEB3FORMS_ACCESS_KEY'){status.textContent='Formulaire prêt : ajoutez la clé Web3Forms dans contact.html pour activer l’envoi.';return;}const submit=form.querySelector('button[type="submit"]');submit.disabled=true;status.textContent='Envoi en cours…';try{const payload=new FormData(form);payload.append('access_key',key);const res=await fetch('https://api.web3forms.com/submit',{method:'POST',body:payload});const data=await res.json();status.textContent=data.success?'Message envoyé. Merci.':'Échec de l’envoi. Réessayez ou contactez-nous par e-mail.';if(data.success)form.reset();}catch{status.textContent='Connexion indisponible. Réessayez ou contactez-nous par e-mail.';}finally{submit.disabled=false;}});}
