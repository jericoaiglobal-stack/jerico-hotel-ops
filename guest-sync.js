/* Jerico Hotel Ops – guest page (QR) connected to the hotel's live data */
(function(){
var SB_URL='https://huqtplgefdeonmkahgmc.supabase.co',SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh1cXRwbGdlZmRlb25ta2FoZ21jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNTc5MzQsImV4cCI6MjExMjgzMzkzNH0.t9e3FhWM4vrolaCpeu44qrHThKv54ID-RI9F7A2wurA';
var h=new URLSearchParams(location.search).get('h');if(!h||!window.supabase||!/^[0-9a-f-]{36}$/i.test(h))return;
var sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
var _set=Storage.prototype.setItem;
function ids(raw){try{return ((JSON.parse(raw||'null')||{}).tk||[]).map(function(t){return t.id})}catch(e){return []}}
var known=ids(localStorage.getItem('jho_v1'));
sb.rpc('guest_info',{p_hotel:h}).then(function(r){if(r.error||!r.data)return;var d=r.data,ch=false;
 ['jho_kb','jho_menu','jho_svc_txt','jho_faq_txt'].forEach(function(k){var v=d[k];if(v==null)return;var s=typeof v=='string'?v:JSON.stringify(v);if(localStorage.getItem(k)!==s){_set.call(localStorage,k,s);ch=true}});
 var key='jhog_'+h;if(ch&&!sessionStorage.getItem(key)){sessionStorage.setItem(key,'1');location.reload()}});
Storage.prototype.setItem=function(k,v){_set.call(this,k,v);if(this!==window.localStorage||k!=='jho_v1')return;
 try{var D=JSON.parse(v);(D.tk||[]).forEach(function(t){if(known.indexOf(t.id)>=0)return;known.push(t.id);
  sb.rpc('guest_request',{p_hotel:h,p_task:{t:t.t,r:t.r,p:t.p,d:t.d,items:t.items||null}}).then(function(x){if(x.error)console.warn('guest_request',x.error.message)})})}catch(e){}};
})();
