(function(){
  var MAP={
    tox:['Toxins Permit','Check the list of substances against classification and exemption regulations. If thresholds are exceeded, a permit, a toxins register and an annual hazardous-waste report are required.','s-toxins.html'],
    air:['Air Emission Permit','Large facilities must obtain an emission permit under the Clean Air Act. Even without a permit, the business licence may include emission conditions.','s-emission-prtr.html'],
    prtr:['PRTR Report','Annual report due by 31 March for facilities listed in the schedule to the Act, with a declaration by the facility owner.','guide-prtr.html'],
    bl:['Environmental Conditions in the Business Licence','Identify the licensing item and the uniform specification that applies to it, and check who issues the environmental approval.','s-business-license.html'],
    eff:['Industrial Effluents','The 2014 regulations set discharge prohibitions, a monitoring programme and provisions for exceptional effluents. It is advisable to map the discharge streams.','s-effluent.html'],
    waste:['Hazardous Waste','Removal in accordance with the 1990 regulations, documentation, and organised temporary storage.','s-waste.html'],
    asb:['Asbestos Survey','Public buildings constructed up to the end of 1984 with acoustic insulation are required to undergo a friable-asbestos survey. For other buildings a survey is important before renovation or demolition.','s-asbestos-soil.html'],
    soil:['Historical and Soil Survey','Past contaminating activity raises the need for a historical survey, and sometimes a soil and soil-gas survey.','s-asbestos-soil.html'],
    energy:['Energy Manager and Consumption Report','A consumer facility (300 toe/year or more, or a statutory corporation) submits an annual report and appoints an energy manager.','s-energy.html'],
    noise:['Noise, Odour and Dust Monitoring','Systematic measurement identifies the source and allows a solution to be found before a complaint reaches the authority.','s-monitoring.html']
  };
  var f=document.getElementById('permit-quiz'),out=document.getElementById('quiz-result');
  if(f&&out){f.addEventListener('submit',function(e){e.preventDefault();
    var picked=[].slice.call(f.querySelectorAll('input:checked')).map(function(i){return i.value;});
    out.textContent='';
    var h=document.createElement('h2');
    if(!picked.length){h.textContent='No topics were selected';out.appendChild(h);var p=document.createElement('p');p.textContent='There may be no special environmental obligations, but it is advisable to review the business licence conditions.';out.appendChild(p);}
    else{h.textContent='Topics to review ('+picked.length+')';out.appendChild(h);var ul=document.createElement('ul');
      picked.forEach(function(k){var m=MAP[k];var li=document.createElement('li');var b=document.createElement('b');b.textContent=m[0]+': ';li.appendChild(b);li.appendChild(document.createTextNode(m[1]+' '));var a=document.createElement('a');a.href=m[2];a.textContent='Learn more';li.appendChild(a);ul.appendChild(li);});
      out.appendChild(ul);var p2=document.createElement('p');var a2=document.createElement('a');a2.href='contact.html';a2.className='btn btn-primary btn-sm';a2.textContent=picked.length>=3?'Three or more topics: request a quote for ongoing support':'Request a professional review of these topics';p2.appendChild(a2);out.appendChild(p2);}
    out.focus();});}
  var cl=document.getElementById('audit-cl');
  if(cl){var boxes=cl.querySelectorAll('input[type=checkbox]'),cnt=document.getElementById('cl-count');
    // Update the counter and save state to localStorage
    function upd(){var c=0;boxes.forEach(function(b){if(b.checked){c++;}});cnt.textContent=c+' of '+boxes.length+' checked';try{localStorage.setItem('bess_cl',JSON.stringify([].map.call(boxes,function(b){return b.checked;})));}catch(e){}}
    try{var s=JSON.parse(localStorage.getItem('bess_cl')||'[]');boxes.forEach(function(b,i){b.checked=!!s[i];});}catch(e){}
    cl.addEventListener('change',upd);cl.addEventListener('reset',function(){setTimeout(upd,0);});upd();}
  document.querySelectorAll('.js-print').forEach(function(b){b.addEventListener('click',function(){window.print();});});
})();
