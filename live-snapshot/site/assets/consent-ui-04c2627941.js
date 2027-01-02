/* Cookie notice placement: first in tab order, and page controls stay clear of it. Consent logic itself is untouched. */
(function(){
  var box=document.getElementById('tx-consent'),root=document.documentElement;
  if(!box)return;
  document.body.insertBefore(box,document.body.firstChild);
  function sync(){
    var open=!box.hidden;
    root.classList.toggle('tx-cookie',open);
    if(open)root.style.setProperty('--txc',(box.offsetHeight+18)+'px');else root.style.removeProperty('--txc');
  }
  new MutationObserver(sync).observe(box,{attributes:true,attributeFilter:['hidden']});
  addEventListener('resize',sync);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(sync);
  sync();
})();
