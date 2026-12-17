(function(){
var P=[
{id:"sl-drums-site",n:"SL DRUMS",d:"Bateria virtual com 14 presets mixados, mixer por peça e suporte a bateria eletrônica.",p:"R$ 119,99",img:"https://saulolimah2026.github.io/sl-drums-site/kit.jpg",ver:"https://saulolimah2026.github.io/sl-drums-site/",buy:"https://pay.hotmart.com/L109026143F?off=9jfvk2hj"},
{id:"sl-drum-mix-site",n:"SL DRUM MIX",d:"Mixe cada peça da bateria, mesmo quando ela veio numa faixa só.",p:"R$ 59,90",img:"https://saulolimah2026.github.io/sl-drum-mix-site/img/capa.webp",ver:"https://saulolimah2026.github.io/sl-drum-mix-site/",buy:"https://pay.hotmart.com/M108851346F"},
{id:"sl-echo-space",n:"SL ECHO SPACE",d:"12 reverbs com shimmer, 11 delays e 29 presets para dar espaço e brilho.",p:"R$ 29,99",img:"",ver:"https://saulolimah2026.github.io/sl-echo-space/",buy:"https://pay.hotmart.com/T108727764H"}
];
var path=location.pathname;
var list=P.filter(function(x){return path.indexOf(x.id)<0});
if(!list.length)return;
var css=document.createElement("style");
css.textContent=".slo{background:#0d1017;border-top:1px solid #232937;padding:72px 0;font-family:Inter,system-ui,sans-serif;color:#e8eaf0}.slo *{box-sizing:border-box}.slo .w{max-width:1100px;margin:0 auto;padding:0 24px}.slo h2{font-size:clamp(26px,4vw,38px);text-align:center;margin:0 0 8px;font-weight:900}.slo .s{text-align:center;color:#9aa1b2;margin:0 0 34px}.slo .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;max-width:760px;margin:0 auto}.slo .c{background:#151922;border:1px solid #232937;border-radius:16px;overflow:hidden;display:flex;flex-direction:column}.slo .i{aspect-ratio:16/9;background:#0e1118 center/cover no-repeat;display:flex;align-items:center;justify-content:center;font-weight:900;letter-spacing:.08em;color:#fff}.slo .e{background:radial-gradient(circle at 30% 30%,#6d5bd0,transparent 55%),radial-gradient(circle at 75% 70%,#2bb5c9,transparent 55%),#0e1118}.slo .b{padding:18px;display:flex;flex-direction:column;gap:8px;flex:1}.slo h3{font-size:19px;margin:0}.slo p{margin:0;color:#9aa1b2;font-size:14px;flex:1}.slo .pr{font-size:22px;font-weight:800}.slo .r{display:flex;gap:10px;margin-top:4px}.slo a{flex:1;text-align:center;padding:11px 10px;border-radius:10px;font-weight:700;font-size:14px;text-decoration:none}.slo .v{border:1px solid #232937;color:#e8eaf0}.slo .k{background:linear-gradient(135deg,#c8934a,#e8b873);color:#1a1206}";
document.head.appendChild(css);
var h='<div class="w"><h2>Conheça também</h2><p class="s">Outros plugins da SL Audio. Pagamento único, sem assinatura.</p><div class="g">';
list.forEach(function(x){
h+='<div class="c"><div class="i '+(x.img?'':'e')+'"'+(x.img?' style="background-image:url(\''+x.img+'\')"':'')+'>'+(x.img?'':x.n)+'</div><div class="b"><h3>'+x.n+'</h3><p>'+x.d+'</p><div class="pr">'+x.p+'</div><div class="r"><a class="v" href="'+x.ver+'">Ver detalhes</a><a class="k" href="'+x.buy+'" target="_blank" rel="noopener">Comprar</a></div></div></div>';
});
h+='</div></div>';
var sec=document.createElement("section");sec.className="slo";sec.innerHTML=h;
var f=document.querySelector("footer");
if(f&&f.parentNode)f.parentNode.insertBefore(sec,f);else document.body.appendChild(sec);
})();
