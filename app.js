/* COMP5565 Review Portal — app.js (vanilla, no build) */
(function(){
"use strict";
var $ = function(s,r){return (r||document).querySelector(s);};
var $$ = function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
var PAGE = document.body.dataset.page || "index";

/* ---------- Theme ---------- */
(function(){
  var saved=null; try{saved=localStorage.getItem("comp5565-theme");}catch(e){}
  var t = saved || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark":"light");
  document.documentElement.setAttribute("data-theme", t);
  window.__toggleTheme=function(){
    var cur=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";
    document.documentElement.setAttribute("data-theme",cur);
    try{localStorage.setItem("comp5565-theme",cur);}catch(e){}
    if(window.mermaid && window.__mermaidTheme){ try{window.mermaid.initialize(window.__mermaidTheme());}catch(e){} }
  };
})();

/* ---------- Helpers ---------- */
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function slug(s,i){return "sec-"+i+"-"+String(s).toLowerCase().replace(/[^\w\u4e00-\u9fa5]+/g,"-").replace(/^-+|-+$/g,"").slice(0,50);}
function el(tag,cls,html){var e=document.createElement(tag); if(cls)e.className=cls; if(html!=null)e.innerHTML=html; return e;}

/* ---------- Markdown pipeline (mermaid + math protected BEFORE marked) ---------- */
function renderMarkdown(md){
  var blocks=[], math=[];
  function keepMermaid(code){ blocks.push(code); return "zzMERMAIDzz"+(blocks.length-1)+"zz"; }
  function keepMath(tex,display){ math.push({t:tex,d:display}); return "zzMATHzz"+(math.length-1)+"zz"; }

  // 1) protect fenced code blocks
  var codes=[];
  md = md.replace(/```([\w+-]*)\n([\s\S]*?)```/g, function(m,lang,code){
    if(/^mermaid$/i.test(lang.trim())) return keepMermaid(code.replace(/\s+$/,""));
    codes.push({lang:lang.trim(),code:code.replace(/\s+$/,"")});
    return "zzCODEzz"+(codes.length-1)+"zz";
  });
  // 2) protect math
  md = md.replace(/\$\$([\s\S]+?)\$\$/g,function(m,g){return keepMath(g,true);});
  md = md.replace(/\\\[([\s\S]+?)\\\]/g,function(m,g){return keepMath(g,true);});
  md = md.replace(/\\\(([\s\S]+?)\\\)/g,function(m,g){return keepMath(g,false);});
  md = md.replace(/\$([^$\n]+?)\$/g,function(m,g){
    if(/^\s|\s$/.test(g)) return m;
    if(/^[\d.,]+(\s|$)/.test(g)) return m;   // currency guard
    return keepMath(g,false);
  });
  // 3) restore code fences so marked renders them
  md = md.replace(/zzCODEzz(\d+)zz/g,function(m,i){
    var c=codes[+i]; return "```"+(c.lang||"")+"\n"+c.code+"\n```";
  });

  var html = (window.marked && (marked.parse? marked.parse(md,{gfm:true,breaks:false}) : marked(md))) || esc(md);

  // 4) restore mermaid + math into final HTML
  html = html.replace(/zzMERMAIDzz(\d+)zz/g,function(m,i){
    return '<div class="mermaid">'+esc(blocks[+i])+'</div>';
  });
  html = html.replace(/zzMATHzz(\d+)zz/g,function(m,i){
    var o=math[+i], out;
    if(window.katex){
      try{ out = katex.renderToString(o.t,{displayMode:o.d,throwOnError:false}); }catch(e){ out = esc((o.d?"$$":"$")+o.t+(o.d?"$$":"$")); }
    } else out = esc((o.d?"$$":"$")+o.t+(o.d?"$$":"$"));
    return o.d ? '<div class="math-block">'+out+'</div>' : '<span class="math-inline">'+out+'</span>';
  });
  return html;
}

function postProcess(root){
  // wrap tables
  $$("table",root).forEach(function(t){
    if(t.parentElement.classList.contains("table-wrap")) return;
    var w=el("div","table-wrap"); t.parentNode.insertBefore(w,t); w.appendChild(t);
  });
  // highlight code
  if(window.hljs) $$("pre code",root).forEach(function(c){
    if(c.classList.contains("language-mermaid")) return;
    try{ hljs.highlightElement(c); }catch(e){}
  });
  // mermaid
  if(window.mermaid){
    try{ mermaid.run({querySelector:".mermaid"}); }catch(e){}
  }
}

/* ---------- TOC + scrollspy ---------- */
function buildTOC(root){
  var toc=$("#toc"); if(!toc) return;
  var heads=$$("h2,h3",root).filter(function(h){return h.offsetParent!==null || true;});
  var ul=el("ul");
  heads.forEach(function(h,i){
    if(!h.id) h.id=slug(h.textContent,i);
    var a=el("a",h.tagName==="H3"?"lvl3":"lvl2"); a.href="#"+h.id; a.textContent=h.textContent.trim();
    var li=el("li"); li.appendChild(a); ul.appendChild(li);
  });
  toc.innerHTML=""; toc.appendChild(ul);
  if(!heads.length){ toc.appendChild(el("div","toc-empty","暂无目录")); return; }

  var links=$$("a",toc), map={};
  links.forEach(function(a){map[a.getAttribute("href").slice(1)]=a;});
  var cur=null;
  function setActive(id){ if(cur===id) return; cur=id;
    links.forEach(function(a){a.classList.remove("active");});
    var a=map[id]; if(a){ a.classList.add("active");
      var sb=$(".sidebar"); if(sb && a.offsetTop < sb.scrollTop || (sb && a.offsetTop > sb.scrollTop+sb.clientHeight-60)) {
        try{ sb.scrollTo({top:Math.max(0,a.offsetTop-sb.clientHeight/2),behavior:"smooth"}); }catch(e){}
      }
    }
  }
  var ticking=false;
  function onScroll(){
    if(ticking) return; ticking=true;
    requestAnimationFrame(function(){
      ticking=false;
      var top=window.scrollY+120, id=heads[0].id;
      for(var i=0;i<heads.length;i++){ if(heads[i].offsetTop<=top) id=heads[i].id; else break; }
      setActive(id);
    });
  }
  window.addEventListener("scroll",onScroll,{passive:true}); onScroll();
}

/* ---------- Sidebar search ---------- */
function initSearch(root){
  var input=$("#search"), meta=$("#search-meta"); if(!input) return;
  var orig=[];
  function clearMarks(){
    $$("mark.mark",root).forEach(function(m){var t=document.createTextNode(m.textContent); m.parentNode.replaceChild(t,m);});
    root.normalize();
  }
  function mark(q){
    var re=new RegExp("("+q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");
    var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
      acceptNode:function(n){
        if(!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p=n.parentElement;
        if(!p || p.closest("pre,code,.mermaid,.katex,script,style,mark")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    var count=0;
    nodes.forEach(function(n){
      if(!re.test(n.nodeValue)) return; re.lastIndex=0;
      var frag=document.createDocumentFragment(), parts=n.nodeValue.split(re);
      parts.forEach(function(p){
        if(re.test(p)){ re.lastIndex=0; var m=el("mark","mark",esc(p)); frag.appendChild(m); count++; }
        else if(p) frag.appendChild(document.createTextNode(p));
      });
      n.parentNode.replaceChild(frag,n);
    });
    return count;
  }
  var timer;
  input.addEventListener("input",function(){
    clearTimeout(timer);
    timer=setTimeout(function(){
      clearMarks();
      var q=input.value.trim();
      var links=$$("#toc a"), shown=0;
      links.forEach(function(a){
        var li=a.parentElement, hit=!q || a.textContent.toLowerCase().indexOf(q.toLowerCase())>-1;
        li.classList.toggle("hidden",!hit); if(hit) shown++;
      });
      if(!q){ meta.textContent=""; return; }
      var n=mark(q);
      meta.textContent = shown+" 个小节 · "+n+" 处匹配";
    },180);
  });
}

/* ---------- Progress bar + to-top ---------- */
function initChrome(){
  var bar=$("#progress"), top=$("#to-top");
  function upd(){
    var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
    var p=max>0? (h.scrollTop||document.body.scrollTop)/max*100 : 0;
    if(bar) bar.style.width=p+"%";
    if(top) top.classList.toggle("show", (h.scrollTop||0) > 500);
  }
  window.addEventListener("scroll",upd,{passive:true}); upd();
  if(top) top.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
  var mb=$("#menu-btn"), sb=$(".sidebar"), bd=$("#backdrop");
  if(mb&&sb){
    mb.addEventListener("click",function(){
      var open=sb.classList.toggle("open"); if(bd) bd.classList.toggle("show",open);
    });
    if(bd) bd.addEventListener("click",function(){sb.classList.remove("open");bd.classList.remove("show");});
    $$("#toc a").forEach(function(a){a.addEventListener("click",function(){sb.classList.remove("open");if(bd)bd.classList.remove("show");});});
  }
  var tt=$("#theme-toggle"); if(tt) tt.addEventListener("click",window.__toggleTheme);
  initCountdown();
}

/* ---------- Live Exam Countdown (2026-12-10 17:00 HKT) ---------- */
function initCountdown(){
  var navRight=$(".nav-right"); if(!navRight) return;
  if($("#exam-countdown")) return;
  var target=new Date("2026-12-10T17:00:00+08:00").getTime();
  var pill=el("div","countdown-pill"); pill.id="exam-countdown";
  pill.title="COMP5565 期末考试时间：12月10日 17:00 (HKT)";
  navRight.insertBefore(pill, navRight.firstChild);
  function pad(n){return n<10?"0"+n:""+n;}
  function tick(){
    var diff=target-Date.now();
    if(diff<=0){
      pill.className="countdown-pill urgent";
      pill.innerHTML='<span class="cd-ico">🚀</span><span class="cd-lbl">已开考</span><b>加油！</b>';
      return;
    }
    var hrs=Math.floor(diff/3600000);
    var mins=Math.floor((diff%3600000)/60000);
    var secs=Math.floor((diff%60000)/1000);
    pill.className="countdown-pill"+(hrs<2?" urgent":(hrs<6?" warn":""));
    pill.innerHTML='<span class="cd-ico">⏳</span><span class="cd-lbl">距开考</span><b>'+pad(hrs)+':'+pad(mins)+':'+pad(secs)+'</b>';
  }
  tick();
  setInterval(tick,1000);
}

/* ---------- Exams page ---------- */
function paperKey(txt){
  var m=txt.match(/(20\d\d)\s*[\/\-]\s*(\d{2,4})/);
  if(!m) return "misc";
  var y2=m[2].length===4?m[2].slice(2):m[2];
  return m[1]+"-"+y2;
}
function classifyH4(t){
  if(/英文原题/.test(t)) return "en-q";
  if(/中文翻译/.test(t)) return "zh-q";
  if(/English Model Answer/i.test(t)) return "en-a";
  if(/中文深度详解|踩分点/.test(t)) return "zh-a";
  return "other";
}
function buildExams(root){
  var nodes=Array.prototype.slice.call(root.children);
  var frag=document.createDocumentFragment(), papers=[], curP=null, curQ=null;
  var pre=el("div","paper-intro");
  nodes.forEach(function(n){
    var tag=n.tagName;
    if(tag==="H2"){
      curP={key:paperKey(n.textContent),wrap:el("div","paper-body"),intro:el("div","paper-intro"),qs:[]};
      curP.wrap.dataset.paper=curP.key; papers.push(curP); curQ=null;
      frag.appendChild(n); frag.appendChild(curP.wrap); curP.wrap.appendChild(curP.intro); return;
    }
    if(tag==="H3" && /^Q\s*\d+/i.test(n.textContent.trim())){
      if(!curP){curP={key:"misc",wrap:el("div","paper-body"),intro:el("div","paper-intro"),qs:[]};papers.push(curP);frag.appendChild(curP.wrap);curP.wrap.appendChild(curP.intro);}
      curQ={head:n,nodes:[]}; curP.qs.push(curQ); return;
    }
    if(curQ) curQ.nodes.push(n);
    else if(curP) curP.intro.appendChild(n);
    else pre.appendChild(n);
  });
  if(pre.childNodes.length) frag.insertBefore(pre,frag.firstChild);

  papers.forEach(function(p){
    p.qs.forEach(function(q){
      var title=q.head.textContent.trim();
      var m=title.match(/^(Q\s*\d+)\s*\[([^\]]+)\]\s*[｜|]\s*(?:考点[:：])?\s*(.*)$/i);
      var card=el("section","exam-card"); card.dataset.paper=p.key;
      var head=el("header","exam-card-head");
      head.appendChild(el("span","q-num",esc(m?m[1]:title.slice(0,12))));
      if(m&&m[2]) head.appendChild(el("span","q-pts",esc(m[2])));
      var topic=el("span","q-topic"); topic.textContent=(m&&m[3])?m[3]:title;
      head.appendChild(topic);
      var btn=el("button","drawer-toggle",'<span class="lbl">查看答案与详解</span><svg class="chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 8l5 5 5-5"/></svg>');
      btn.setAttribute("aria-expanded","false");
      head.appendChild(btn); card.appendChild(head);

      var body=el("div","exam-card-body"), drawer=el("div","answer-drawer"); drawer.hidden=true;
      var labels={"en-q":"英文原题 Original Question","zh-q":"中文翻译 Chinese Translation",
                  "en-a":"English Model Answer","zh-a":"中文深度详解与踩分点剖析","other":"补充说明"};
      var sections={}, cur=null;
      function sec(kind){
        if(sections[kind]) return sections[kind];
        var s=el("div","sec sec-"+kind); s.appendChild(el("div","sec-label",labels[kind]));
        var b=el("div","sec-body"); s.appendChild(b);
        if(kind==="en-a"||kind==="zh-a") drawer.appendChild(s); else body.appendChild(s);
        sections[kind]=b; return b;
      }
      q.nodes.forEach(function(n){
        if(n.tagName==="H4"){ cur=sec(classifyH4(n.textContent)); return; }
        if(!cur) cur=sec("other");
        cur.appendChild(n);
      });
      if(drawer.childNodes.length) body.appendChild(drawer);
      card.appendChild(body); p.wrap.appendChild(card);

      btn.addEventListener("click",function(){
        var open=drawer.hidden; drawer.hidden=!open;
        btn.setAttribute("aria-expanded",open?"true":"false");
        $(".lbl",btn).textContent = open ? "隐藏答案" : "查看答案与详解";
      });
    });
  });
  root.innerHTML=""; root.appendChild(frag);

  // toolbar
  var tbar=$("#toolbar"); if(!tbar) return;
  function all(open){
    $$(".exam-card",root).forEach(function(c){
      var d=$(".answer-drawer",c), b=$(".drawer-toggle",c); if(!d) return;
      d.hidden=!open; b.setAttribute("aria-expanded",open?"true":"false");
      $(".lbl",b).textContent = open?"隐藏答案":"查看答案与详解";
    });
  }
  $$("[data-expand]",tbar).forEach(function(b){b.addEventListener("click",function(){all(b.dataset.expand==="all");});});
  $$("[data-mode]",tbar).forEach(function(b){
    b.addEventListener("click",function(){
      $$("[data-mode]",tbar).forEach(function(x){x.classList.remove("active");});
      b.classList.add("active");
      root.classList.remove("mode-en","mode-zh");
      if(b.dataset.mode==="en") root.classList.add("mode-en");
      if(b.dataset.mode==="zh") root.classList.add("mode-zh");
    });
  });
  $$("[data-paper]",tbar).forEach(function(b){
    b.addEventListener("click",function(){
      $$("[data-paper]",tbar).forEach(function(x){x.classList.remove("active");});
      b.classList.add("active"); var k=b.dataset.paper;
      papers.forEach(function(p){
        var show = (k==="all" || p.key===k);
        if(p.wrap) p.wrap.hidden=!show;
        if(p.headEl) p.headEl.hidden=!show;
      });
      $$("h2",root).forEach(function(h){
        var kk=paperKey(h.textContent); if(kk==="misc") return;
        h.hidden = !(k==="all"||kk===k);
      });
    });
  });
  // build tabs from detected papers
  var tabHost=$("#paper-tabs");
  if(tabHost){
    var seen={};
    papers.forEach(function(p){ if(p.key!=="misc" && !seen[p.key]){ seen[p.key]=1;
      var b=el("button","pill",p.key); b.dataset.paper=p.key; tabHost.appendChild(b);
      b.addEventListener("click",function(){
        $$("[data-paper]",tbar).forEach(function(x){x.classList.remove("active");});
        b.classList.add("active");
        $$("h2",root).forEach(function(h){ var kk=paperKey(h.textContent); if(kk!=="misc") h.hidden=(kk!==p.key); });
        papers.forEach(function(pp){ if(pp.wrap) pp.wrap.hidden=(pp.key!==p.key); });
      });
    }});
  }
}

/* ---------- Guide page: practice cards + scope pills ---------- */
function buildGuide(root){
  // practice & past exam examples -> self-test cards
  $$("blockquote",root).forEach(function(bq){
    var txt=bq.textContent;
    var isPast=/真题例题/.test(txt);
    if(!isPast && !/原创例题/.test(txt)) return;
    var html=bq.innerHTML;
    var parts=html.split(/(?=<strong>.*?(?:解答|答案|解析|逐条推导|满分作答)|<em>.*?(?:解答|答案|解析|逐条推导|满分作答))/);
    var title=(txt.match(/(?:真题例题|原创例题)[^\n：:]*/)||[isPast?"真题例题":"原创例题"])[0].trim();
    var card=el("div","practice-card"+(isPast?" past-example":""));
    var badge=isPast?'<span class="badge" style="background:#9f1239;color:#fff">🔥 真题演练 Past Exam</span>':'<span class="badge badge-green">自测 Self-test</span>';
    var head=el("div","practice-head",badge+'<span class="t">'+esc(title)+'</span>');
    var btn=el("button","drawer-toggle",'<span class="lbl">查看解答</span><svg class="chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 8l5 5 5-5"/></svg>');
    btn.setAttribute("aria-expanded","false"); head.appendChild(btn); card.appendChild(head);
    var q=el("div","practice-q"), a=el("div","practice-a"); a.hidden=true;
    q.innerHTML=parts[0]||html; if(parts.length>1) a.innerHTML=parts.slice(1).join("");
    card.appendChild(q); if(parts.length>1) card.appendChild(a);
    btn.addEventListener("click",function(){
      var open=a.hidden; a.hidden=!open; btn.setAttribute("aria-expanded",open?"true":"false");
      $(".lbl",btn).textContent=open?"隐藏解答":"查看解答";
    });
    bq.parentNode.replaceChild(card,bq);
  });
  // scope inheritance
  var scope="none";
  Array.prototype.slice.call(root.children).forEach(function(n){
    if(/^H[1-4]$/.test(n.tagName)){
      var t=n.textContent;
      if(/🔴/.test(t)) scope="red"; else if(/🟡/.test(t)) scope="amber"; else if(/⚪/.test(t)) scope="slate";
      n.dataset.scope=scope;
    } else n.dataset.scope=scope;
  });
  var bar=$("#scope-bar");
  if(bar){
    $$("[data-scope]",bar).forEach(function(b){
      b.addEventListener("click",function(){
        $$("[data-scope]",bar).forEach(function(x){x.classList.remove("active");});
        b.classList.add("active"); var k=b.dataset.scope;
        $$("[data-scope]",root).forEach(function(n){
          if(!n.dataset.scope) return;
          n.classList.toggle("scope-hidden", !(k==="all" || n.dataset.scope===k));
        });
      });
    });
  }
}

/* ---------- Index: MVCC simulator ---------- */
function initMVCC(){
  var host=$("#mvcc"); if(!host) return;
  var state=[{k:"A",v:100,ver:1},{k:"B",v:200,ver:1},{k:"C",v:5,ver:1}];
  var txs=[
    {id:"T1",rs:["A"],ws:["A"],readVer:{A:1},set:{A:120},desc:"读取 A(v1) → 写入 A=120"},
    {id:"T2",rs:["A"],ws:["B"],readVer:{A:1},set:{B:260},desc:"读取 A(v1) → 写入 B=260"},
    {id:"T3",rs:["C"],ws:["C"],readVer:{C:1},set:{C:9},desc:"读取 C(v1) → 写入 C=9"}
  ];
  var step=0, logEl=$("#mvcc-log"), wsEl=$("#mvcc-ws"), txEl=$("#mvcc-txs"), noteEl=$("#mvcc-note");
  function fmt(){ return state.map(function(s){return s.k+"="+s.v+" (v"+s.ver+")";}).join(" · "); }
  function log(cls,msg){ var d=el("div",cls); d.textContent=msg; logEl.appendChild(d); logEl.scrollTop=logEl.scrollHeight; }
  function draw(){
    wsEl.innerHTML = state.map(function(s){
      return '<div class="ws-row"><span class="ws-key">'+s.k+'</span><span class="ws-val">'+s.v+'</span><span class="ver" data-k="'+s.k+'">v'+s.ver+'</span></div>';
    }).join("");
    txEl.innerHTML = txs.map(function(t,i){
      var cls = t.status==="valid"?"valid":(t.status==="invalid"?"invalid":"");
      if(i===step-1) cls+=" active";
      var st = t.status==="valid"?"✅ 已提交":(t.status==="invalid"?"❌ MVCC 冲突":"待执行");
      return '<div class="tx '+cls+'"><div class="tx-head">'+t.id+'<span class="tx-status">'+st+'</span></div>'+
        '<div class="tx-sets">读集 ReadSet: {'+t.rs.join(", ")+'}<br>写集 WriteSet: {'+t.ws.join(", ")+'}</div></div>';
    }).join("");
  }
  function reset(){
    state=[{k:"A",v:100,ver:1},{k:"B",v:200,ver:1},{k:"C",v:5,ver:1}];
    txs.forEach(function(t){t.status=null;});
    step=0; logEl.innerHTML=""; log("info","① 世界状态初始化："+fmt());
    noteEl.innerHTML='<b>规则：</b>Committing Peer 按区块顺序逐笔执行 <b>Validate</b>：若读集中任一键的当前版本 ≠ 模拟提案时记录的版本，则该交易被标记为 <b>MVCC Read-Write Conflict</b>（Invalid）且不更新世界状态。';
    draw();
  }
  function next(){
    if(step>=txs.length){ log("info","—— 全部交易已处理完毕 ——"); return; }
    var t=txs[step]; step++;
    var conflicts=[];
    t.rs.forEach(function(k){
      var cur=state.filter(function(s){return s.k===k;})[0];
      if(t.readVer && t.readVer[k]!==cur.ver) conflicts.push(k+" 读取 v"+t.readVer[k]+" 但当前已是 v"+cur.ver);
    });
    if(conflicts.length){
      t.status="invalid";
      log("bad","❌ "+t.id+" 校验失败："+conflicts.join("；")+" → 标记为 Invalid，写集不入账本");
      noteEl.innerHTML='<b>'+t.id+' 被判无效：</b>它读取的键在提案之后已被其他交易修改，版本号不匹配（MVCC Read-Write Conflict）。它仍然留在区块里，但不会更新世界状态。';
    } else {
      t.status="valid";
      t.ws.forEach(function(k){
        var cur=state.filter(function(s){return s.k===k;})[0];
        if(t.set[k]!=null) cur.v=t.set[k];
        cur.ver+=1;
      });
      log("ok","✅ "+t.id+" 校验通过 → 提交写集，世界状态："+fmt());
      noteEl.innerHTML='<b>'+t.id+' 校验通过：</b>读集版本与当前世界状态一致，写集被应用到世界状态，版本号 +1。';
    }
    draw();
    var bumped=wsEl.querySelectorAll(".ver"); if(bumped.length) bumped[bumped.length-1].classList.add("bump");
  }
  $("#mvcc-next").addEventListener("click",next);
  $("#mvcc-all").addEventListener("click",function(){ while(step<txs.length) next(); });
  $("#mvcc-reset").addEventListener("click",reset);
  reset();
}

/* ---------- Index: scope matrix ---------- */
function initMatrix(){
  var tb=$("#matrix-body"); if(!tb) return;
  $$("tr[data-detail]",tb).forEach(function(tr){
    tr.addEventListener("click",function(){
      var d=tr.nextElementSibling; if(!d) return;
      var open=d.hidden; d.hidden=!open; tr.classList.toggle("open",open);
    });
  });
}

/* ---------- Boot ---------- */
function loadMarkdown(){
  var src = PAGE==="guide" ? "./data/guide.md" : "./data/exams.md";
  var target=$("#md-target"); if(!target) return;
  function use(text,fromEmbedded){
    target.className="prose";
    target.innerHTML=renderMarkdown(text);
    if(PAGE==="exams") buildExams(target);
    if(PAGE==="guide") buildGuide(target);
    postProcess(target);
    buildTOC(target);
    initSearch(target);
    if(fromEmbedded) console.info("[COMP5565] 使用内嵌 Markdown 源");
  }
  function fail(err){
    var emb=document.getElementById("md-source");
    if(emb && emb.textContent.trim()) return use(emb.textContent,true);
    target.className="error";
    target.innerHTML='<b>无法加载内容文件</b>（'+esc(src)+'）。<br>请通过 HTTP 服务访问本页面，例如在项目根目录运行 <code>python3 -m http.server</code>，或直接部署到 GitHub Pages。<br><small>'+esc(err&&err.message||err)+'</small>';
  }
  if(location.protocol==="file:"){
    var emb=document.getElementById("md-source");
    if(emb && emb.textContent.trim()) return use(emb.textContent,true);
    return fail(new Error("file:// 协议下浏览器禁止 fetch 本地文件"));
  }
  fetch(src,{cache:"no-cache"}).then(function(r){
    if(!r.ok) throw new Error("HTTP "+r.status);
    return r.text();
  }).then(function(t){ use(t,false); }).catch(fail);
}

document.addEventListener("DOMContentLoaded",function(){
  initChrome();
  if(PAGE==="guide"||PAGE==="exams") loadMarkdown();
  if(PAGE==="index"){ initMatrix(); initMVCC(); }
});
})();
