(function(root){'use strict';
const msg=(en,bm)=>[en,bm];
const names={literary:msg('Literary work','Karya sastera'),music:msg('Musical work','Karya muzik'),art:msg('Artistic work','Karya seni'),photo:msg('Photograph','Fotograf'),joint:msg('Joint authorship','Karya pengarang bersama'),anon:msg('Anonymous / pseudonymous work','Karya tanpa nama / nama samaran'),post:msg('Posthumous work','Karya selepas kematian'),edition:msg('Published edition','Edisi diterbitkan'),sound:msg('Sound recording','Rakaman bunyi'),broadcast:msg('Broadcast','Siaran'),film:msg('Film','Filem'),gov:msg('Government / qualifying body work','Karya Kerajaan / badan yang layak'),perform:msg('Performers’ rights','Hak pelaku'),rem:msg('Equitable remuneration','Saraan saksama')};
const known=['literary','music','art','photo','joint'];
const artTypes={general:msg('Other / unspecified artistic work','Karya seni lain / tidak dinyatakan'),photo:msg('Photograph','Fotograf'),graphic:msg('Graphic work','Karya grafik'),sculpture:msg('Sculpture','Arca'),collage:msg('Collage','Kolaj'),architecture:msg('Work of architecture','Karya seni bina'),craft:msg('Artistic craftsmanship','Pertukangan seni')};
const photoNote=msg('A photograph is an artistic work under section 3 and section 7(1)(c). Its author is the person who arranged for it to be taken (section 3, definition of author, paragraph (d)), not necessarily the person who took the photograph. Section 17 governs its duration; former section 21 was deleted by Act A994.','Fotograf ialah karya seni di bawah seksyen 3 dan seksyen 7(1)(c). Pengarangnya ialah orang yang mengurus pengambilan fotograf (seksyen 3, takrif pengarang, perenggan (d)), bukan semestinya orang yang mengambil fotograf itu. Seksyen 17 menentukan tempohnya; seksyen 21 terdahulu dipotong oleh Akta A994.');
const validDate=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s||''))return false;const d=new Date(s+'T00:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===s&&s.slice(0,4)!=='0000'};
const pad=n=>String(n).padStart(2,'0');const yearstr=n=>String(n).padStart(4,'0');
function anniversary(s){const [y,m,d]=s.split('-').map(Number),t=y+50;return `${yearstr(t)}-${pad(m)}-${pad(Math.min(d,new Date(Date.UTC(t,m,0)).getUTCDate()))}`}
function calculate(k,v,asof){
 const fail=(a,b)=>{throw new Error(JSON.stringify(msg(a,b)))};
 if(k==='photo'){k='art';v={...v,artType:'photo'};}
 if(k==='art'&&v.artType!=null&&!artTypes[v.artType])fail('Choose a valid type of artistic work.','Pilih jenis karya seni yang sah.');
 if(!names[k]||!validDate(asof))fail('Select a category and a valid status-check date.','Pilih kategori dan tarikh semakan status yang sah.');
 const max=+asof.slice(0,4);const y=(key,optional=false)=>{const a=v[key];if((a==null||a==='')&&optional)return null;if(!/^\d{1,4}$/.test(String(a))||+a<1||+a>max)fail('Enter valid event years no later than the year you are checking.','Masukkan tahun peristiwa yang sah, tidak melebihi tahun semakan.');return +a};
 // Resolve the last surviving joint author from every author's details.
 let joint=k==='joint'||v.joint==='yes', authorCount=null;
 if(v.joint==='yes' && (known.includes(k)||k==='post'||(k==='anon'&&v.identity==='known'))){
  const shortcut=v.authorMode==='last';
  authorCount=v.authorCount==null||v.authorCount===''?null:Number(v.authorCount);
  if((authorCount!==null&&(!Number.isInteger(authorCount)||authorCount<2||authorCount>100))||(!shortcut&&authorCount===null))fail('Choose a valid number of joint authors (2–100), or use the last-author option if the number is unknown.','Pilih bilangan pengarang bersama yang sah (2–100), atau gunakan pilihan pengarang terakhir jika bilangannya tidak diketahui.');
  if(shortcut){
   if(!['dead','alive','unknown'].includes(v.lastAlive))fail('Select the status of the last surviving author.','Pilih status pengarang terakhir.');
   if(v.lastAlive==='dead'&&(!validDate(v.lastDeath)||v.lastDeath>asof))fail('Enter a valid last author death date no later than the date you are checking.','Masukkan tarikh kematian pengarang terakhir yang sah, tidak melebihi tarikh semakan.');
   v={...v,alive:v.lastAlive,death:v.lastDeath};
  }else{
   const authors=Array.from({length:authorCount},(_,i)=>({alive:v['alive'+(i?i+1:'')],death:v['death'+(i?i+1:'')]}));
   for(const a of authors){
    if(!['dead','alive','unknown'].includes(a.alive))fail('Select the status of every author.','Pilih status setiap pengarang.');
    if(a.alive==='dead'&&(!validDate(a.death)||a.death>asof))fail('Enter a valid death date for every deceased author, no later than the date you are checking.','Masukkan tarikh kematian yang sah bagi setiap pengarang yang meninggal dunia, tidak melebihi tarikh semakan.');
   }
   v={...v,alive:authors.some(a=>a.alive==='alive')?'alive':authors.some(a=>a.alive==='unknown')?'unknown':'dead',death:authors.filter(a=>a.alive==='dead').map(a=>a.death).sort().pop()};
  }
 }
 const jointRef=joint?' + 17(4)':'';
 const base={k,asof,joint,authorCount,authorMode:joint&&v.authorMode==='last'?'last':null,artType:k==='art'?(v.artType||'general'):null,section:'',year:null,start:null,end:null,after:null,formula:null,reason:msg('',''),warnings:[],status:'pending'};let r=base;
 const pending=(section,reason,status='pending')=>({...r,section,reason,status});
 const calendar=(section,year,reason)=>({...r,section,year,start:`${yearstr(year+1)}-01-01`,end:`${yearstr(year+50)}-12-31`,after:`${yearstr(year+51)}-01-01`,formula:msg(`${year} → 1 January ${year+1} → 50 years → 31 December ${year+50}`,`${year} → 1 Januari ${year+1} → 50 tahun → 31 Disember ${year+50}`),reason,status:asof<=`${yearstr(year+50)}-12-31`?'within':'expired',warnings:[...r.warnings,...(year===max?[msg('Make sure the event had already happened on the date you are checking.','Pastikan peristiwa telah berlaku pada tarikh semakan.')]:[])]});
 const hist=()=>r.warnings.push(msg('For older works, earlier copyright laws may give a different result. Check whether the work was still protected when the law changed.','Bagi karya lama, undang-undang hak cipta terdahulu mungkin memberikan keputusan berbeza. Semak sama ada karya masih dilindungi apabila undang-undang berubah.'));
 const life=(section)=>{
  if(v.alive==='alive')return pending(section,joint?msg('At least one joint author is still alive. The 50-year period starts counting after the last surviving author dies.','Sekurang-kurangnya seorang pengarang bersama masih hidup. Tempoh 50 tahun dikira selepas pengarang terakhir meninggal dunia.'):msg('The author is still alive. There is no fixed expiry date yet.','Pengarang masih hidup. Tarikh tamat belum dapat ditentukan.'),'alive');
  if(v.alive!=='dead')return pending(section,msg('The death date of the author (or last surviving joint author) is not known.','Tarikh kematian pengarang (atau pengarang bersama terakhir) tidak diketahui.'));
  if(!validDate(v.death)||v.death>asof)fail('Enter a valid death date no later than the date you are checking.','Masukkan tarikh kematian sah yang tidak melebihi tarikh semakan.');
  const year=+v.death.slice(0,4);if(year<2000)hist();
  // Berne Art. 7(5) calendar-year convention, not express wording in s.17(1).
  r.warnings.push(msg('Section 17(1) says 50 years after death. This calculator counts from 1 January of the next year, following Article 7(5) of the Berne Convention.','Seksyen 17(1) menetapkan 50 tahun selepas kematian. Kalkulator ini mengira dari 1 Januari tahun berikutnya, menurut Perkara 7(5) Konvensyen Berne.'));
  const result=calendar(section,year,joint?msg('Use the death year of the last surviving joint author. Count 50 full calendar years from the next 1 January.','Gunakan tahun kematian pengarang bersama terakhir. Kira 50 tahun kalendar penuh dari 1 Januari tahun berikutnya.'):msg('Copyright lasts for the author’s lifetime plus 50 years. Count the 50 years from 1 January after the year of death.','Hak cipta berlangsung sepanjang hayat pengarang dan 50 tahun selepas kematian. Kira 50 tahun dari 1 Januari selepas tahun kematian.'));
  if(asof>=anniversary(v.death)&&asof<=result.end){result.status='review';result.warnings.push(msg('The date you are checking falls between the 50th anniversary of death and the end of that year. Confirm the legal expiry before using the work.','Tarikh semakan berada antara ulang tahun kematian ke-50 dan akhir tahun tersebut. Sahkan tarikh tamat undang-undang sebelum menggunakan karya.'));}
  return result;
 };

 if(known.includes(k)||k==='post'){
  const joint=jointRef;if(r.artType==='photo'){r.warnings.push(photoNote);r.warnings.push(msg('If the photograph was made under earlier law, check the old duration rule and whether the right still existed when the law changed.','Jika fotograf dihasilkan di bawah undang-undang terdahulu, semak peraturan tempoh lama dan sama ada hak masih wujud apabila undang-undang berubah.'));}
  if(k==='post'&&v.alive&&v.alive!=='dead')return pending('17(2)'+joint,msg('This rule applies after the author (or last surviving joint author) dies.','Kaedah ini terpakai selepas pengarang (atau pengarang bersama terakhir) meninggal dunia.'));
  if(k!=='post'&&v.alive!=='dead')return life('17(1)'+joint);
  if(k!=='post'&&v.pub==='before')return life('17(1)'+joint);
  if(v.pub==='unknown')return pending('17'+joint,msg('Establish whether first publication occurred before death.','Tentukan sama ada penerbitan pertama berlaku sebelum kematian.'));
  if(v.pub==='no')return pending('17(2)'+joint,msg('No first publication after death yet; a finite publication-based expiry cannot be calculated.','Belum diterbitkan selepas kematian; tarikh tamat berdasarkan penerbitan belum boleh dikira.'));
  if(!validDate(v.death)||v.death>asof)fail('Enter the author’s valid death date.','Masukkan tarikh kematian pengarang yang sah.');const p=y('published');if(p<+v.death.slice(0,4))fail('Publication year cannot precede death for this rule.','Tahun penerbitan tidak boleh mendahului kematian bagi kaedah ini.');if(p===+v.death.slice(0,4))r.warnings.push(msg('Confirm actual publication occurred after death.','Sahkan penerbitan sebenar berlaku selepas kematian.'));if(p<2000||+v.death.slice(0,4)<2000)hist();return calendar('17(2)'+joint,p,msg('First posthumous publication determines the term.','Penerbitan pertama selepas kematian menentukan tempoh.'));
 }
 if(k==='anon'){
  if(v.identity==='known')return life('17(3) proviso / 17(1)'+jointRef);if(v.pub==='no')return pending('17(3)',msg('This subsection concerns anonymously or pseudonymously published works; no such publication established.','Subseksyen ini berkaitan karya yang diterbitkan tanpa nama atau nama samaran; penerbitan belum ditentukan.'));
  const p=y('published'),m=y('made'),a=y('available',true);if(p<m||(a!==null&&a<m))fail('Publication or public availability cannot precede creation.','Penerbitan atau penyediaan kepada orang awam tidak boleh mendahului penciptaan.');if(Math.min(p,m,a??p)<2000)hist();r.warnings.push(msg('Recalculate if author becomes known. If any event is unknown, the result is provisional.','Kira semula jika identiti pengarang diketahui. Jika peristiwa tidak diketahui, keputusan adalah sementara.'));return calendar('17(3)',Math.max(p,m,a??0),msg('Use the latest applicable year of creation, first publication or first public availability.','Gunakan tahun terkemudian antara penciptaan, penerbitan pertama atau penyediaan pertama kepada orang awam.'));
 }
 if(k==='perform'){
  const g=y('given'),f=y('fixed',true);if(f!==null&&f<g)fail('Fixation cannot precede performance.','Penetapan tidak boleh mendahului persembahan.');if(g<2000)hist();r.warnings.push(msg('Check qualification and section 16A, including effects of consent to fixation.','Semak kelayakan dan seksyen 16A, termasuk kesan persetujuan terhadap penetapan.'));if(f!==null&&f!==g)return {...r,section:'23A',status:'review',formula:msg(`${g}+50 = ${g+50}; ${f}+50 = ${f+50}`,`${g}+50 = ${g+50}; ${f}+50 = ${f+50}`),reason:msg(`Alternative last days: 31 December ${g+50} (performance), 31 December ${f+50} (sound fixation). The statute uses alternative triggers; verify which applies.`,`Hari terakhir alternatif: 31 Disember ${g+50} (persembahan), 31 Disember ${f+50} (penetapan bunyi). Sahkan pencetus yang terpakai.`)};return calendar('23A',g,msg('Performance year or sound fixation year where applicable.','Tahun persembahan atau penetapan bunyi yang terpakai.'));
 }
 const section={edition:'18',sound:'19',broadcast:'20',film:'22',gov:'23',rem:'23B'}[k];if(['film','gov','sound','rem'].includes(k)&&v.pub==='unknown')return pending(section,msg('Publication status is unknown.','Status penerbitan tidak diketahui.'));if(['film','gov'].includes(k)&&v.pub==='no')return pending(section,msg('First publication has not occurred; no finite expiry calculated.','Penerbitan pertama belum berlaku; tarikh tamat tidak dapat dikira.'));
 const t=y('trigger');if(t<2000)hist();if(['sound','rem'].includes(k)&&v.pub==='yes'){const fix=y('fixed',true);if(fix!==null&&fix>t)fail('Publication cannot precede fixation.','Penerbitan tidak boleh mendahului penetapan.');if(fix!==null&&fix<2000&&t>=2000)hist();if(fix!==null&&t-fix>50)r.warnings.push(msg('Late publication may raise revival/expiry questions; legal review required.','Penerbitan lewat mungkin menimbulkan isu penghidupan semula/tamat tempoh; semakan undang-undang diperlukan.'));}
 if(k==='rem')r.warnings.push(msg('Section 23B sets duration, not entitlement or tariff. Check section 16B and qualifying uses.','Seksyen 23B menetapkan tempoh, bukan kelayakan atau tarif. Semak seksyen 16B dan penggunaan yang layak.'));
 if(k==='gov')r.warnings.push(msg('Confirm section 11 applies; government ownership alone does not determine eligibility.','Sahkan seksyen 11 terpakai; pemilikan Kerajaan sahaja tidak menentukan kelayakan.'));
 if(k==='edition')r.warnings.push(msg('Edition copyright is separate from underlying works.','Hak cipta edisi berasingan daripada karya asal.'));
 return calendar(section,t,k==='broadcast'?msg('First broadcast year.','Tahun siaran pertama.'):['sound','rem'].includes(k)&&v.pub==='no'?msg('Fixation year applies while unpublished.','Tahun penetapan terpakai jika belum diterbitkan.'):msg('First publication year determines the calendar-year term.','Tahun penerbitan pertama menentukan tempoh tahun kalendar.'));
}
const api={names,known,artTypes,photoNote,calculate,validDate,anniversary};if(typeof module==='object')module.exports=api;else root.CopyrightEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this);



