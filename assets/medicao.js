// Medição de anúncios (Meta Pixel). Só liga quando META_PIXEL_ID estiver preenchido no config.js.
(function(){
  var C=window.RDS_CONFIG||{}, id=C.META_PIXEL_ID;
  window.rdsEvento=function(){};
  if(!id) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', id); fbq('track','PageView');
  window.rdsEvento=function(nome,dados){try{fbq('track',nome,dados||{});}catch(e){}};
})();
