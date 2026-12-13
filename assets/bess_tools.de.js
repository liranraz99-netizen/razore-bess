(function(){
  var MAP={
    tox:['Genehmigung für Gefahrstoffe','Überprüfen Sie die Stoffliste anhand der Einstufungs- und Ausnahmeregelungen. Wenn der Schwellenwert überschritten wird, sind eine Genehmigung, ein Gefahrstoffregister und eine jährliche Meldung über gefährliche Abfälle erforderlich.','s-toxins.html'],
    air:['Emissionsgenehmigung für Luft','Große Betriebe benötigen eine Emissionsgenehmigung gemäß dem Luftreinhaltegesetz. Auch ohne Genehmigung kann die Betriebslizenz Emissionsauflagen enthalten.','s-emission-prtr.html'],
    prtr:['PRTR-Meldung','Jährliche Meldung bis zum 31. März für Betriebe, die im Anhang des Gesetzes aufgeführt sind, mit einer Erklärung des Betriebsinhabers.','guide-prtr.html'],
    bl:['Umweltauflagen in der Betriebslizenz','Ermitteln Sie den Lizenzierungsposten und die geltende einheitliche Spezifikation, und prüfen Sie, wer die Umweltgenehmigung erteilt.','s-business-license.html'],
    eff:['Industrieabwasser','Die Vorschriften aus dem Jahr 2014 legen Einleitungsverbote, einen Überwachungsplan und Regelungen für Sonderabwässer fest. Eine Kartierung der Abwasserströme ist empfehlenswert.','s-effluent.html'],
    waste:['Gefährliche Abfälle','Entsorgung gemäß den Vorschriften von 1990, Dokumentation und ordnungsgemäße Zwischenlagerung.','s-waste.html'],
    asb:['Asbestuntersuchung','In öffentlichen Gebäuden, die bis Ende 1984 errichtet wurden und eine akustische Dämmung aufweisen, besteht eine Pflicht zur Untersuchung auf Sprödasbest. Bei anderen Gebäuden ist eine Untersuchung vor Renovierung oder Abriss wichtig.','s-asbestos-soil.html'],
    soil:['Historische Untersuchung und Bodengutachten','Frühere Verschmutzungsaktivitäten können eine historische Untersuchung und mitunter ein Boden- und Bodengasgutachten erforderlich machen.','s-asbestos-soil.html'],
    energy:['Energiebeauftragter und Verbrauchsbericht','Ein verbrauchsintensiver Betrieb (ab 300 Tonne Öläquivalent oder eine gesetzlich gegründete Körperschaft) reicht einen Jahresbericht ein und bestellt einen Energiebeauftragten.','s-energy.html'],
    noise:['Überwachung von Lärm, Geruch und Staub','Geordnete Messungen identifizieren die Quelle und ermöglichen eine Lösung, bevor eine Beschwerde bei der Behörde eingeht.','s-monitoring.html']
  };
  var f=document.getElementById('permit-quiz'),out=document.getElementById('quiz-result');
  if(f&&out){f.addEventListener('submit',function(e){e.preventDefault();
    var picked=[].slice.call(f.querySelectorAll('input:checked')).map(function(i){return i.value;});
    out.textContent='';
    var h=document.createElement('h2');
    if(!picked.length){h.textContent='Sie haben kein Thema ausgewählt';out.appendChild(h);var p=document.createElement('p');p.textContent='Möglicherweise bestehen keine besonderen Umweltpflichten, aber eine Überprüfung der Betriebslizenzauflagen ist empfehlenswert.';out.appendChild(p);}
    else{h.textContent='Zu prüfende Themen ('+picked.length+')';out.appendChild(h);var ul=document.createElement('ul');
      picked.forEach(function(k){var m=MAP[k];var li=document.createElement('li');var b=document.createElement('b');b.textContent=m[0]+': ';li.appendChild(b);li.appendChild(document.createTextNode(m[1]+' '));var a=document.createElement('a');a.href=m[2];a.textContent='Zur Erläuterung';li.appendChild(a);ul.appendChild(li);});
      out.appendChild(ul);var p2=document.createElement('p');var a2=document.createElement('a');a2.href='contact.html';a2.className='btn btn-primary btn-sm';a2.textContent=picked.length>=3?'Drei oder mehr Themen: Fordern Sie ein Angebot für laufende Begleitung an':'Zur fachlichen Prüfung der Themen';p2.appendChild(a2);out.appendChild(p2);}
    out.focus();});}
  var cl=document.getElementById('audit-cl');
  if(cl){var boxes=cl.querySelectorAll('input[type=checkbox]'),cnt=document.getElementById('cl-count');
    function upd(){var c=0;boxes.forEach(function(b){if(b.checked){c++;}});cnt.textContent=c+' von '+boxes.length+' markiert';try{localStorage.setItem('bess_cl',JSON.stringify([].map.call(boxes,function(b){return b.checked;})));}catch(e){}}
    try{var s=JSON.parse(localStorage.getItem('bess_cl')||'[]');boxes.forEach(function(b,i){b.checked=!!s[i];});}catch(e){}
    cl.addEventListener('change',upd);cl.addEventListener('reset',function(){setTimeout(upd,0);});upd();}
  document.querySelectorAll('.js-print').forEach(function(b){b.addEventListener('click',function(){window.print();});});
})();
