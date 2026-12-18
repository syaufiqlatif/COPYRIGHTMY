(function(){'use strict';
const E=CopyrightEngine,C=CopyrightCountries,$=id=>document.getElementById(id);let lang=0,last=null;const T=(a,b)=>[a,b][lang];
const dictionary={title:['Malaysian Copyright Duration Calculator','Kalkulator Tempoh Hak Cipta Malaysia'],subtitle:['Estimate the duration of a specific right under sections 17–23B.','Anggar tempoh sesuatu hak di bawah seksyen 17–23B.'],credit:['Concept and legal framework','Konsep dan kerangka perundangan'],step1:['Calculation details','Butiran pengiraan'],calcType:['Choose how to calculate','Pilih kaedah pengiraan'],scopeWork:['By category of work','Mengikut kategori karya'],scopeRight:['By category of right / special case','Mengikut kategori hak / kes khas'],asof:['Check copyright status on','Semak status hak cipta pada'],datehelp:['Today is selected automatically. Change it only if you want to check protection on another date.','Tarikh hari ini dipilih secara automatik. Ubah hanya jika anda ingin menyemak perlindungan pada tarikh lain.'],historic:['Results check the duration of the selected right, not ownership or permission to use the work.','Keputusan menyemak tempoh hak yang dipilih, bukan pemilikan atau kebenaran menggunakan karya.'],calc:['Calculate','Kira'],example:['Example','Contoh'],reset:['Reset','Set semula'],step2:['Your calculation','Pengiraan anda'],empty:['Choose a category, enter the relevant facts, then calculate.','Pilih kategori, masukkan fakta berkaitan dan tekan Kira.'],status:['Estimated copyright status','Anggaran status hak cipta'],method:['Calculation and legal explanation','Pengiraan dan penjelasan undang-undang'],copy:['Copy','Salin'],export:['Export TXT','Eksport TXT'],print:['Print / PDF','Cetak / PDF'],basis:['Legal basis and limitations','Asas dan batasan undang-undang'],disclaimer:['Independent educational and research tool. It is not legal advice or endorsed by any organisation. Results assume the selected right qualifies and subsists; expiry of one right does not clear other rights.','Alat pendidikan dan penyelidikan bebas. Bukan nasihat undang-undang atau pengendorsan mana-mana organisasi. Keputusan mengandaikan hak tersebut layak dan wujud; tamat satu hak tidak menamatkan hak lain.'],version:['Consolidated text as at 30 June 2022 (AGC updated text, not an authenticated reprint).','Teks dikemas kini setakat 30 Jun 2022 (teks AGC, bukan cetakan semula sahih).'],limits:['Read legal assumptions','Baca andaian undang-undang'],limittext:['Check sections 3, 4, 7–11, 13B, 16A–16B, 25–25A and savings/transitional provisions, foreign-work rules and subsequent amendments. Section 21 is deleted. Historical works may be governed by earlier rules. For section 17(1), this tool uses the calendar-year convention from Berne Convention Article 7(5); the Malaysian section itself states 50 years after death without expressly specifying 1 January. The exact legal expiry may need confirmation, especially in the final year. The older-work note is a precaution, not an expiry rule. Official legislative and judicial texts may be excluded. Section 23A is not resolved automatically when performance and sound fixation years differ. No personal information is uploaded.','Semak seksyen 3, 4, 7–11, 13B, 16A–16B, 25–25A serta peruntukan kecualian/peralihan, karya asing dan pindaan kemudian. Seksyen 21 dimansuhkan. Karya lama mungkin tertakluk kepada peraturan terdahulu. Bagi seksyen 17(1), kalkulator menggunakan kaedah tahun kalendar menurut Perkara 7(5) Konvensyen Berne; seksyen Malaysia itu sendiri menyatakan 50 tahun selepas kematian tanpa menetapkan 1 Januari secara nyata. Tarikh tamat undang-undang mungkin perlu disahkan, khususnya pada tahun terakhir. Nota karya lama ialah langkah berjaga-jaga, bukan kaedah tamat tempoh. Teks rasmi perundangan dan kehakiman mungkin dikecualikan. Seksyen 23A tidak diputuskan secara automatik apabila tahun persembahan dan penetapan bunyi berbeza. Tiada maklumat peribadi dimuat naik.'],footer:['Runs locally in your browser, with no external scripts or API keys.','Berfungsi dalam pelayar anda tanpa skrip luar atau kunci API.']};
Object.assign(dictionary,{
 originLabel:['Is this a Malaysian or foreign work?','Adakah ini karya Malaysia atau karya asing?'],
 originMY:['Malaysian work (default)','Karya Malaysia (lalai)'],originForeign:['Foreign work','Karya asing'],originUnknown:['Not sure','Tidak pasti'],
 foreignExampleTitle:['Example: a UK book (life + 70 vs life + 50)','Contoh: buku UK (hayat + 70 berbanding hayat + 50)'],
 foreignExampleText:['A UK book: author died in 2000. UK: 31 Dec 2070. Malaysia: 31 Dec 2050 if Regulation 5 applies.','Buku UK: pengarang meninggal dunia pada 2000. UK: 31 Dis 2070. Malaysia: 31 Dis 2050 jika Peraturan 5 terpakai.'],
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
 const f=$('foreign-fields'),origin=$('origin').value,k=$('kind').value;
 const wasOpen=f.querySelector('details')?.open||false;f.replaceChildren();
 const note=(a,b,parent=f)=>{const el=document.createElement('p');el.className='hint';el.textContent=T(a,b);parent.append(el);return el};
 const field=(id,a,b,opts,type='text',parent=f)=>{
  const label=document.createElement('label');label.htmlFor=id;label.textContent=T(a,b);const el=document.createElement(opts?'select':'input');el.id=id;
  if(opts){for(const [key,en,bm] of opts){const o=document.createElement('option');o.value=key;o.textContent=T(en,bm);el.append(o);}}
  else{el.type=type;if(type==='number'){el.min='1';el.max='9999';el.step='1';el.placeholder='2000';}}
  if(v[id]!=null)el.value=v[id];parent.append(label,el);return el.value;
 };
 if(origin==='my')return;
 if(origin==='unknown'){note('Calculate the Malaysian term first. Confirm where the work originates before relying on it.','Kira tempoh Malaysia dahulu. Sahkan asal karya sebelum bergantung pada keputusan.');return;}
 const countries=C.list.map(([code])=>[code,C.countryName(code,'en'),C.countryName(code,'ms')]).sort((a,b)=>a[lang+1].localeCompare(b[lang+1],lang?'ms':'en'));
 v={...v,country:C.codeFor(v.country)};
 const searchLabel=document.createElement('label');searchLabel.htmlFor='countrySearch';searchLabel.textContent=T('Find a country (optional)','Cari negara (pilihan)');const search=document.createElement('input');search.id='countrySearch';search.type='search';search.placeholder=T('Type a country name…','Taip nama negara…');f.append(searchLabel,search);
 const selected=field('country','Country of origin','Negara asal',[['','Select a country / Not sure','Pilih negara / Tidak pasti'],...countries]);
 const sel=$('country');search.addEventListener('input',()=>{
  const q=search.value.trim().toLocaleLowerCase();const current=sel.value;
  for(const option of sel.options){option.hidden=!!q&&option.value!==current&&option.value!==''&&!option.textContent.toLocaleLowerCase().includes(q);}
  // Rebuild so iOS native select does not retain hidden options.
  const matches=countries.filter(([code,en,bm])=>code===current||!q||en.toLowerCase().includes(q)||bm.toLowerCase().includes(q)||code.toLowerCase()===q);
  sel.replaceChildren();for(const [code,en,bm] of [['','Select a country / Not sure','Pilih negara / Tidak pasti'],...matches]){const o=document.createElement('option');o.value=code;o.textContent=T(en,bm);sel.append(o);}sel.value=current;
 });
 const rule=C.rule(selected);
 if(rule){
  const summary=document.createElement('div');summary.className='country-term';
  const strong=document.createElement('strong');
  strong.textContent=T('General term: Life + '+rule.years+' years','Tempoh umum: Hayat + '+rule.years+' tahun');
  const info=document.createElement('span');info.textContent=rule.primary?T('General rule · exceptions may apply','Kaedah umum · pengecualian mungkin terpakai'):T('Indicative reference · national law needs confirmation','Rujukan indikatif · undang-undang negara perlu disahkan');
  const a=document.createElement('a');a.href=rule.source;a.target='_blank';a.rel='noopener';a.textContent=rule.primary?T('Legal source','Sumber undang-undang'):T('Comparison source','Sumber perbandingan');
  summary.append(strong,info,a);f.append(summary);
 }else if(selected){const n=note('No reliable general term confirmed yet. You may enter a verified date in Advanced options.','Tempoh umum belum disahkan. Anda boleh memasukkan tarikh yang disahkan dalam Pilihan lanjutan.');const a=document.createElement('a');a.href='https://www.wipo.int/wipolex/en/';a.target='_blank';a.rel='noopener';a.textContent=' WIPO Lex';n.append(a);}
 if(!E.foreignEligible.includes(k)){
  note('This special right needs a separate legal check.','Hak khas ini memerlukan semakan undang-undang berasingan.');
 }else{
  if(selected==='US')field('foreignCreated','Year work was created (if known)','Tahun karya dicipta (jika diketahui)',null,'number');
  note('We will compare the country and Malaysian terms where the work fits the general rule.','Kami akan membandingkan tempoh negara dan Malaysia jika karya memenuhi kaedah umum.');
  const details=document.createElement('details'),summary=document.createElement('summary');details.id='foreign-advanced';details.open=wasOpen;
  summary.textContent=T('Advanced options (optional)','Pilihan lanjutan (pilihan)');details.append(summary);f.append(details);
  note('Usually use the country of first publication. Other rules apply to simultaneous publication, unpublished works and certain rights (Regulations 2–4).','Lazimnya gunakan negara penerbitan pertama. Kaedah lain terpakai bagi penerbitan serentak, karya belum diterbitkan dan hak tertentu (Peraturan 2–4).',details);
  const basis=field('foreignBasis','Does the work qualify directly under Malaysian law?','Adakah karya layak secara langsung di bawah undang-undang Malaysia?',[['unknown','Not sure (default)','Tidak pasti (lalai)'],['only','No — only under foreign-work Regulations','Tidak — hanya di bawah Peraturan karya asing'],['direct','Yes — qualifies directly under the Act','Ya — layak secara langsung di bawah Akta']],'text',details);
  note('The shorter term rule (Regulation 5) only applies if protection is solely under the foreign-work Regulations.','Kaedah tempoh lebih pendek (Peraturan 5) hanya terpakai jika perlindungan semata-mata di bawah Peraturan karya asing.',details);
  if(basis!=='direct'){
   field('foreignEnd','Verified foreign expiry date (optional)','Tarikh tamat asing disahkan (pilihan)',null,'date',details);
   note('Leave blank to use the automatic estimate if available.','Biarkan kosong untuk menggunakan anggaran automatik jika tersedia.',details);
  }
 }
 f.querySelectorAll('select').forEach(el=>el.addEventListener('change',()=>{const d=foreignValues();if(el.id==='country'){delete d.foreignEnd;delete d.foreignCreated;delete d.foreignBasis;}renderForeign(d);clear()}));
 f.querySelectorAll('input:not(#countrySearch)').forEach(el=>el.addEventListener('input',clear));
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
 last=r;$('empty').hidden=true;$('result').hidden=false;$('status').textContent=r.foreignComparison&&!r.end?(r.asof>r.foreignComparison?T('Estimated expired — conditional','Anggaran tamat — bersyarat'):T('Estimated still protected — conditional','Anggaran masih dilindungi — bersyarat')):statuses[r.status][lang];
 $('expiry').textContent=r.end?T('Estimated last day of protection: ','Anggaran hari terakhir perlindungan: ')+fmt(r.end):r.foreignComparison?T('Estimated Malaysian expiry (conditional): ','Anggaran tamat Malaysia (bersyarat): ')+fmt(r.foreignComparison):r.origin&&r.domesticEnd?T('Malaysian Act-based reference only: ','Rujukan berdasarkan Akta Malaysia sahaja: ')+fmt(r.domesticEnd):'';
 $('facts').replaceChildren();
 const add=(label,value)=>{if(value==null||value==='')return;let dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;$('facts').append(dt,dd)};
 add(T('Category','Kategori'),E.names[r.k][lang]);
 if(r.artType&&r.artType!=='general')add(T('Type of artistic work','Jenis karya seni'),E.artTypes[r.artType][lang]);
 if(r.artType==='photo')add(T('Classification / authorship','Pengelasan / kepengarangan'),T('Sections 3 and 7(1)(c)','Seksyen 3 dan 7(1)(c)'));
 if(r.joint){add(T('Joint authorship','Pengarang bersama'),r.authorCount?T(r.authorCount+' authors',r.authorCount+' pengarang'):T('Yes — number unknown','Ya — bilangan tidak diketahui'));if(r.authorMode==='last')add(T('Author details','Butiran pengarang'),T('Last surviving author only','Pengarang terakhir sahaja'));}
 if(r.origin){add(T('Work origin','Asal karya'),r.origin==='foreign'?T('Foreign work','Karya asing'):T('Not sure','Tidak pasti'));if(r.country)add(T('Country','Negara'),C.countryName(r.countryCode||r.country,lang?'ms':'en'));}
 add(T('Legal provision','Peruntukan undang-undang'),T('Section ','Seksyen ')+r.section);
 if(r.regulation)add(T('Foreign duration rule','Peraturan tempoh asing'),T('Regulation ','Peraturan ')+r.regulation);
 if(r.origin&&r.domesticEnd)add(T('Malaysian Act-based estimate','Anggaran berdasarkan Akta Malaysia'),fmt(r.domesticEnd));
 if(r.foreignRule){
  add(T('Country general term','Tempoh umum negara'),T('Life + '+r.foreignRule.years+' years','Hayat + '+r.foreignRule.years+' tahun'));
  const a=document.createElement('a');a.href=r.foreignRule.source;a.target='_blank';a.rel='noopener';a.textContent=r.foreignRule.primary?T('Official reference','Rujukan rasmi'):T('Indicative comparison source','Sumber perbandingan indikatif');
  const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=T('Country source','Sumber negara');dd.append(a);$('facts').append(dt,dd);
 }
 if(r.foreignEnd)add(r.foreignAuto?T('Foreign estimated last day','Anggaran hari terakhir asing'):T('Foreign last day (entered)','Hari terakhir asing (dimasukkan)'),fmt(r.foreignEnd));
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
 $('origin').value='foreign';$('scope-work').checked=true;populateKinds('literary');$('asof').value=today();renderForeign({country:'GB'});render({authorChoice:'1',alive:'dead',death:'2000-06-01',pub:'before'});submit();
}
$('foreign-example').onclick=foreignExample;
$('example').onclick=()=>{if($('origin').value==='foreign'){foreignExample();return;}$('origin').value='my';$('scope-work').checked=true;populateKinds('film');$('asof').value=today();renderForeign();render({pub:'yes',trigger:'2000'});submit()};
$('lang').onclick=()=>{lang=1-lang;translate()};$('theme').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';$('theme').setAttribute('aria-pressed',String(d.dataset.theme==='dark'))};
const report=()=>['CopyrightMY — Dr. Mohd Syaufiq Abdul Latif',E.names[last.k][lang],$('status').textContent,$('expiry').textContent,Array.from($('facts').children).map(e=>e.textContent).join('\n'),$('reason').textContent,$('warning').textContent,dictionary.disclaimer[lang],'https://www.myipo.gov.my/copyright-act/',last.origin?'https://www.myipo.gov.my/wp-content/uploads/2025/02/P.U.A-314-90-COPYRIGHT-APPLICATION-TO-OTHER-COUNTRIES-REGULATIONS-1990.pdf':'',last.foreignRule?.source].filter(Boolean).join('\n\n');
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(report());$('notice').textContent=T('Copied.','Disalin.')}catch{const a=document.createElement('textarea');a.value=report();document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}if(ok){a.remove();$('notice').textContent=T('Copied.','Disalin.')}else{$('notice').textContent=T('Select and copy the text below.','Pilih dan salin teks di bawah.');a.remove();$('notice').append(a)}}};$('export').onclick=()=>{const u=URL.createObjectURL(new Blob([report()],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download='CopyrightMY-assessment.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)};$('print').onclick=()=>window.print();$('asof').value=today();populateKinds();renderForeign();render();
})();



