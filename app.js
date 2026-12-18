(function(){'use strict';
const E=CopyrightEngine,$=id=>document.getElementById(id);let lang=0,last=null;const T=(a,b)=>[a,b][lang];
const dictionary={title:['Malaysian Copyright Duration Calculator','Kalkulator Tempoh Hak Cipta Malaysia'],subtitle:['Estimate the duration of a specific right under sections 17–23B.','Anggar tempoh sesuatu hak di bawah seksyen 17–23B.'],credit:['Concept and legal framework','Konsep dan kerangka perundangan'],step1:['Calculation details','Butiran pengiraan'],calcType:['Choose how to calculate','Pilih kaedah pengiraan'],scopeWork:['By category of work','Mengikut kategori karya'],scopeRight:['By category of right / special case','Mengikut kategori hak / kes khas'],asof:['Check copyright status on','Semak status hak cipta pada'],datehelp:['Today is selected automatically. Change it only if you want to check protection on another date.','Tarikh hari ini dipilih secara automatik. Ubah hanya jika anda ingin menyemak perlindungan pada tarikh lain.'],historic:['Results check the duration of the selected right, not ownership or permission to use the work.','Keputusan menyemak tempoh hak yang dipilih, bukan pemilikan atau kebenaran menggunakan karya.'],calc:['Calculate','Kira'],example:['Example','Contoh'],reset:['Reset','Set semula'],step2:['Your calculation','Pengiraan anda'],empty:['Choose a category, enter the relevant facts, then calculate.','Pilih kategori, masukkan fakta berkaitan dan tekan Kira.'],status:['Estimated copyright status','Anggaran status hak cipta'],method:['Calculation and legal explanation','Pengiraan dan penjelasan undang-undang'],copy:['Copy','Salin'],export:['Export TXT','Eksport TXT'],print:['Print / PDF','Cetak / PDF'],basis:['Legal basis and limitations','Asas dan batasan undang-undang'],disclaimer:['Independent educational and research tool. It is not legal advice or endorsed by any organisation. Results assume the selected right qualifies and subsists; expiry of one right does not clear other rights.','Alat pendidikan dan penyelidikan bebas. Bukan nasihat undang-undang atau pengendorsan mana-mana organisasi. Keputusan mengandaikan hak tersebut layak dan wujud; tamat satu hak tidak menamatkan hak lain.'],version:['Consolidated text as at 30 June 2022 (AGC updated text, not an authenticated reprint).','Teks dikemas kini setakat 30 Jun 2022 (teks AGC, bukan cetakan semula sahih).'],limits:['Read legal assumptions','Baca andaian undang-undang'],limittext:['Check sections 3, 4, 7–11, 13B, 16A–16B, 25–25A and savings/transitional provisions, foreign-work rules and subsequent amendments. Section 21 is deleted. Historical works may be governed by earlier rules. For section 17(1), this tool uses the calendar-year convention from Berne Convention Article 7(5); the Malaysian section itself states 50 years after death without expressly specifying 1 January. The exact legal expiry may need confirmation, especially in the final year. The older-work note is a precaution, not an expiry rule. Official legislative and judicial texts may be excluded. Section 23A is not resolved automatically when performance and sound fixation years differ. No personal information is uploaded.','Semak seksyen 3, 4, 7–11, 13B, 16A–16B, 25–25A serta peruntukan kecualian/peralihan, karya asing dan pindaan kemudian. Seksyen 21 dimansuhkan. Karya lama mungkin tertakluk kepada peraturan terdahulu. Bagi seksyen 17(1), kalkulator menggunakan kaedah tahun kalendar menurut Perkara 7(5) Konvensyen Berne; seksyen Malaysia itu sendiri menyatakan 50 tahun selepas kematian tanpa menetapkan 1 Januari secara nyata. Tarikh tamat undang-undang mungkin perlu disahkan, khususnya pada tahun terakhir. Nota karya lama ialah langkah berjaga-jaga, bukan kaedah tamat tempoh. Teks rasmi perundangan dan kehakiman mungkin dikecualikan. Seksyen 23A tidak diputuskan secara automatik apabila tahun persembahan dan penetapan bunyi berbeza. Tiada maklumat peribadi dimuat naik.'],footer:['Runs locally in your browser, with no external scripts or API keys.','Berfungsi dalam pelayar anda tanpa skrip luar atau kunci API.']};
Object.assign(dictionary,{
 originLabel:['Is this a Malaysian or foreign work?','Adakah ini karya Malaysia atau karya asing?'],
 originMY:['Malaysian work (default)','Karya Malaysia (lalai)'],originForeign:['Foreign work','Karya asing'],originUnknown:['Not sure','Tidak pasti'],
 foreignExampleTitle:['Example: a UK book (life + 70 vs life + 50)','Contoh: buku UK (hayat + 70 berbanding hayat + 50)'],
 foreignExampleText:['A British author died in 2000. A book first published in the UK during their lifetime generally expires there on 31 December 2070. Under the Malaysian estimate, protection ends on 31 December 2050 if Regulation 5 applies (UK CDPA 1988, s.12; Malaysian Regulations 1990, reg.5).','Seorang pengarang British meninggal dunia pada tahun 2000. Buku yang pertama kali diterbitkan di UK semasa hayatnya lazimnya tamat perlindungan di sana pada 31 Disember 2070. Mengikut anggaran Malaysia, perlindungan tamat pada 31 Disember 2050 jika Peraturan 5 terpakai (Akta UK CDPA 1988, s.12; Peraturan Malaysia 1990, per.5).'],
 tryForeignExample:['Try this example','Cuba contoh ini'],
 regLink:['Foreign-work Regulations 1990','Peraturan karya asing 1990']
});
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
const readFields=id=>Object.fromEntries(Array.from($(id).querySelectorAll('input:not([type=radio]), select, input[type=radio]:checked')).map(e=>[e.type==='radio'?e.name:e.id,e.value]));
const foreignValues=()=>({origin:$('origin').value,...readFields('foreign-fields')});
const values=()=>({...readFields('fields'),...foreignValues()});
function renderForeign(v={}){
 const f=$('foreign-fields'),origin=$('origin').value,k=$('kind').value;f.replaceChildren();
 const note=(a,b)=>{const el=document.createElement('p');el.className='hint';el.textContent=T(a,b);f.append(el)};
 const field=(id,a,b,opts,type='text')=>{
  const label=document.createElement('label');label.htmlFor=id;label.textContent=T(a,b);const el=document.createElement(opts?'select':'input');el.id=id;
  if(opts){for(const [key,en,bm] of opts){const o=document.createElement('option');o.value=key;o.textContent=T(en,bm);el.append(o);}}
  else{el.type=type;if(type==='text'){el.maxLength=120;el.placeholder=T('e.g. United Kingdom','cth. United Kingdom');}}
  if(v[id]!=null)el.value=v[id];f.append(label,el);return el.value;
 };
 if(origin==='my')return;
 if(origin==='unknown'){note('Complete the Malaysian calculation for reference. Confirm the work’s origin and qualification before relying on the expiry.','Lengkapkan pengiraan Malaysia sebagai rujukan. Sahkan asal dan kelayakan karya sebelum bergantung pada tarikh tamat.');return;}
 field('country', ['sound','broadcast','edition'].includes(k)?'Relevant country (optional)':'Country of origin (optional)', ['sound','broadcast','edition'].includes(k)?'Negara berkaitan (pilihan)':'Negara asal (pilihan)');
 if(!E.foreignEligible.includes(k)){
  note('For this special right, the calculator does not automatically apply Regulation 5. Check the applicable statutory qualification rules.','Bagi hak khas ini, kalkulator tidak menggunakan Peraturan 5 secara automatik. Semak peruntukan kelayakan yang terpakai.');
 }else{
  const details=document.createElement('details'),summary=document.createElement('summary'),p=document.createElement('p');
  summary.textContent=T('How to identify the applicable country','Cara menentukan negara yang terpakai');
  p.textContent=['sound','broadcast'].includes(k)?T('Regulation 4: check the relevant WTO member country under '+(k==='sound'?'Schedule 1.':'Schedule 2.'),'Peraturan 4: semak negara ahli WTO berkaitan di bawah '+(k==='sound'?'Jadual 1.':'Jadual 2.')):k==='edition'?T('Regulation 4, Schedule 3: the United Kingdom is listed. Check independent qualification under section 9.','Peraturan 4, Jadual 3: United Kingdom disenaraikan. Semak kelayakan bebas di bawah seksyen 9.'):T('Regulation 2: usually the country of first publication if a Berne member; for first publication in several member countries, the one with the shortest term; for unpublished works or first publication only outside Berne, a member country of citizenship or residence at the material time. Check qualification under Regulation 3.','Peraturan 2: lazimnya negara penerbitan pertama jika ahli Berne; jika pertama kali diterbitkan di beberapa negara ahli, negara dengan tempoh terpendek; bagi karya belum diterbitkan atau hanya diterbitkan di luar Berne, negara ahli tempat kewarganegaraan atau pemastautinan pada masa berkaitan. Semak kelayakan di bawah Peraturan 3.');
  details.append(summary,p);f.append(details);
  const basis=field('foreignBasis','How does this work qualify for protection in Malaysia?','Bagaimanakah karya ini layak mendapat perlindungan di Malaysia?',[['unknown','Not sure','Tidak pasti'],['only','Only through the 1990 foreign-work Regulations','Hanya melalui Peraturan karya asing 1990'],['direct','Qualifies directly under the Copyright Act','Layak secara langsung di bawah Akta Hak Cipta']]);
  note('Regulation 5 applies only if protection subsists solely through those Regulations. If not sure, the result is conditional.','Peraturan 5 terpakai hanya jika perlindungan wujud semata-mata melalui Peraturan tersebut. Jika tidak pasti, keputusan adalah bersyarat.');
  if(basis!=='direct'){
   field('foreignEnd','Last day of foreign protection (if known)','Hari terakhir perlindungan asing (jika diketahui)',null,'date');
   note('Enter the verified last day of protection under the applicable foreign law. Leave blank if unknown; the calculator will show the Malaysian estimate as a reference.','Masukkan hari terakhir perlindungan yang disahkan di bawah undang-undang asing. Biarkan kosong jika tidak diketahui; kalkulator akan menunjukkan anggaran Malaysia sebagai rujukan.');
  }
 }
 f.querySelectorAll('select').forEach(el=>el.addEventListener('change',()=>{renderForeign(foreignValues());clear()}));
 f.querySelectorAll('input').forEach(el=>el.addEventListener('input',clear));
}

function clear(){last=null;$('result').hidden=true;$('empty').hidden=false;$('error').textContent='';$('notice').textContent=''}
function render(v={}){const k=$('kind').value, f=$('fields');f.replaceChildren();
 const field=(id,a,b,opts,optional=false,type='number')=>{const label=document.createElement('label');label.htmlFor=id;label.textContent=T(a,b);let el=document.createElement(opts?'select':'input');el.id=id;if(opts){for(const [val,en,bm] of opts){let o=document.createElement('option');o.value=val;o.textContent=T(en,bm);el.append(o)}}else{el.type=type;el.required=!optional;if(type==='number'){el.min='1';el.max='9999';el.step='1';el.placeholder='2000'}}if(v[id]!=null)el.value=v[id];f.append(label,el);return el.value};
 const authorStatus=(i=1,multi=false)=>field('alive'+(i===1?'':i),multi?'Author '+i+' — status':'Author status',multi?'Pengarang '+i+' — status':'Status pengarang',[['dead','Deceased','Meninggal dunia'],['alive','Alive','Masih hidup'],['unknown','Unknown','Tidak diketahui']]);
 const death=(i=1,multi=false)=>field('death'+(i===1?'':i),multi?'Author '+i+' — date of death':'Date of death',multi?'Pengarang '+i+' — tarikh kematian':'Tarikh kematian',null,false,'date');
 const yr=(id,a,b,o=false)=>field(id,a,b,null,o);const pub=()=>field('pub','Publication status','Status penerbitan',[['yes','Published','Diterbitkan'],['no','Unpublished','Belum diterbitkan'],['unknown','Unknown','Tidak diketahui']]);
 function authors(){
  const options=[['1','1 (single author)','1 (seorang pengarang)'],...Array.from({length:9},(_,i)=>[String(i+2),String(i+2),String(i+2)]),['more','More than 10','Lebih daripada 10'],['unknown','Joint authors — number unknown','Pengarang bersama — bilangan tidak diketahui']];
  const choice=field('authorChoice','Number of authors (optional)','Bilangan pengarang (pilihan)',options);
  const note=(a,b)=>{const el=document.createElement('p');el.className='hint';el.textContent=T(a,b);f.append(el)};
  const hidden=(id,value)=>{const el=document.createElement('input');el.type='hidden';el.id=id;el.value=value;f.append(el)};
  let n=choice==='unknown'?null:Number(choice);
  if(choice==='more'){
   field('customCount','Total number of authors','Jumlah pengarang',null,false);
   const el=$('customCount');el.min='11';el.max='100';el.placeholder='11–100';if(v.customCount==null)el.value='11';n=Number(el.value);
  }
  const multi=choice!=='1';
  hidden('joint',multi?'yes':'no');
  hidden('authorCount',n===null?'':String(n));
  if(!multi){note('One author is selected by default. Change the number only if this is a work of joint authorship.','Seorang pengarang dipilih secara lalai. Ubah bilangan jika karya ini ialah karya pengarang bersama.');const status=authorStatus();if(status==='dead')death();return status;}
  note('For joint authorship, section 17(4) uses the last surviving author. No author names are needed.','Bagi karya pengarang bersama, seksyen 17(4) menggunakan pengarang yang meninggal dunia terakhir. Nama pengarang tidak diperlukan.');
  let method='last';
  if(n!==null){
   // The shortcut also works for very large groups without collecting every death date.
   const methodOpts=[['all','Enter details for each author','Masukkan butiran setiap pengarang'],['last','Use the last surviving author only','Gunakan pengarang terakhir sahaja']];
   if(choice==='more'&&v.authorMode==null)methodOpts.reverse();
   method=field('authorMode','How would you like to enter the author details?','Bagaimanakah anda ingin memasukkan butiran pengarang?',methodOpts);
  }else hidden('authorMode','last');
  if(method==='last'){
   const status=field('lastAlive','Last surviving author — status','Pengarang terakhir — status',[['unknown','Unknown','Tidak diketahui'],['dead','All authors deceased; last death known','Semua pengarang meninggal dunia; tarikh terakhir diketahui'],['alive','At least one author alive','Sekurang-kurangnya seorang masih hidup']]);
   if(status==='dead')field('lastDeath','Date the last surviving author died','Tarikh kematian pengarang terakhir',null,false,'date');
   note('Choose deceased only if you know all authors have died and know the latest death date. Otherwise select Alive or Unknown.','Pilih meninggal dunia hanya jika semua pengarang telah meninggal dunia dan tarikh terakhir diketahui. Jika tidak, pilih Masih hidup atau Tidak diketahui.');
   return status;
  }
  if(!Number.isInteger(n)||n<2||n>100)return 'unknown';
  const statuses=[];for(let i=1;i<=n;i++){const status=authorStatus(i,true);statuses.push(status);if(status==='dead')death(i,true);}
  return statuses.includes('alive')?'alive':statuses.includes('unknown')?'unknown':'dead';
 }
 if(k==='art'){
  const type=field('artType','Type of artistic work','Jenis karya seni',Object.entries(E.artTypes).map(([key,label])=>[key,...label]));
  if(type==='photo'){const note=document.createElement('p');note.className='hint';note.textContent=T('A photograph is an artistic work (sections 3 and 7(1)(c)). For the author’s details below, use the person who arranged for the photograph to be taken.','Fotograf ialah karya seni (seksyen 3 dan 7(1)(c)). Untuk butiran pengarang di bawah, gunakan orang yang mengurus pengambilan fotograf.');f.append(note);}
 }
 if(E.known.includes(k)||k==='post'){
  const state=authors();if(state==='dead'){
   let p=field('pub',k==='joint'||$('joint')?.value==='yes'?'Was the work first published before or after the last author died?':'Was the work first published before or after the author died?',k==='joint'||$('joint')?.value==='yes'?'Adakah karya pertama kali diterbitkan sebelum atau selepas pengarang terakhir meninggal dunia?':'Adakah karya pertama kali diterbitkan sebelum atau selepas pengarang meninggal dunia?',k==='post'?[['after','First published after death','Pertama kali diterbitkan selepas kematian'],['no','Still unpublished','Belum diterbitkan'],['unknown','Unknown','Tidak diketahui']]:[['before','Published before death','Diterbitkan sebelum kematian'],['after','First published after death','Pertama kali diterbitkan selepas kematian'],['no','Still unpublished','Belum diterbitkan'],['unknown','Unknown','Tidak diketahui']]);if(p==='after')yr('published','First publication year','Tahun penerbitan pertama');
  }
 }
 else if(k==='anon'){let i=field('identity','Author identity','Identiti pengarang',[['unknown','Still unknown','Masih tidak diketahui'],['known','Identity revealed','Identiti diketahui']]);if(i==='known'){authors()}else{let p=field('pub','Anonymous / pseudonymous publication','Penerbitan tanpa nama / nama samaran',[['yes','Published','Diterbitkan'],['no','Not established','Belum dipastikan']]);if(p==='yes'){yr('made','Creation year','Tahun penciptaan');yr('published','First publication year','Tahun penerbitan pertama');yr('available','First public availability year (if applicable)','Tahun pertama tersedia kepada awam (jika berkenaan)',true)}}}
 else if(k==='perform'){yr('given','Performance year','Tahun persembahan');yr('fixed','Sound fixation year (if applicable)','Tahun penetapan bunyi (jika berkenaan)',true)}
 else if(['sound','rem','film','gov'].includes(k)){let p=pub();if(p==='yes'){yr('trigger','First publication year','Tahun penerbitan pertama');if(['sound','rem'].includes(k))yr('fixed','Fixation year (if known)','Tahun penetapan (jika diketahui)',true)}else if(p==='no'&&['sound','rem'].includes(k))yr('trigger','Fixation year','Tahun penetapan')}
 else yr('trigger',k==='broadcast'?'First broadcast year':'First edition publication year',k==='broadcast'?'Tahun siaran pertama':'Tahun penerbitan edisi pertama');
 f.querySelectorAll('select, input[type=radio], #customCount').forEach(e=>e.addEventListener('change',()=>{let v=values();render(v);clear()}));f.querySelectorAll('input:not([type=radio])').forEach(e=>e.addEventListener('input',clear));}
const statuses={within:['Still within the protection period','Masih dalam tempoh perlindungan'],expired:['Estimated protection period has ended','Anggaran tempoh perlindungan telah tamat'],alive:['Author still alive — no fixed expiry','Pengarang masih hidup — tiada tarikh tamat tetap'],pending:['Expiry not determinable','Tamat tempoh tidak dapat ditentukan'],review:['Legal review required','Semakan undang-undang diperlukan']};
const fmt=s=>new Date(s+'T12:00:00').toLocaleDateString(lang?'ms-MY':'en-GB',{day:'numeric',month:'long',year:'numeric'});
function show(r){
 last=r;$('empty').hidden=true;$('result').hidden=false;$('status').textContent=statuses[r.status][lang];
 $('expiry').textContent=r.end?T('Estimated last day of protection: ','Anggaran hari terakhir perlindungan: ')+fmt(r.end):r.origin&&r.domesticEnd?T('Malaysian Act-based reference only: ','Rujukan berdasarkan Akta Malaysia sahaja: ')+fmt(r.domesticEnd):'';
 $('facts').replaceChildren();
 const add=(label,value)=>{if(value==null||value==='')return;let dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;$('facts').append(dt,dd)};
 add(T('Category','Kategori'),E.names[r.k][lang]);
 if(r.artType&&r.artType!=='general')add(T('Type of artistic work','Jenis karya seni'),E.artTypes[r.artType][lang]);
 if(r.artType==='photo')add(T('Classification / authorship','Pengelasan / kepengarangan'),T('Sections 3 and 7(1)(c)','Seksyen 3 dan 7(1)(c)'));
 if(r.joint){add(T('Joint authorship','Pengarang bersama'),r.authorCount?T(r.authorCount+' authors',r.authorCount+' pengarang'):T('Yes — number unknown','Ya — bilangan tidak diketahui'));if(r.authorMode==='last')add(T('Author details','Butiran pengarang'),T('Last surviving author only','Pengarang terakhir sahaja'));}
 if(r.origin){add(T('Work origin','Asal karya'),r.origin==='foreign'?T('Foreign work','Karya asing'):T('Not sure','Tidak pasti'));if(r.country)add(T('Country','Negara'),r.country);}
 add(T('Legal provision','Peruntukan undang-undang'),T('Section ','Seksyen ')+r.section);
 if(r.regulation)add(T('Foreign duration rule','Peraturan tempoh asing'),T('Regulation ','Peraturan ')+r.regulation);
 if(r.origin&&r.domesticEnd)add(T('Malaysian Act-based estimate','Anggaran berdasarkan Akta Malaysia'),fmt(r.domesticEnd));
 if(r.foreignEnd)add(T('Foreign last day (entered)','Hari terakhir asing (dimasukkan)'),fmt(r.foreignEnd));
 if(r.foreignComparison&&!r.end)add(T('Conditional earlier date if Regulation 5 applies','Tarikh lebih awal bersyarat jika Peraturan 5 terpakai'),fmt(r.foreignComparison));
 if(r.upperBound&&!r.domesticEnd)add(T('Latest possible date (conditional)','Tarikh maksimum (bersyarat)'),fmt(r.upperBound));
 add(T('Status checked on','Status disemak pada'),fmt(r.asof));
 if(r.year!==null){
  add(T('Relevant year','Tahun berkaitan'),String(r.year));
  add(r.origin?T('Malaysia: 50-year count begins','Malaysia: pengiraan 50 tahun bermula'):T('50-year count begins','Pengiraan 50 tahun bermula'),fmt(r.start));
  add(r.origin?T('Malaysia: statutory period counted','Malaysia: tempoh statut dikira'):T('Duration counted','Tempoh dikira'),T('50 calendar years','50 tahun kalendar'));
  if(r.end){add(T('Estimated last day of protection','Anggaran hari terakhir perlindungan'),fmt(r.end));add(T('After expiry (this right only)','Selepas tamat (hak ini sahaja)'),fmt(r.after));}
 }else if(r.formula)add(T('Calculation','Pengiraan'),r.formula[lang]);
 $('reason').textContent=r.reason[lang]+(r.comparisonReason?' '+r.comparisonReason[lang]:'');
 $('warning').hidden=!r.warnings.length;$('warning').replaceChildren();for(const w of r.warnings){const p=document.createElement('p');p.textContent=w[lang];$('warning').append(p);}
 $('notice').textContent='';
}
function submit(e){e?.preventDefault();clear();try{show(E.calculate($('kind').value,values(),$('asof').value))}catch(e){try{$('error').textContent=JSON.parse(e.message)[lang]}catch{$('error').textContent=T('Check your entries.','Semak maklumat anda.')}}}
function translate(){const v=values();document.documentElement.lang=lang?'ms':'en';document.querySelectorAll('[data-t]').forEach(e=>e.textContent=dictionary[e.dataset.t][lang]);populateKinds($('kind').value);$('lang').textContent=lang?'EN':'BM';renderForeign(v);render(v);if(last)show(last)}
const changeCategory=()=>{const v=foreignValues();renderForeign({country:v.country});render();clear()};
$('origin').addEventListener('change',()=>{renderForeign();clear()});
document.querySelectorAll('input[name=scope]').forEach(el=>el.addEventListener('change',()=>{populateKinds();changeCategory()}));$('kind').addEventListener('change',changeCategory);$('asof').addEventListener('input',clear);$('form').addEventListener('submit',submit);
$('form').addEventListener('reset',()=>setTimeout(()=>{$('origin').value='my';$('scope-work').checked=true;populateKinds('literary');$('asof').value=today();renderForeign();render();clear()},0));
function foreignExample(){
 $('origin').value='foreign';$('scope-work').checked=true;populateKinds('literary');$('asof').value=today();renderForeign({country:'United Kingdom',foreignBasis:'only',foreignEnd:'2070-12-31'});render({authorChoice:'1',alive:'dead',death:'2000-06-01',pub:'before'});submit();
}
$('foreign-example').onclick=foreignExample;
$('example').onclick=()=>{if($('origin').value==='foreign'){foreignExample();return;}$('origin').value='my';$('scope-work').checked=true;populateKinds('film');$('asof').value=today();renderForeign();render({pub:'yes',trigger:'2000'});submit()};
$('lang').onclick=()=>{lang=1-lang;translate()};$('theme').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';$('theme').setAttribute('aria-pressed',String(d.dataset.theme==='dark'))};
const report=()=>['CopyrightMY — Dr. Mohd Syaufiq Abdul Latif',E.names[last.k][lang],statuses[last.status][lang],$('expiry').textContent,Array.from($('facts').children).map(e=>e.textContent).join('\n'),$('reason').textContent,$('warning').textContent,dictionary.disclaimer[lang],'https://www.myipo.gov.my/copyright-act/',last.origin?'https://www.myipo.gov.my/wp-content/uploads/2025/02/P.U.A-314-90-COPYRIGHT-APPLICATION-TO-OTHER-COUNTRIES-REGULATIONS-1990.pdf':''].filter(Boolean).join('\n\n');
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(report());$('notice').textContent=T('Copied.','Disalin.')}catch{const a=document.createElement('textarea');a.value=report();document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}if(ok){a.remove();$('notice').textContent=T('Copied.','Disalin.')}else{$('notice').textContent=T('Select and copy the text below.','Pilih dan salin teks di bawah.');a.remove();$('notice').append(a)}}};$('export').onclick=()=>{const u=URL.createObjectURL(new Blob([report()],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download='CopyrightMY-assessment.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)};$('print').onclick=()=>window.print();$('asof').value=today();populateKinds();renderForeign();render();
})();



