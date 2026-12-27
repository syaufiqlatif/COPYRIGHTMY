(function(){'use strict';
const E=CopyrightEngine,C=CopyrightCountries,$=id=>document.getElementById(id);let lang=0,last=null;const T=(a,b)=>[a,b][lang];
const dictionary={title:['Malaysian Copyright Duration Calculator','Kalkulator Tempoh Hak Cipta Malaysia'],subtitle:['Estimate the duration of a specific right under sections 17–23B.','Anggar tempoh sesuatu hak di bawah seksyen 17–23B.'],credit:['Concept and legal framework','Konsep dan kerangka perundangan'],step1:['Calculation details','Butiran pengiraan'],calcType:['Choose how to calculate','Pilih kaedah pengiraan'],scopeWork:['By category of work','Mengikut kategori karya'],scopeRight:['By category of right / special case','Mengikut kategori hak / kes khas'],asof:['Check copyright status on','Semak status hak cipta pada'],datehelp:['Today is selected automatically. Change it only if you want to check protection on another date.','Tarikh hari ini dipilih secara automatik. Ubah hanya jika anda ingin menyemak perlindungan pada tarikh lain.'],historic:['Results check the duration of the selected right, not ownership or permission to use the work.','Keputusan menyemak tempoh hak yang dipilih, bukan pemilikan atau kebenaran menggunakan karya.'],calc:['Calculate','Kira'],example:['Example','Contoh'],reset:['Reset','Set semula'],step2:['Your calculation','Pengiraan anda'],empty:['Choose a category, enter the relevant facts, then calculate.','Pilih kategori, masukkan fakta berkaitan dan tekan Kira.'],status:['Estimated copyright status','Anggaran status hak cipta'],method:['Calculation and legal explanation','Pengiraan dan penjelasan undang-undang'],copy:['Copy','Salin'],export:['Export TXT','Eksport TXT'],print:['Print / PDF','Cetak / PDF'],basis:['Legal basis and limitations','Asas dan batasan undang-undang'],disclaimer:['Independent educational and research tool. It is not legal advice or endorsed by any organisation. Results assume the selected right qualifies and subsists; expiry of one right does not clear other rights.','Alat pendidikan dan penyelidikan bebas. Bukan nasihat undang-undang atau pengendorsan mana-mana organisasi. Keputusan mengandaikan hak tersebut layak dan wujud; tamat satu hak tidak menamatkan hak lain.'],version:['Consolidated text as at 30 June 2022 (AGC updated text, not an authenticated reprint).','Teks dikemas kini setakat 30 Jun 2022 (teks AGC, bukan cetakan semula sahih).'],limits:['Read legal assumptions','Baca andaian undang-undang'],limittext:['Check sections 3, 4, 7–11, 13B, 16A–16B, 25–25A and savings/transitional provisions, foreign-work rules and subsequent amendments. Section 21 is deleted. Historical works may be governed by earlier rules. For section 17(1), this tool uses the calendar-year convention from Berne Convention Article 7(5); the Malaysian section itself states 50 years after death without expressly specifying 1 January. The exact legal expiry may need confirmation, especially in the final year. The older-work note is a precaution, not an expiry rule. Official legislative and judicial texts may be excluded. Section 23A is not resolved automatically when performance and sound fixation years differ. No personal information is uploaded.','Semak seksyen 3, 4, 7–11, 13B, 16A–16B, 25–25A serta peruntukan kecualian/peralihan, karya asing dan pindaan kemudian. Seksyen 21 dimansuhkan. Karya lama mungkin tertakluk kepada peraturan terdahulu. Bagi seksyen 17(1), kalkulator menggunakan kaedah tahun kalendar menurut Perkara 7(5) Konvensyen Berne; seksyen Malaysia itu sendiri menyatakan 50 tahun selepas kematian tanpa menetapkan 1 Januari secara nyata. Tarikh tamat undang-undang mungkin perlu disahkan, khususnya pada tahun terakhir. Nota karya lama ialah langkah berjaga-jaga, bukan kaedah tamat tempoh. Teks rasmi perundangan dan kehakiman mungkin dikecualikan. Seksyen 23A tidak diputuskan secara automatik apabila tahun persembahan dan penetapan bunyi berbeza. Tiada maklumat peribadi dimuat naik.'],footer:['Runs locally in your browser, with no external scripts or API keys.','Berfungsi dalam pelayar anda tanpa skrip luar atau kunci API.']};
Object.assign(dictionary,{
 reportTitle:['Copyright status report','Laporan status hak cipta'],
 reportSubtitle:['Malaysia · Independent copyright duration assessment','Malaysia · Penilaian tempoh hak cipta bebas'],
 reportStatus:['Your estimated copyright status','Anggaran status hak cipta anda'],
 reportDetails:['Assessment details','Butiran penilaian'],
 reportWarning:['Important notes','Nota penting'],
 reportDisclaimer:['Independent estimate only. Not an official certificate of copyright, proof of ownership or legal advice. Assumes that the selected right qualifies and subsists; expiry of one right does not clear other rights.','Anggaran bebas sahaja. Bukan sijil rasmi hak cipta, bukti pemilikan atau nasihat undang-undang. Mengandaikan hak yang dipilih layak dan wujud; tamat satu hak tidak menamatkan hak lain.'],
 reportSources:['Legal references:','Rujukan undang-undang:'],
 reportPrint:['Print / Save PDF','Cetak / Simpan PDF'],
 originLabel:['Is this a Malaysian or foreign work?','Adakah ini karya Malaysia atau karya asing?'],
 originMY:['Malaysian work','Karya Malaysia'],originForeign:['Foreign work','Karya asing'],originUnknown:['Not sure','Tidak pasti'],
 originMYExample:['Example: a book by a Malaysian author, first published in Malaysia.','Contoh: buku oleh pengarang Malaysia, pertama kali diterbitkan di Malaysia.'],
 originForeignExample:['Example: a book by a British author, first published in the UK.','Contoh: buku oleh pengarang British, pertama kali diterbitkan di UK.'],
 originUnknownExample:["Choose this if the work's origin is unclear.",'Pilih ini jika asal karya tidak jelas.'],
 tryMYExample:['Try Malaysian example','Cuba contoh Malaysia'],
 foreignExampleTitle:['Example: a UK book (life + 70 vs life + 50)','Contoh: buku UK (hayat + 70 berbanding hayat + 50)'],
 foreignExampleText:['A UK book: author died in 2000. UK: 31 Dec 2070. Malaysia: 31 Dec 2050 if Regulation 5 applies.','Buku UK: pengarang meninggal dunia pada 2000. UK: 31 Dis 2070. Malaysia: 31 Dis 2050 jika Peraturan 5 terpakai.'],
 tryForeignExample:['Try UK example','Cuba contoh UK'],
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
const getOrigin=()=>document.querySelector('input[name=origin]:checked')?.value||'my';
const setOrigin=code=>{const el=$('origin-'+code);if(el)el.checked=true;};
const foreignValues=()=>({origin:getOrigin(),...readFields('foreign-fields')});
const values=()=>({...readFields('fields'),...foreignValues()});
let countryOutside=null;
function renderForeign(v={}){
 if(countryOutside){document.removeEventListener('pointerdown',countryOutside);countryOutside=null;}
 const f=$('foreign-fields'),origin=getOrigin(),k=$('kind').value;
 const wasOpen=f.querySelector('details')?.open||false,legalWasInitiallyOpen=f.querySelector('#foreign-legal')?.open||false;f.replaceChildren();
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
 const picker=document.createElement('div');picker.className='country-picker';
 const label=document.createElement('label');label.htmlFor='countrySearch';label.textContent=T('Country of origin','Negara asal');
 const search=document.createElement('input');search.id='countrySearch';search.type='search';search.placeholder=T('Type or choose a country…','Taip atau pilih negara…');search.autocomplete='off';search.spellcheck=false;search.setAttribute('role','combobox');search.setAttribute('aria-autocomplete','list');search.setAttribute('aria-expanded','false');search.setAttribute('aria-controls','country-list');search.setAttribute('aria-describedby','country-help');
 const codeInput=document.createElement('input');codeInput.id='country';codeInput.type='hidden';codeInput.value=v.country;
 search.value=v.country?C.countryName(v.country,lang?'ms':'en'):'';
 const list=document.createElement('div');list.id='country-list';list.className='country-list';list.setAttribute('role','listbox');list.setAttribute('aria-label',T('Country suggestions','Cadangan negara'));list.hidden=true;
 const help=document.createElement('p');help.id='country-help';help.className='hint';help.textContent=T('Type the first letter, then tap a country.','Taip huruf pertama, kemudian tekan nama negara.');
 picker.append(label,search,codeInput,list,help);f.append(picker);
 const dependent=document.createElement('div');f.append(dependent);
 let active=-1, matches=[], showAll=false;
 const nameOf=row=>row[lang+1];
 const normalize=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase().trim();
 const closeList=()=>{list.hidden=true;search.setAttribute('aria-expanded','false');search.removeAttribute('aria-activedescendant');active=-1;};
 const highlight=i=>{const buttons=Array.from(list.querySelectorAll('button'));active=i;buttons.forEach((b,n)=>b.classList.toggle('active',n===i));if(i>=0&&buttons[i]){search.setAttribute('aria-activedescendant',buttons[i].id);buttons[i].scrollIntoView({block:'nearest'});}else search.removeAttribute('aria-activedescendant');};
 function choose(code,keyboard=false){
  const before=codeInput.value,prior=foreignValues();codeInput.value=code;search.value=code?C.countryName(code,lang?'ms':'en'):'';
  search.setCustomValidity('');closeList();if(!keyboard)search.blur();if(code!==before){delete prior.foreignEnd;delete prior.foreignCreated;delete prior.foreignBasis;renderDetails({...prior,country:code},false);clear();}
 }
 function suggestions(all=false){
  const q=all?'':normalize(search.value);
  const prefix=row=>normalize(nameOf(row)).startsWith(q);
  const contains=row=>[row[1],row[2]].some(n=>normalize(n).includes(q))||normalize(row[0])===q;
  matches=q?countries.filter(prefix):countries.slice();
  if(q.length>1){const present=new Set(matches.map(row=>row[0]));matches.push(...countries.filter(row=>!present.has(row[0])&&contains(row)));}
  if(!q)matches.unshift(['', 'Not sure / No country selected','Tidak pasti / Tiada negara dipilih']);
  list.replaceChildren();active=-1;search.removeAttribute('aria-activedescendant');
  for(const row of matches){
   const b=document.createElement('button');b.type='button';b.id='country-option-'+(row[0]||'none');b.dataset.code=row[0];b.setAttribute('role','option');b.setAttribute('aria-selected',String(codeInput.value===row[0]));b.tabIndex=-1;b.textContent=nameOf(row);
   b.addEventListener('mousedown',e=>e.preventDefault());b.addEventListener('click',()=>choose(row[0]));list.append(b);
  }
  if(!matches.length){const p=document.createElement('p');p.className='no-match';p.textContent=T('No matching country. Try another spelling.','Tiada negara sepadan. Cuba ejaan lain.');list.append(p);}
  list.hidden=false;search.setAttribute('aria-expanded','true');
 }
 search.addEventListener('focus',()=>{showAll=!!codeInput.value;suggestions(showAll);});
 search.addEventListener('click',()=>{if(list.hidden){showAll=!!codeInput.value;suggestions(showAll);}});
 search.addEventListener('input',()=>{
  if(codeInput.value){codeInput.value='';renderDetails({country:''},false);clear();}
  search.setCustomValidity(search.value.trim()?T('Please choose a country from the suggestions, or clear the field.','Sila pilih negara daripada cadangan, atau kosongkan medan.'): '');
  showAll=false;suggestions();
 });
 search.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(list.hidden)suggestions(!!codeInput.value);if(matches.length)highlight(e.key==='ArrowDown'?Math.min(active+1,matches.length-1):active<0?matches.length-1:Math.max(0,active-1));}
  else if(e.key==='Enter'&&!list.hidden){e.preventDefault();if(active>=0)choose(matches[active][0],true);else if(matches.length&&search.value.trim()&&!showAll)choose(matches[0][0],true);else closeList();}
  else if(e.key==='Escape'){e.preventDefault();closeList();}
  else if(e.key==='Tab')closeList();
 });
 countryOutside=e=>{if(!picker.contains(e.target))closeList();};
 document.addEventListener('pointerdown',countryOutside);
 function renderDetails(d,open=wasOpen){
  const legalWasOpen=dependent.querySelector('#foreign-legal')?.open??legalWasInitiallyOpen;
  dependent.replaceChildren();v=d;
  const selected=d.country;
 const rule=C.rule(selected);
 if(rule){
  const summary=document.createElement('div');summary.className='country-term';
  const strong=document.createElement('strong');
  strong.textContent=T('General term: Life + '+rule.years+' years','Tempoh umum: Hayat + '+rule.years+' tahun');
  const info=document.createElement('span');info.textContent=rule.primary?T('General rule · exceptions may apply','Kaedah umum · pengecualian mungkin terpakai'):T('Indicative reference · national law needs confirmation','Rujukan indikatif · undang-undang negara perlu disahkan');
  const a=document.createElement('a');a.href=rule.source;a.target='_blank';a.rel='noopener';a.textContent=rule.primary?T('Legal source','Sumber undang-undang'):T('Comparison source','Sumber perbandingan');
  summary.append(strong,info,a);dependent.append(summary);
 }else if(selected){const n=note('We do not have a confirmed term for this country. Enter a known expiry date below if you have one.','Tempoh negara ini belum disahkan. Masukkan tarikh tamat yang diketahui di bawah jika ada.',dependent);const a=document.createElement('a');a.href='https://www.wipo.int/wipolex/en/';a.target='_blank';a.rel='noopener';a.textContent=' WIPO Lex';n.append(a);}
 if(!E.foreignEligible.includes(k)){
  note('This special right needs a separate legal check.','Hak khas ini memerlukan semakan undang-undang berasingan.',dependent);
 }else{
  if(selected==='US')field('foreignCreated','Year work was created (if known)','Tahun karya dicipta (jika diketahui)',null,'number',dependent);
  note('We will estimate the expiry in Malaysia using this country’s term, if available.','Kami akan menganggarkan tamat tempoh di Malaysia menggunakan tempoh negara ini, jika tersedia.',dependent);
  const details=document.createElement('details'),summary=document.createElement('summary');details.id='foreign-advanced';details.open=open;
  summary.textContent=T('Optional details — skip if unsure','Butiran pilihan — langkau jika tidak pasti');details.append(summary);dependent.append(details);
  note('You can skip this section and calculate.','Anda boleh langkau bahagian ini dan terus mengira.',details);
  if(d.foreignBasis!=='direct'){
   field('foreignEnd','Foreign copyright expiry date (if known)','Tarikh tamat hak cipta di luar negara (jika diketahui)',null,'date',details);
   note('Already know the last protected day in that country? Enter it here. Otherwise leave blank.','Sudah tahu hari terakhir perlindungan di negara itu? Masukkan di sini. Jika tidak, biarkan kosong.',details);
  }else note('The Malaysian term will be used because you selected direct protection.','Tempoh Malaysia akan digunakan kerana anda memilih perlindungan secara langsung.',details);
  const legal=document.createElement('details'),legalSummary=document.createElement('summary');legal.id='foreign-legal';legal.className='legal-details';legal.open=legalWasOpen;legalSummary.textContent=T('Legal basis (optional, for legal users)','Asas undang-undang (pilihan, untuk pengguna undang-undang)');legal.append(legalSummary);details.append(legal);
  note('If unsure, leave the answer as Not sure.','Jika tidak pasti, kekalkan jawapan Tidak pasti.',legal);
  field('foreignBasis','Does the work qualify directly under Act 332?','Adakah karya layak secara langsung di bawah Akta 332?',[['unknown','Not sure','Tidak pasti'],['direct','Yes — directly under the Act','Ya — secara langsung di bawah Akta'],['only','No — only under the foreign-work rules','Tidak — hanya di bawah peraturan karya asing']],'text',legal);
  note('Regulation 5 uses the shorter term only when protection exists solely under the foreign-work rules. Confirm this before selecting No.','Peraturan 5 menggunakan tempoh yang lebih pendek hanya jika perlindungan wujud semata-mata di bawah peraturan karya asing. Sahkan sebelum memilih Tidak.',legal);
  note('The country of first publication is often the country of origin. Special cases are covered by Regulations 2–4.','Negara penerbitan pertama lazimnya ialah negara asal. Kes khas tertakluk kepada Peraturan 2–4.',legal);
 }
 dependent.querySelectorAll('select').forEach(el=>el.addEventListener('change',()=>{const d=foreignValues();renderDetails(d,true);clear();}));
 dependent.querySelectorAll('input').forEach(el=>el.addEventListener('input',clear));
 }
 renderDetails(v);
}

function clear(){last=null;$('result').hidden=true;$('output-heading').hidden=false;$('empty').hidden=false;$('error').textContent='';$('notice').textContent=''}
function render(v={}){const k=$('kind').value, f=$('fields');const anonWasOpen=!!f.querySelector('#anon-dates')?.open;f.replaceChildren();
 const field=(id,a,b,opts,optional=false,type='number',parent=f)=>{const label=document.createElement('label');label.htmlFor=id;label.textContent=T(a,b);let el=document.createElement(opts?'select':'input');el.id=id;if(opts){for(const [val,en,bm] of opts){let o=document.createElement('option');o.value=val;o.textContent=T(en,bm);el.append(o)}}else{el.type=type;el.required=!optional;if(type==='number'){el.min='1';el.max='9999';el.step='1';el.placeholder='2000'}}if(v[id]!=null)el.value=v[id];parent.append(label,el);return el.value};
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
 else if(k==='anon'){
  const helper=(en,bm,parent=f,kind='hint')=>{const e=document.createElement('p');e.className=kind;e.textContent=T(en,bm);parent.append(e);return e;};
  helper('Anonymous means the author’s name is not given. A pseudonym is a pen name. This rule applies to published literary, musical or artistic works.','Tanpa nama bermaksud nama pengarang tidak dinyatakan. Nama samaran ialah nama pena. Kaedah ini terpakai kepada karya sastera, muzik atau seni yang diterbitkan.');
  const i=field('identity','Is the author’s real identity known?','Adakah identiti sebenar pengarang diketahui?',[['unknown','No — still unknown','Tidak — masih tidak diketahui'],['known','Yes — identity is known','Ya — identiti diketahui']]);
  if(i==='known'){helper('If the author is known, use the normal author-based calculation.','Jika pengarang diketahui, gunakan pengiraan berdasarkan pengarang.');authors();}
  else{
   const p=field('pub','Has it been published without the author’s real name?','Adakah karya diterbitkan tanpa nama sebenar pengarang?',[['yes','Yes — anonymous or under a pen name','Ya — tanpa nama atau nama samaran'],['no','No / Not sure','Tidak / Tidak pasti']]);
   if(p==='yes'){
    yr('published','When was it first published? (year)','Bilakah karya pertama kali diterbitkan? (tahun)');
    $('published').placeholder=T('e.g. 2000','cth. 2000');
    helper('Example: a book released in 2000. Enter 2000.','Contoh: buku diterbitkan pada tahun 2000. Masukkan 2000.');
    const details=document.createElement('details'),summary=document.createElement('summary');details.id='anon-dates';details.className='anon-dates';details.open=anonWasOpen||!!v.made||!!v.available;summary.textContent=T('Other dates (if known)','Tarikh lain (jika diketahui)');details.append(summary);f.append(details);
    helper('You can leave these blank if you do not know them. If relevant years differ, Section 17(3) uses the latest year.','Anda boleh biarkan kosong jika tidak diketahui. Jika tahun berkaitan berbeza, Seksyen 17(3) menggunakan tahun paling lewat.',details);
    field('made','When was the work created? (year)','Bilakah karya dicipta? (tahun)',null,true,'number',details);
    $('made').placeholder=T('e.g. 1990','cth. 1990');
    helper('Example: the book was written in 1990, then published in 2000. Enter 1990 here.','Contoh: buku ditulis pada 1990, kemudian diterbitkan pada 2000. Masukkan 1990 di sini.',details);
    field('available','When was it first made available to the public? (year)','Bilakah karya pertama kali boleh diakses oleh awam? (tahun)',null,true,'number',details);
    $('available').placeholder=T('If different, e.g. 1999','Jika berbeza, cth. 1999');
    helper('Only enter this if the work was first shown, posted or otherwise made available to the public in a different year from its first publication. Leave blank if the same or unknown.','Isi hanya jika karya pertama kali dipamerkan, dimuat naik atau tersedia kepada awam pada tahun yang berbeza daripada penerbitan pertama. Biarkan kosong jika sama atau tidak diketahui.',details);
    const alert=helper('','',f,'anon-date-alert');alert.id='anon-date-alert';alert.setAttribute('role','alert');alert.hidden=true;
    const validate=()=>{const pub=$('published').value,made=$('made').value,av=$('available').value;let msg='';
     if(pub&&made&&Number(pub)>0&&Number(made)>0&&+pub<+made)msg=T('Please check your years: published in '+pub+' but created in '+made+'. The work must already exist when it is published.','Sila semak tahun: diterbitkan pada '+pub+' tetapi dicipta pada '+made+'. Karya mesti sudah wujud ketika diterbitkan.');
     else if(av&&made&&Number(av)>0&&Number(made)>0&&+av<+made)msg=T('Please check your years: first made public in '+av+' but created in '+made+'. The work must already exist when it is made public.','Sila semak tahun: pertama kali tersedia kepada awam pada '+av+' tetapi dicipta pada '+made+'. Karya mesti sudah wujud ketika tersedia kepada awam.');
     alert.textContent=msg;alert.hidden=!msg;if(msg){details.open=true;}
    };
    ['published','made','available'].forEach(id=>$(id).addEventListener('input',validate));validate();
   }else helper('This calculation needs a first publication under no name or a pen name. If that has not happened, the expiry date cannot yet be determined under Section 17(3).','Pengiraan ini memerlukan penerbitan pertama tanpa nama atau nama samaran. Jika belum berlaku, tarikh tamat belum dapat ditentukan di bawah Seksyen 17(3).');
  }
 }
 else if(k==='perform'){yr('given','Performance year','Tahun persembahan');yr('fixed','Sound fixation year (if applicable)','Tahun penetapan bunyi (jika berkenaan)',true)}
 else if(['sound','rem','film','gov'].includes(k)){let p=pub();if(p==='yes'){yr('trigger','First publication year','Tahun penerbitan pertama');if(['sound','rem'].includes(k))yr('fixed','Fixation year (if known)','Tahun penetapan (jika diketahui)',true)}else if(p==='no'&&['sound','rem'].includes(k))yr('trigger','Fixation year','Tahun penetapan')}
 else yr('trigger',k==='broadcast'?'First broadcast year':'First edition publication year',k==='broadcast'?'Tahun siaran pertama':'Tahun penerbitan edisi pertama');
 f.querySelectorAll('select, input[type=radio], #customCount').forEach(e=>e.addEventListener('change',()=>{let v=values();render(v);clear()}));f.querySelectorAll('input:not([type=radio])').forEach(e=>e.addEventListener('input',clear));}
const statuses={within:['Still within the protection period','Masih dalam tempoh perlindungan'],expired:['Estimated protection period has ended','Anggaran tempoh perlindungan telah tamat'],alive:['Author still alive — no fixed expiry','Pengarang masih hidup — tiada tarikh tamat tetap'],pending:['Expiry not determinable','Tamat tempoh tidak dapat ditentukan'],review:['Legal review required','Semakan undang-undang diperlukan']};
const fmt=s=>new Date(s+'T12:00:00').toLocaleDateString(lang?'ms-MY':'en-GB',{day:'numeric',month:'long',year:'numeric'});
function show(r){
 last=r;$('output-heading').hidden=true;$('empty').hidden=true;$('result').hidden=false;
 const conditional=!!(r.foreignComparison&&!r.end);
 $('status').textContent=conditional?(r.asof>r.foreignComparison?T('Estimated expired — conditional','Anggaran tamat — bersyarat'):T('Estimated still protected — conditional','Anggaran masih dilindungi — bersyarat')):statuses[r.status][lang];
 const tone=conditional||r.status==='review'?'limited':r.status==='expired'?'expired':r.status==='pending'?'neutral':'positive';
 $('status-panel').dataset.tone=tone;
 $('report-asof').textContent=T('Status checked on ','Status disemak pada ')+fmt(r.asof);
 $('status-symbol').textContent=tone==='positive'?'✓':tone==='expired'?'×':tone==='limited'?'!':'?';
 const displayedDate=r.end||r.foreignComparison||(r.origin&&r.domesticEnd)||null;
 const label=r.end?T('Estimated last day of protection','Anggaran hari terakhir perlindungan'):r.foreignComparison?T('Estimated Malaysian expiry (conditional)','Anggaran tamat Malaysia (bersyarat)'):displayedDate?T('Malaysian Act-based reference only','Rujukan berdasarkan Akta Malaysia sahaja'):T('Estimated expiry date','Anggaran tarikh tamat');
 $('expiry-label').textContent=label;
 $('expiry-date').textContent=displayedDate?fmt(displayedDate):r.status==='alive'?T('No fixed expiry yet','Belum ada tarikh tamat tetap'):T('Not determined','Belum dapat ditentukan');
 $('expiry').dataset.noDate=String(!displayedDate);
 $('report-foreign-source').hidden=!r.origin;
 $('facts').replaceChildren();
 const add=(label,value)=>{if(value==null||value==='')return;let dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;$('facts').append(dt,dd)};
 add(T('Category','Kategori'),E.names[r.k][lang]);
 if(r.artType&&r.artType!=='general')add(T('Type of artistic work','Jenis karya seni'),E.artTypes[r.artType][lang]);
 if(r.artType==='photo')add(T('Classification / authorship','Pengelasan / kepengarangan'),T('Sections 3 and 7(1)(c)','Seksyen 3 dan 7(1)(c)'));
 if(r.joint){add(T('Joint authorship','Pengarang bersama'),r.authorCount?T(r.authorCount+' authors',r.authorCount+' pengarang'):T('Yes — number unknown','Ya — bilangan tidak diketahui'));if(r.authorMode==='last')add(T('Author details','Butiran pengarang'),T('Last surviving author only','Pengarang terakhir sahaja'));}
 add(T('Work origin','Asal karya'),r.origin==='foreign'?T('Foreign work','Karya asing'):r.origin==='unknown'?T('Not sure','Tidak pasti'):T('Malaysian work','Karya Malaysia'));
 if(r.origin&&r.country)add(T('Country','Negara'),C.countryName(r.countryCode||r.country,lang?'ms':'en'));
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

 if(r.year!==null){
  add(T('Relevant year','Tahun berkaitan'),String(r.year));
  add(r.origin?T('Malaysia: 50-year count begins','Malaysia: pengiraan 50 tahun bermula'):T('50-year count begins','Pengiraan 50 tahun bermula'),fmt(r.start));
  add(r.origin?T('Malaysia: statutory period counted','Malaysia: tempoh statut dikira'):T('Duration counted','Tempoh dikira'),T('50 calendar years','50 tahun kalendar'));
  if(r.end)add(T('After expiry (this right only)','Selepas tamat (hak ini sahaja)'),fmt(r.after));
 }else if(r.formula)add(T('Calculation','Pengiraan'),r.formula[lang]);
 $('reason').textContent=r.reason[lang]+(r.comparisonReason?' '+r.comparisonReason[lang]:'');
 $('warning').hidden=!r.warnings.length;$('warning-notes').replaceChildren();for(const w of r.warnings){const p=document.createElement('p');p.textContent=w[lang];$('warning-notes').append(p);}
 $('notice').textContent='';
}
function submit(e){e?.preventDefault();clear();try{show(E.calculate($('kind').value,values(),$('asof').value));requestAnimationFrame(()=>{const box=$('report-card').getBoundingClientRect();if(box.top<0||box.top>window.innerHeight-140)$('output').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});}catch(e){try{$('error').textContent=JSON.parse(e.message)[lang]}catch{$('error').textContent=T('Check your entries.','Semak maklumat anda.')}}}
function translate(){const v=values();document.documentElement.lang=lang?'ms':'en';document.querySelectorAll('[data-t]').forEach(e=>e.textContent=dictionary[e.dataset.t][lang]);populateKinds($('kind').value);$('lang').textContent=lang?'EN':'BM';renderForeign(v);render(v);if(last)show(last)}
const changeCategory=()=>{const v=foreignValues();renderForeign({country:v.country});render();clear()};
document.querySelectorAll('input[name=origin]').forEach(el=>el.addEventListener('change',()=>{renderForeign();clear()}));
document.querySelectorAll('input[name=scope]').forEach(el=>el.addEventListener('change',()=>{populateKinds();changeCategory()}));$('kind').addEventListener('change',changeCategory);$('asof').addEventListener('input',clear);$('form').addEventListener('submit',submit);
$('form').addEventListener('reset',()=>setTimeout(()=>{setOrigin('my');$('scope-work').checked=true;populateKinds('literary');$('asof').value=today();renderForeign();render();clear()},0));
function foreignExample(){
 setOrigin('foreign');$('scope-work').checked=true;populateKinds('literary');$('asof').value=today();renderForeign({country:'GB'});render({authorChoice:'1',alive:'dead',death:'2000-06-01',pub:'before'});submit();
}
$('foreign-example').onclick=foreignExample;
function malaysianExample(){setOrigin('my');$('scope-work').checked=true;populateKinds('literary');$('asof').value=today();renderForeign();render({authorChoice:'1',alive:'dead',death:'2000-06-01',pub:'before'});submit();}
$('malaysian-example').onclick=malaysianExample;
$('example').onclick=()=>{if($('kind').value==='anon'){$('asof').value=today();render({identity:'unknown',pub:'yes',published:'2005',made:'2001'});submit();return;}if(getOrigin()==='foreign'){foreignExample();return;}setOrigin('my');$('scope-work').checked=true;populateKinds('film');$('asof').value=today();renderForeign();render({pub:'yes',trigger:'2000'});submit()};
$('lang').onclick=()=>{lang=1-lang;translate()};$('theme').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';$('theme').setAttribute('aria-pressed',String(d.dataset.theme==='dark'))};
const report=()=>{
 if(!last)return '';
 const facts=[];for(const dt of $('facts').querySelectorAll('dt')){const value=dt.nextElementSibling;if(value)facts.push([dt.textContent,value.textContent]);}
 // The displayed report is the source of truth for copied/exported text.
 const sources=Array.from($('report-card').querySelectorAll('.report-sources a')).filter(a=>!a.closest('[hidden]')).map(a=>a.href);
 sources.push(last.foreignRule?.source);
 return CopyrightReport.formatReport({
  title:'CopyrightMY — Dr. Mohd Syaufiq Abdul Latif',subtitle:dictionary.reportTitle[lang],
  status:$('status').textContent,checkedOn:$('report-asof').textContent,expiry:$('expiry-label').textContent+': '+$('expiry-date').textContent,
  facts,detailsHeading:dictionary.reportDetails[lang],explanation:$('reason').textContent,explanationHeading:dictionary.method[lang],
  notes:last.warnings.map(w=>w[lang]),notesHeading:dictionary.reportWarning[lang],
  disclaimers:[dictionary.reportDisclaimer[lang],dictionary.disclaimer[lang]],
  sourceHeading:dictionary.reportSources[lang],sources,version:dictionary.version[lang]
 });
};
$('copy').onclick=async()=>{
 const text=report();if(!text)return;const result=last,copyLang=lang;
 const stillCurrent=()=>last===result&&lang===copyLang;
 try{await navigator.clipboard.writeText(text);if(stillCurrent())$('notice').textContent=T('Copied.','Disalin.');}
 catch{
  if(!stillCurrent())return;
  const a=document.createElement('textarea');a.value=text;a.readOnly=true;a.setAttribute('aria-label',T('Report to copy','Laporan untuk disalin'));
  document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}
  if(ok){a.remove();$('notice').textContent=T('Copied.','Disalin.');}
  else{$('notice').textContent=T('Select and copy the text below.','Pilih dan salin teks di bawah.');a.remove();$('notice').append(a);a.focus();a.select();}
 }
};
$('export').onclick=()=>{const text=report();if(!text)return;const u=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download='CopyrightMY-assessment.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)};$('print').onclick=()=>window.print();$('asof').value=today();populateKinds();renderForeign();render();
})();



