/* طبقة توافق أندرويد: تعوّض ما كانت يوفّره نسخة ويندوز (التنقل بين الوحدات والطباعة) */
(function(){
  try{document.documentElement.classList.add("hihand")}catch(e){}
  var SS=window.sessionStorage;
  window.hihShell={
    go:function(n,h){location.href=n+".html"+(h?"#"+String(h).replace(/^#/,""):"");return Promise.resolve(true)},
    server:function(u){location.href=u;return Promise.resolve(true)},
    units:function(n){try{SS.setItem("hihUnits",String(n))}catch(e){}return Promise.resolve(true)},
    home:function(){location.href="launcher.html#pick";return Promise.resolve(true)},
    logout:function(){location.href="launcher.html#out";return Promise.resolve(true)}
  };
  window.hospitalPrint=function(){try{window.print();return Promise.resolve({ok:true})}catch(e){return Promise.resolve({ok:false,err:String(e)})}};
  window.hihNative={printHtml:function(o){return new Promise(function(res){
    /* تحديث 137: الطباعة عبر نظام أندرويد (تتيح أيضاً «حفظ بصيغة PDF») */
    if(window.HIHAndroid&&window.HIHAndroid.printHtml){try{window.HIHAndroid.printHtml(String(o.html||""),String(o.title||"HIH"),!!o.landscape);return res({ok:true,mode:"android"})}catch(e){}}
    try{var f=document.createElement("iframe");f.style.cssText="position:fixed;width:0;height:0;border:0";document.body.appendChild(f);
      f.contentDocument.open();f.contentDocument.write(String(o.html||""));f.contentDocument.close();
      setTimeout(function(){try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(function(){f.remove();res({ok:true,mode:"printer"})},1500)},400);
    }catch(e){res({ok:false,error:String(e)})}})}};
  window.addEventListener("DOMContentLoaded",function(){
    try{
      if(/launcher\.html|index\.html/.test(location.pathname))return;
      if(!/\.html$/.test(location.pathname)&&location.pathname!=="/")return;
      if(!(Number(SS.getItem("hihUnits"))>1))return;
      var b=document.createElement("button");b.type="button";b.textContent="الوحدات";
      b.style.cssText="position:fixed;top:6px;left:6px;z-index:2147483647;padding:5px 12px;font:600 12px Tahoma,Arial,sans-serif;color:#fff;background:rgba(14,42,59,.82);border:1px solid rgba(255,255,255,.35);border-radius:14px;opacity:.85";
      b.onclick=function(){location.href="launcher.html#pick"};document.body.appendChild(b);
    }catch(e){}
  });
  /* إعداد عنوان السيرفر داخل شاشة الدخول (أندرويد) */
  window.addEventListener("DOMContentLoaded",function(){
    try{
      if(!/launcher\.html|index\.html|\/$/.test(location.pathname))return;
      var cur="";try{var a=JSON.parse(localStorage.getItem("srv_urls")||"[]");cur=(a||[]).join("، ")}catch(e){}
      var b=document.createElement("button");b.type="button";b.textContent="⚙ عنوان السيرفر";
      b.style.cssText="position:fixed;bottom:40px;left:50%;transform:translateX(-50%);z-index:2147483647;padding:8px 16px;font:600 13px Tahoma,Arial,sans-serif;color:#fff;background:rgba(14,42,59,.85);border:1px solid rgba(255,255,255,.4);border-radius:16px";
      b.onclick=function(){
        var v=window.prompt("اكتب عنوان السيرفر (مثال: 192.168.1.247:3000). يمكن إدخال أكثر من عنوان مفصولة بفاصلة.",cur||"192.168.1.247:3000");
        if(v===null)return;
        var l=v.split(/[,،\s]+/).map(function(x){return x.trim()}).filter(Boolean).map(function(x){return /^https?:\/\//.test(x)?x:"http://"+x});
        if(!l.length)return;
        try{localStorage.setItem("srv_urls",JSON.stringify(l))}catch(e){}
        location.reload();
      };
      document.body.appendChild(b);
    }catch(e){}
  });
})();
