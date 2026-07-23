// Fake hit counter persisted in localStorage so it feels real
(function(){
  var key='hits90shorror';
  var n=parseInt(localStorage.getItem(key)||'1337',10)+1;
  localStorage.setItem(key,n);
  var el=document.getElementById('counter');
  if(el){ el.textContent=String(n).padStart(7,'0'); }
})();

// "Last updated" stamp
(function(){
  var el=document.getElementById('lastmod');
  if(el){
    var d=new Date(document.lastModified);
    el.textContent=d.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
  }
})();

// Konami-ish easter egg: type "blood" to flash the screen red
(function(){
  var buf='';
  document.addEventListener('keypress',function(e){
    buf=(buf+e.key).toLowerCase().slice(-5);
    if(buf==='blood'){
      var f=document.createElement('div');
      f.style.cssText='position:fixed;inset:0;background:rgba(150,0,0,.6);z-index:9999;pointer-events:none;';
      document.body.appendChild(f);
      setTimeout(function(){f.remove();},400);
      buf='';
    }
  });
})();

// Guestbook form submission (stored locally)
(function(){
  var form=document.getElementById('guestbook-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var name=encodeURIComponent(document.getElementById('gb-name').value||'Anonymous Surfer');
      var msg=encodeURIComponent(document.getElementById('gb-msg').value||'');
      var entries=JSON.parse(localStorage.getItem('guestbook90s')||'[]');
      entries.push({name:name,msg:msg,date:new Date().toLocaleDateString()});
      localStorage.setItem('guestbook90s',JSON.stringify(entries));
      alert('Thanks for signing the guestbook! Your entry has been saved.');
      location.reload();
    });
    // Display existing entries
    var entries=JSON.parse(localStorage.getItem('guestbook90s')||'[]');
    var display=document.getElementById('guestbook-display');
    if(display && entries.length){
      entries.reverse().forEach(function(entry){
        var div=document.createElement('div');
        div.className='guestbook-entry';
        div.innerHTML='<strong style="color:var(--neon-cyan)">'+entry.name+'</strong> <span style="color:#888;font-size:12px">'+entry.date+'</span><br>'+entry.msg;
        display.appendChild(div);
      });
    }
  }
})();