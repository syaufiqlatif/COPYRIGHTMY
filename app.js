(function(){'use strict';
const E=CopyrightEngine,$=id=>document.getElementById(id);let lang=0,last=null;const T=(a,b)=>[a,b][lang];
const dictionary={title:['Malaysian Copyright Duration Calculator','Kalkulator Tempoh Hak Cipta Malaysia'],subtitle:['Estimate the duration of a specific right under sections 17–23B.','Anggar tempoh sesuatu hak di bawah seksyen 17–23B.'],credit:['Concept and legal framework','Konsep dan kerangka perundangan'],step1:['Calculation details','Butiran pengiraan'],calcType:['Choose how to calculate','Pilih kaedah pengiraan'],scopeWork:['By category of work','Mengikut kategori karya'],scopeRight:['By category of right / special case','Mengikut kategori hak / kes khas'],asof:['Check copyright status on','Semak status hak cipta pada'],datehelp:['Today is selected automatically. Change it only if you want to check protection on another date.','Tarikh hari ini dipilih secara automatik. Ubah hanya jika anda ingin menyemak perlindungan pada tarikh lain.'],historic:['Results check the duration of the selected right, not ownership or permission to use the work.','Keputusan menyemak tempoh hak yang dipilih, bukan pemilikan atau kebenaran menggunakan karya.'],calc:['Calculate','Kira'],example:['Example','Contoh'],reset:['Reset','Set semula'],step2:['Your calculation','Pengiraan anda'],empty:['Choose a category, enter the relevant facts, then calculate.','Pilih kategori, masukkan fakta berkaitan dan tekan Kira.'],status:['Estimated copyright status','Anggaran status hak cipta'],method:['Calculation and legal explanation','Pengiraan dan penjelasan undang-undang'],copy:['Copy','Salin'],export:['Export TXT','Eksport TXT'],print:['Print / PDF','Cetak / PDF'],basis:['Legal basis and limitations','Asas dan batasan undang-undang'],disclaimer:['Independent educational and research tool. It is not legal advice or endorsed by any organisation. Results assume the selected right qualifies and subsists; expiry of one right does not clear other rights.','Alat pendidikan dan penyelidikan bebas. Bukan nasihat undang-undang atau pengendorsan mana-mana organisasi. Keputusan mengandaikan hak tersebut layak dan wujud; tamat satu hak tidak menamatkan hak lain.'],version:['Consolidated text as at 30 June 2022 (AGC updated text, not an authenticated reprint).','Teks dikemas kini setakat 30 Jun 2022 (teks AGC, bukan cetakan semula sahih).'],limits:['Read legal assumptions','Baca andaian undang-undang'],limittext:['Check sections 3, 4, 7–11, 13B, 16A–16B, 25–25A and savings/transitional provisions, foreign-work rules and subsequent amendments. Section 21 is deleted. Historical works may be governed by earlier rules. For section 17(1), this tool uses the calendar-year convention from Berne Convention Article 7(5); the Malaysian section itself states 50 years after death without expressly specifying 1 January. The exact legal expiry may need confirmation, especially in the final year. The older-work note is a precaution, not an expiry rule. Official legislative and judicial texts may be excluded. Section 23A is not resolved automatically when performance and sound fixation years differ. No personal information is uploaded.','Semak seksyen 3, 4, 7–11, 13B, 16A–16B, 25–25A serta peruntukan kecualian/peralihan, karya asing dan pindaan kemudian. Seksyen 21 dimansuhkan. Karya lama mungkin tertakluk kepada peraturan terdahulu. Bagi seksyen 17(1), kalkulator menggunakan kaedah tahun kalendar menurut Perkara 7(5) Konvensyen Berne; seksyen Malaysia itu sendiri menyatakan 50 tahun selepas kematian tanpa menetapkan 1 Januari secara nyata. Tarikh tamat undang-undang mungkin perlu disahkan, khususnya pada tahun terakhir. Nota karya lama ialah langkah berjaga-jaga, bukan kaedah tamat tempoh. Teks rasmi perundangan dan kehakiman mungkin dikecualikan. Seksyen 23A tidak diputuskan secara automatik apabila tahun persembahan dan penetapan bunyi berbeza. Tiada maklumat peribadi dimuat naik.'],footer:['Runs locally in your browser, with no external scripts or API keys.','Berfungsi dalam pelayar anda tanpa skrip luar atau kunci API.']};
const categoryGroups={
 work:[{keys:['literary','music','art','film','sound','broadcast','edition']}],
 right:[
  {label:['Special copyright duration rules','Peraturan tempoh hak cipta khas'],keys:['gov','anon']},
  {label:['Related rights','Hak berkaitan'],keys:['perform','rem']}
 ]
};
const mode=()=>$('scope-right').checked?'right':'work';
function populateKinds(preferred){
 const select=$('kind');select.replaceChildren();
 for(const group of categoryGroups[mode()]){
  let parent=select;
  if(group.label){parent=document.createElement('optgroup');parent.label=group.label[lang];select.append(parent);}
  for(const key of group.keys){const o=document.createElement('option');o.value=key;o.textContent=E.names[key][lang];parent.append(o);}
 }
 if(preferred&&Array.from(select.options).some(o=>o.value===preferred))select.value=preferred;
 $('kind-label').textContent=mode()==='work'?T('Category of work','Kategori karya'):T('Category of right or special case','Kategori hak atau kes khas');
}
const today=()=>{const f=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const p=t=>f.find(x=>x.type===t).value;return `${p('year')}-${p('month')}-${p('day')}`};
const values=()=>Object.fromEntries(Array.from($('fields').querySelectorAll('input:not([type=radio]), select, input[type=radio]:checked')).map(e=>[e.type==='radio'?e.name:e.id,e.value]));
function clear(){last=null;$('result').hidden=true;$('empty').hidden=false;$('error').textContent='';$('notice').textContent=''}
function render(v={}){const k=$('kind').value, f=$('fields');f.replaceChildren();
 const field=(id,a,b,opts,optional=false,type='number')=>{const label=document.createElement('label');label.htmlFor=id;label.textContent=T(a,b);let el=document.createElement(opts?'select':'input');el.id=id;if(opts){for(const [val,en,bm] of opts){let o=document.createElement('option');o.value=val;o.textContent=T(en,bm);el.append(o)}}else{el.type=type;el.required=!optional;if(type==='number'){el.min='1';el.max='9999';el.step='1';el.placeholder='2000'}}if(v[id]!=null)el.value=v[id];f.append(label,el);return el.value};
 const authorStatus=(i=1,multi=false)=>field('alive'+(i===1?'':i),multi?'Author '+i+' — status':'Author status',multi?'Pengarang '+i+' — status':'Status pengarang',[['dead','Deceased','Meninggal dunia'],['alive','Alive','Masih hidup'],['unknown','Unknown','Tidak diketahui']]);
 const death=(i=1,multi=false)=>field('death'+(i===1?'':i),multi?'Author '+i+' — date of death':'Date of death',multi?'Pengarang '+i+' — tarikh kematian':'Tarikh kematian',null,false,'date');
 const yr=(id,a,b,o=false)=>field(id,a,b,null,o);const pub=()=>field('pub','Publication status','Status penerbitan',[['yes','Published','Diterbitkan'],['no','Unpublished','Belum diterbitkan'],['unknown','Unknown','Tidak diketahui']]);
 function authors(){
  let group=document.createElement('fieldset');group.className='authorship';let legend=document.createElement('legend');legend.textContent=T('Is there another joint author?','Adakah terdapat pengarang bersama lain?');group.append(legend);
  let hint=document.createElement('p');hint.className='hint';hint.textContent=T('Select Yes if two or more people jointly authored this work.','Pilih Ya jika dua orang atau lebih bersama-sama mengarang karya ini.');group.append(hint);
  const chosen=k==='joint'?'yes':(v.joint||'no');
  let choices=document.createElement('div');choices.className='choices';
  for(const [val,en,bm] of [['no','No','Tidak'],['yes','Yes','Ya']]){
   const l=document.createElement('label'),el=document.createElement('input');el.type='radio';el.name='joint';el.value=val;el.id='joint-'+val;el.checked=chosen===val;el.disabled=k==='joint'&&val==='no';l.append(el,document.createTextNode(T(en,bm)));choices.append(l);
  }group.append(choices);f.append(group);
  const multi=chosen==='yes';let n=1;
  if(multi){n=+field('authorCount','Number of authors (including the first author)','Bilangan pengarang (termasuk pengarang pertama)',Array.from({length:9},(_,i)=>[String(i+2),String(i+2),String(i+2)]));}
  const statuses=[];for(let i=1;i<=n;i++){const status=authorStatus(i,multi);statuses.push(status);if(status==='dead')death(i,multi);}
  return statuses.includes('alive')?'alive':statuses.includes('unknown')?'unknown':'dead';
 }
 if(k==='art'){
  const type=field('artType','Type of artistic work','Jenis karya seni',Object.entries(E.artTypes).map(([key,label])=>[key,...label]));
  if(type==='photo'){const note=document.createElement('p');note.className='hint';note.textContent=T('A photograph is an artistic work (sections 3 and 7(1)(c)). For the author’s details below, use the person who arranged for the photograph to be taken.','Fotograf ialah karya seni (seksyen 3 dan 7(1)(c)). Untuk butiran pengarang di bawah, gunakan orang yang mengurus pengambilan fotograf.');f.append(note);}
 }
 if(E.known.includes(k)||k==='post'){
  const state=authors();if(state==='dead'){
   let p=field('pub',k==='joint'||f.querySelector('#joint-yes:checked')?'Was the work first published before or after the last author died?':'Was the work first published before or after the author died?',k==='joint'||f.querySelector('#joint-yes:checked')?'Adakah karya pertama kali diterbitkan sebelum atau selepas pengarang terakhir meninggal dunia?':'Adakah karya pertama kali diterbitkan sebelum atau selepas pengarang meninggal dunia?',k==='post'?[['after','First published after death','Pertama kali diterbitkan selepas kematian'],['no','Still unpublished','Belum diterbitkan'],['unknown','Unknown','Tidak diketahui']]:[['before','Published before death','Diterbitkan sebelum kematian'],['after','First published after death','Pertama kali diterbitkan selepas kematian'],['no','Still unpublished','Belum diterbitkan'],['unknown','Unknown','Tidak diketahui']]);if(p==='after')yr('published','First publication year','Tahun penerbitan pertama');
  }
 }
 else if(k==='anon'){let i=field('identity','Author identity','Identiti pengarang',[['unknown','Still unknown','Masih tidak diketahui'],['known','Identity revealed','Identiti diketahui']]);if(i==='known'){authors()}else{let p=field('pub','Anonymous / pseudonymous publication','Penerbitan tanpa nama / nama samaran',[['yes','Published','Diterbitkan'],['no','Not established','Belum dipastikan']]);if(p==='yes'){yr('made','Creation year','Tahun penciptaan');yr('published','First publication year','Tahun penerbitan pertama');yr('available','First public availability year (if applicable)','Tahun pertama tersedia kepada awam (jika berkenaan)',true)}}}
 else if(k==='perform'){yr('given','Performance year','Tahun persembahan');yr('fixed','Sound fixation year (if applicable)','Tahun penetapan bunyi (jika berkenaan)',true)}
 else if(['sound','rem','film','gov'].includes(k)){let p=pub();if(p==='yes'){yr('trigger','First publication year','Tahun penerbitan pertama');if(['sound','rem'].includes(k))yr('fixed','Fixation year (if known)','Tahun penetapan (jika diketahui)',true)}else if(p==='no'&&['sound','rem'].includes(k))yr('trigger','Fixation year','Tahun penetapan')}
 else yr('trigger',k==='broadcast'?'First broadcast year':'First edition publication year',k==='broadcast'?'Tahun siaran pertama':'Tahun penerbitan edisi pertama');
 f.querySelectorAll('select, input[type=radio]').forEach(e=>e.addEventListener('change',()=>{let v=values();render(v);clear()}));f.querySelectorAll('input:not([type=radio])').forEach(e=>e.addEventListener('input',clear));}
const statuses={within:['Still within the protection period','Masih dalam tempoh perlindungan'],expired:['Estimated protection period has ended','Anggaran tempoh perlindungan telah tamat'],alive:['Author still alive — no fixed expiry','Pengarang masih hidup — tiada tarikh tamat tetap'],pending:['Expiry not determinable','Tamat tempoh tidak dapat ditentukan'],review:['Legal review required','Semakan undang-undang diperlukan']};
const fmt=s=>new Date(s+'T12:00:00').toLocaleDateString(lang?'ms-MY':'en-GB',{day:'numeric',month:'long',year:'numeric'});
function show(r){
 last=r;$('empty').hidden=true;$('result').hidden=false;$('status').textContent=statuses[r.status][lang];
 $('expiry').textContent=r.end?T('Estimated last day of protection: ','Anggaran hari terakhir perlindungan: ')+fmt(r.end):'';
 $('facts').replaceChildren();
 const add=(label,value)=>{if(value==null||value==='')return;let dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;$('facts').append(dt,dd)};
 add(T('Category','Kategori'),E.names[r.k][lang]);
 if(r.artType&&r.artType!=='general')add(T('Type of artistic work','Jenis karya seni'),E.artTypes[r.artType][lang]);
 if(r.artType==='photo')add(T('Classification / authorship','Pengelasan / kepengarangan'),T('Sections 3 and 7(1)(c)','Seksyen 3 dan 7(1)(c)'));
 if(r.joint)add(T('Joint authorship','Pengarang bersama'),r.authorCount?T(r.authorCount+' authors',r.authorCount+' pengarang'):T('Yes','Ya'));
 add(T('Legal provision','Peruntukan undang-undang'),T('Section ','Seksyen ')+r.section);
 add(T('Status checked on','Status disemak pada'),fmt(r.asof));
 if(r.year!==null){
  add(T('Relevant year','Tahun berkaitan'),String(r.year));
  add(T('50-year count begins','Pengiraan 50 tahun bermula'),fmt(r.start));
  add(T('Duration counted','Tempoh dikira'),T('50 calendar years','50 tahun kalendar'));
  add(T('Estimated last day of protection','Anggaran hari terakhir perlindungan'),fmt(r.end));
  add(T('After expiry (this right only)','Selepas tamat (hak ini sahaja)'),fmt(r.after));
 }else if(r.formula)add(T('Calculation','Pengiraan'),r.formula[lang]);
 $('reason').textContent=r.reason[lang];
 $('warning').hidden=!r.warnings.length;$('warning').replaceChildren();for(const w of r.warnings){const p=document.createElement('p');p.textContent=w[lang];$('warning').append(p);}
 $('notice').textContent='';
}
function submit(e){e?.preventDefault();clear();try{show(E.calculate($('kind').value,values(),$('asof').value))}catch(e){try{$('error').textContent=JSON.parse(e.message)[lang]}catch{$('error').textContent=T('Check your entries.','Semak maklumat anda.')}}}
function translate(){document.documentElement.lang=lang?'ms':'en';document.querySelectorAll('[data-t]').forEach(e=>e.textContent=dictionary[e.dataset.t][lang]);populateKinds($('kind').value);$('lang').textContent=lang?'EN':'BM';render(values());if(last)show(last)}
document.querySelectorAll('input[name=scope]').forEach(el=>el.addEventListener('change',()=>{populateKinds();render();clear()}));$('kind').addEventListener('change',()=>{render();clear()});$('asof').addEventListener('input',clear);$('form').addEventListener('submit',submit);$('form').addEventListener('reset',()=>setTimeout(()=>{$('scope-work').checked=true;populateKinds('literary');$('asof').value=today();render();clear()},0));$('example').onclick=()=>{$('scope-work').checked=true;populateKinds('film');$('asof').value=today();render({pub:'yes',trigger:'2000'});submit()};$('lang').onclick=()=>{lang=1-lang;translate()};$('theme').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';$('theme').setAttribute('aria-pressed',String(d.dataset.theme==='dark'))};
const report=()=>['CopyrightMY — Dr. Mohd Syaufiq Abdul Latif',E.names[last.k][lang],statuses[last.status][lang],$('expiry').textContent,Array.from($('facts').children).map(e=>e.textContent).join('\n'),$('reason').textContent,$('warning').textContent,dictionary.disclaimer[lang],'https://www.myipo.gov.my/copyright-act/'].filter(Boolean).join('\n\n');
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(report());$('notice').textContent=T('Copied.','Disalin.')}catch{const a=document.createElement('textarea');a.value=report();document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}if(ok){a.remove();$('notice').textContent=T('Copied.','Disalin.')}else{$('notice').textContent=T('Select and copy the text below.','Pilih dan salin teks di bawah.');a.remove();$('notice').append(a)}}};$('export').onclick=()=>{const u=URL.createObjectURL(new Blob([report()],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download='CopyrightMY-assessment.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)};$('print').onclick=()=>window.print();$('asof').value=today();populateKinds();render();
})();



