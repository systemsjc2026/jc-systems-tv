function showSection(name){
  const title=document.getElementById('panel-title');
  const text=document.getElementById('panel-text');
  title.textContent=name==='Início'?'Bem-vindo ao JC Systems TV':name;
  text.textContent=name==='Configurações'
    ?'As configurações do aplicativo serão disponibilizadas nas próximas versões.'
    :'Área selecionada. Nesta demonstração, os conteúdos ainda não estão conectados. Na próxima etapa vamos integrar fontes e listas autorizadas.';
  document.querySelectorAll('.bottom button').forEach(b=>b.classList.remove('active'));
  const active=[...document.querySelectorAll('.bottom button')].find(b=>b.textContent.trim().includes(name==='Início'?'Início':name==='TV ao vivo'?'Ao vivo':name==='Minha lista'?'Minha lista':name==='Configurações'?'Ajustes':''));
  if(active)active.classList.add('active');
  document.getElementById('content-panel').scrollIntoView({behavior:'smooth',block:'nearest'});
}
if('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}