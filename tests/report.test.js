const assert=require('node:assert/strict');
const {formatReport}=require('../report');
const input={title:'CopyrightMY',subtitle:'Copyright status report',status:'Estimated — conditional',
 checkedOn:'Status checked on 28 December 2026',expiry:'Conditional date: 31 December 2050',
 facts:[['Legal provision','Section 17(1)'],['Country source','Indicative comparison source'],['Missing','']],
 detailsHeading:'Assessment details',explanation:'Reference calculation',explanationHeading:'Calculation and legal explanation',
 notes:['Check qualification','Confirm exact expiry'],notesHeading:'Important notes',
 disclaimers:['Independent estimate only.'],sourceHeading:'Legal references:',
 sources:['https://www.wipo.int/example','https://www.myipo.gov.my/example','https://www.wipo.int/example',null],
 version:'Consolidated text as at 30 June 2022'};
const r=formatReport(input);
assert.match(r,/Legal provision: Section 17\(1\)/);
assert.match(r,/Country source: Indicative comparison source/);
assert.match(r,/• Check qualification\n• Confirm exact expiry/);
assert.match(r,/Independent estimate only\./);
assert.match(r,/Consolidated text as at 30 June 2022/);
assert.equal(r.split('https://www.wipo.int/example').length-1,1);
assert.doesNotMatch(r,/Missing:|undefined|null/);
assert.doesNotMatch(formatReport({...input,notes:[]}),/Important notes/);
assert.match(formatReport({...input,detailsHeading:'Butiran penilaian',facts:[['Peruntukan undang-undang','Seksyen 17(1)']]}),/Butiran penilaian\nPeruntukan undang-undang: Seksyen 17\(1\)/);
console.log('9 report tests passed (labelled facts, warnings, sources, source deduplication, baseline and bilingual formatting).');
