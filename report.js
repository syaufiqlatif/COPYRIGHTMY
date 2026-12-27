(function(root,factory){
  if(typeof module==='object') module.exports=factory();
  else root.CopyrightReport=factory();
})(this,function(){
  'use strict';
  // Format only the already-calculated result. Never re-evaluate the legal rules.
  function formatReport({title,subtitle,status,checkedOn,expiry,facts=[],detailsHeading,
    explanation,explanationHeading,notes=[],notesHeading,disclaimers=[],sourceHeading,sources=[],version}){
    const lines = values => values.filter(v=>typeof v==='string'&&v.trim()).join('\n');
    const section = (heading,body) => body ? lines([heading,body]) : '';
    const factText=lines(facts.map(([label,value])=>label&&value?label+': '+value:''));
    const noteText=lines(notes.map(note=>note?'• '+note:''));
    const sourceText=lines([...new Set(sources.filter(Boolean))]);
    return [lines([title,subtitle]),lines([status,checkedOn,expiry]),
      section(detailsHeading,factText),section(explanationHeading,explanation),
      section(notesHeading,noteText),lines(disclaimers),
      section(sourceHeading,lines([version,sourceText]))].filter(Boolean).join('\n\n');
  }
  return {formatReport};
});
