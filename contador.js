// Contador de visitas da Cinco e Meia (GoatCounter): sem cookies e sem guardar nada no aparelho de quem lê.
// Só vai para o site quando contador.txt tem o nome da conta; gerar.py põe o nome aqui.
(()=>{
  const conta='cincoemeia';let ultima;
  const envia=(caminho,titulo,evento)=>{
    const d=new URLSearchParams({p:caminho,t:titulo,r:document.referrer,s:innerWidth,rnd:Math.random().toString(36).slice(2,7)});
    if(evento)d.set('e','true');
    if(navigator.webdriver)d.set('b','153');  // navegador de teste: o GoatCounter não conta
    navigator.sendBeacon?.(`https://${conta}.goatcounter.com/count?${d}`);
  };
  window.contaPagina=(caminho,titulo)=>{if(caminho!==ultima){ultima=caminho;envia(caminho,titulo)}};
  if(document.currentScript.dataset.pagina)contaPagina(document.currentScript.dataset.pagina,document.title);
  const clique=e=>{
    const a=e.target.closest?.('a[rel~="sponsored"]');if(!a||e.type==='auxclick'&&e.button!==1)return;
    const card=a.closest('article'),nome=card?.querySelector('h3')?.textContent.trim()||a.hostname,loja=card?.querySelector('.loja')?.textContent.trim()||a.hostname;
    envia(`clique: ${nome} (${loja})`,`${nome}, ${loja}`,true);
  };
  document.addEventListener('click',clique);document.addEventListener('auxclick',clique);
})();
