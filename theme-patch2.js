
(() => {
  const el=document.querySelector('.CodeMirror'); const cm=el&&el.CodeMirror;
  if(!cm) return 'no cm';
  let v=cm.getValue(); const out=[];
  const P=[["#cover.off{opacity:0;visibility:hidden;pointer-events:none}","#cover.off{opacity:0;visibility:hidden;pointer-events:none}\n#cover.gone{display:none!important}"],["transition:opacity .5s ease,visibility .5s}","transition:opacity .28s ease,visibility .28s}"],[".cov-btn,.cov-foot,#cover{animation:none!important;opacity:1!important;stroke-dashoffset:0!important;transform:none!important}",".cov-btn,.cov-foot{animation:none!important;stroke-dashoffset:0!important;transform:none!important}"],["  init(){\n    const c = $('#cover'); if(!c) return;\n    let seen = false;\n    try{ seen = sessionStorage.getItem('diwan_cover') === '1'; }catch(e){}\n    if(seen) c.classList.add('off');\n    else setTimeout(()=>{ try{ Cover.enter(); }catch(e){} }, 3000);\n  },\n  enter(){\n    const c = $('#cover'); if(!c) return;\n    c.classList.add('off');\n    try{ sessionStorage.setItem('diwan_cover', '1'); }catch(e){}\n  }","  init(){\n    const c = $('#cover'); if(!c) return;\n    let seen = false;\n    try{ seen = sessionStorage.getItem('diwan_cover') === '1'; }catch(e){}\n    if(seen){ c.classList.add('off'); c.classList.add('gone'); }\n    else setTimeout(()=>{ try{ Cover.enter(); }catch(e){} }, 3000);\n  },\n  enter(){\n    const c = $('#cover'); if(!c) return;\n    if(c.classList.contains('gone')) return;\n    c.classList.add('off');\n    setTimeout(()=>{ try{ c.classList.add('gone'); }catch(e){} }, 320);\n    setTimeout(()=>{ try{ c.classList.add('gone'); }catch(e){} }, 900);\n    try{ sessionStorage.setItem('diwan_cover', '1'); }catch(e){}\n  }"]];
  for(const [a,b] of P){ if(v.indexOf(a)>=0){ v=v.split(a).join(b); out.push('ok'); } else out.push('miss'); }
  cm.setValue(v); cm.focus();
  return JSON.stringify({res:out, len:v.length, gone:v.indexOf('#cover.gone')>=0});
})()
