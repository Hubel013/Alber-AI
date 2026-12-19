/* Palette d'Alber, partagée par l'accueil, l'admin et les pages légales.
   Copie de la palette définie dans le <head> de index.html : garder les deux synchronisées. */
(function(){
window.albThemes={ocean:null,rouge:[2,1],orange:[24,1],jaune:[48,1],vert:[130,.85],indigo:[248,1],violet:[275,1],rose:[335,1],graphite:[220,.1]};
window.albColor=function(id,dark){
  var T=albThemes[id],st=document.documentElement.style,K=["bg","side","text","muted","line","accent","accent-t","ubg","card","hover","g1","g2","pre","link"];
  function hx(h,s,l){s/=100;l/=100;var a=s*Math.min(l,1-l),f=function(n){var k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return"#"+[f(0),f(8),f(4)].map(function(x){return(x<16?"0":"")+x.toString(16)}).join("")}
  if(!T){K.forEach(function(k){st.removeProperty("--"+k)});return dark?"#0e1a2b":"#f6f8fb"}
  var h=T[0],k=T[1],S=function(x){return Math.round(x*k)},v;
  if(dark)v={bg:hx(h,S(26),9),side:hx(h,S(24),6),text:hx(h,S(30),94),muted:hx(h,S(14),66),line:hx(h,S(22),22),accent:hx(h,S(70),68),"accent-t":hx(h,S(60),8),ubg:hx(h,S(32),22),card:hx(h,S(26),13),hover:hx(h,S(26),18),g1:hx(h,S(26),9),g2:hx(h,S(26),9),pre:hx(h,S(28),7),link:hx(h,S(80),74)};
  else v={bg:hx(h,S(30),97),side:hx(h,S(26),94),text:hx(h,S(40),10),muted:hx(h,S(14),38),line:hx(h,S(24),86),accent:hx(h,S(75),34),"accent-t":"#ffffff",ubg:hx(h,S(45),91),card:"#ffffff",hover:hx(h,S(30),91),g1:hx(h,S(30),97),g2:hx(h,S(30),97),pre:hx(h,S(28),95),link:hx(h,S(80),30)};
  for(var n in v)st.setProperty("--"+n,v[n]);
  return v.bg;
};
try{
  var p=JSON.parse(localStorage.getItem("alber_prefs")||"{}"),t=p.theme||"auto",
  d=t==="dark"||(t==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches),r=document.documentElement;
  r.dataset.theme=d?"dark":"light";
  var rb=parseFloat(p.radius);r.style.setProperty("--rb",(isNaN(rb)?12:Math.max(0,Math.min(28,rb)))+"px");
  var mc=albColor(p.color,d),m=document.querySelector('meta[name="theme-color"]');if(m)m.content=mc;
}catch(e){document.documentElement.dataset.theme="dark"}
})();
