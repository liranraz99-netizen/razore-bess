(function(){
  var MAP={
    tox:['Autorisation substances dangereuses','Vérifiez la liste des matières par rapport aux règlements de classification et d\'exemption. Si le seuil est dépassé, une autorisation, un registre des substances dangereuses et un rapport annuel sur les déchets dangereux sont requis.','s-toxins.html'],
    air:['Autorisation d\'émissions atmosphériques','Les grandes installations sont soumises à une autorisation d\'émission en vertu de la loi sur l\'air pur. Même sans autorisation, la licence d\'exploitation peut inclure des conditions d\'émission.','s-emission-prtr.html'],
    prtr:['Déclaration PRTR','Déclaration annuelle avant le 31 mars pour les installations visées par l\'annexe de la loi, accompagnée d\'une attestation du responsable de l\'installation.','guide-prtr.html'],
    bl:['Conditions environnementales dans la licence d\'exploitation','Identifiez le poste de licence et le cahier des charges unifié qui s\'y applique, et vérifiez qui délivre l\'approbation environnementale.','s-business-license.html'],
    eff:['Effluents industriels','Les règles de 2014 fixent les interdictions de rejet, le programme de surveillance et les effluents exceptionnels. Il est conseillé de cartographier les flux.','s-effluent.html'],
    waste:['Déchets dangereux','Enlèvement conformément aux règlements de 1990, documentation et stockage temporaire organisé.','s-waste.html'],
    asb:['Diagnostic amiante','Dans les bâtiments publics construits avant fin 1984 comportant une isolation acoustique, un diagnostic amiante friable est obligatoire. Dans les autres bâtiments, un diagnostic est important avant toute rénovation ou démolition.','s-asbestos-soil.html'],
    soil:['Étude historique et des sols','Des activités passées polluantes font naître le besoin d\'une étude historique, et parfois d\'une étude des sols et des gaz du sol.','s-asbestos-soil.html'],
    energy:['Responsable énergie et rapport de consommation','Une installation grande consommatrice (300 tep/an et plus, ou société créée par la loi) soumet un rapport annuel et désigne un responsable énergie.','s-energy.html'],
    noise:['Surveillance du bruit, des odeurs et des poussières','Une mesure structurée identifie la source et permet d\'apporter une solution avant que la plainte ne parvienne à l\'autorité.','s-monitoring.html']
  };
  var f=document.getElementById('permit-quiz'),out=document.getElementById('quiz-result');
  if(f&&out){f.addEventListener('submit',function(e){e.preventDefault();
    var picked=[].slice.call(f.querySelectorAll('input:checked')).map(function(i){return i.value;});
    out.textContent='';
    var h=document.createElement('h2');
    if(!picked.length){h.textContent='Vous n\'avez sélectionné aucun sujet';out.appendChild(h);var p=document.createElement('p');p.textContent='Il est possible qu\'il n\'y ait pas d\'obligations environnementales particulières, mais il est conseillé de vérifier les conditions de la licence d\'exploitation.';out.appendChild(p);}
    else{h.textContent='Sujets à examiner ('+picked.length+')';out.appendChild(h);var ul=document.createElement('ul');
      picked.forEach(function(k){var m=MAP[k];var li=document.createElement('li');var b=document.createElement('b');b.textContent=m[0]+' : ';li.appendChild(b);li.appendChild(document.createTextNode(m[1]+' '));var a=document.createElement('a');a.href=m[2];a.textContent='En savoir plus';li.appendChild(a);ul.appendChild(li);});
      out.appendChild(ul);var p2=document.createElement('p');var a2=document.createElement('a');a2.href='contact.html';a2.className='btn btn-primary btn-sm';a2.textContent=picked.length>=3?'Trois sujets ou plus : demandez un devis pour un accompagnement continu':'Examen professionnel des sujets';p2.appendChild(a2);out.appendChild(p2);}
    out.focus();});}
  var cl=document.getElementById('audit-cl');
  if(cl){var boxes=cl.querySelectorAll('input[type=checkbox]'),cnt=document.getElementById('cl-count');
    // Update the counter and save state to localStorage
    function upd(){var c=0;boxes.forEach(function(b){if(b.checked){c++;}});cnt.textContent=c+' sur '+boxes.length+' cochés';try{localStorage.setItem('bess_cl',JSON.stringify([].map.call(boxes,function(b){return b.checked;})));}catch(e){}}
    try{var s=JSON.parse(localStorage.getItem('bess_cl')||'[]');boxes.forEach(function(b,i){b.checked=!!s[i];});}catch(e){}
    cl.addEventListener('change',upd);cl.addEventListener('reset',function(){setTimeout(upd,0);});upd();}
  document.querySelectorAll('.js-print').forEach(function(b){b.addEventListener('click',function(){window.print();});});
})();
