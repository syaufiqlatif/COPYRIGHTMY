/* Local display preferences only; no calculation facts or results are stored. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.CopyrightDisplayPreferences=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  const key='copyrightmy.display.v1';
  const normalize=value=>({
    language:value?.language==='ms'?'ms':'en',
    theme:value?.theme==='dark'?'dark':'light'
  });
  const read=storage=>{
    try{return normalize(JSON.parse(storage?.getItem(key)||'null'));}
    catch{return normalize(null);}
  };
  const write=(storage,value)=>{
    try{if(!storage)return false;storage.setItem(key,JSON.stringify(normalize(value)));return true;}
    catch{return false;}
  };
  return {key,read,write};
});
