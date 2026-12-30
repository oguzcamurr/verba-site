// Counts this page being opened and taps on the App Store button; on the game pages also start, finish and share. Stores nothing on the device; off with Do Not Track / GPC.
(function(){
  var U="https://verba-site-sayac.oguzcamur.workers.dev/s",n=navigator,d=document;
  if(n.webdriver||n.doNotTrack==="1"||n.globalPrivacyControl||location.hostname!=="verbavocab.com")return;
  var a=n.userAgent,c=/iPhone|iPod/.test(a)?"iphone":/iPad/.test(a)||(/Macintosh/.test(a)&&n.maxTouchPoints>1)?"ipad":/Android/.test(a)?"android":"masaustu";
  var h="";try{h=d.referrer?new URL(d.referrer).hostname:""}catch(e){}
  var s=new URLSearchParams(location.search).get("utm_source")||"",k="diger",T=[["chatgpt",/chatgpt\.com|openai\.com|com\.openai/],["yapayzeka",/claude\.ai|perplexity|gemini\.google|copilot\.|deepseek|grok/],
    ["google",/(^|\.)google\.|googlequicksearchbox/],["bing",/bing\.com/],["arama",/duckduckgo|yandex|yahoo|ecosia|brave|qwant|startpage/],["instagram",/instagram/],["tiktok",/tiktok/],["youtube",/youtube|youtu\.be/],
    ["facebook",/facebook|fb\.com/],["threads",/threads\./],["pinterest",/pinterest|pin\.it/],["x",/^t\.co$|twitter|^x\.com$/],["reddit",/reddit/],["producthunt",/producthunt/],["hn",/ycombinator|^hn$/],["uretici",/^uretici$/],["basin",/^basin$/],["dizin",/^dizin$/],["topluluk",/^topluluk$|discord/],["eposta",/^eposta$|^mail\./]];
  if(/^#\d+\.\w+\.\w+\.\w+$/.test(location.hash))k="davet";else if(!h&&!s)k="dogrudan";else if(h==="verbavocab.com")k="siteici";else for(var i=0;i<T.length;i++)if(T[i][1].test(s||h)||T[i][1].test(h)){k=T[i][0];break}
  var l=(d.documentElement.lang||"en").slice(0,2);
  function g(o){try{n.sendBeacon(U,JSON.stringify({o:o,p:location.pathname,l:l,c:c,k:k}))}catch(e){}}
  function ac(){g("ac")}
  var z={};d.addEventListener("verba-say",function(e){var o=e.detail;if(!z[o]){z[o]=1;g(o)}});
  if(d.visibilityState==="visible"&&!d.prerendering)ac();else d.addEventListener("visibilitychange",function f(){if(d.visibilityState==="visible"){d.removeEventListener("visibilitychange",f);ac()}});
  d.addEventListener("click",function(e){var x=e.target.closest&&e.target.closest('a[href*="apps.apple.com"]:not([href*="write-review"])');if(x)g("tik")},true);
})();
