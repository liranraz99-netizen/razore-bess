(function(){
  var MAP={
    tox:['היתר רעלים','בדקו את רשימת החומרים מול תקנות סיווג ופטור. אם עוברים את הסף נדרש היתר, פנקס רעלים ודיווח שנתי על פסולת מסוכנת.','s-toxins.html'],
    air:['היתר פליטה לאוויר','מפעלים גדולים חייבים בהיתר פליטה לפי חוק אוויר נקי. גם בלי היתר, רישיון העסק עשוי לכלול תנאי פליטה.','s-emission-prtr.html'],
    prtr:['דיווח PRTR','דיווח שנתי עד 31 במרץ למפעלים שבתוספת לחוק, עם תצהיר של בעל המפעל.','guide-prtr.html'],
    bl:['תנאים סביבתיים ברישיון עסק','זהו את פריט הרישוי ואת המפרט האחיד שחל עליו, ובדקו מי נותן האישור הסביבתי.','s-business-license.html'],
    eff:['שפכי תעשייה','הכללים משנת 2014 קובעים איסורי הזרמה, תוכנית ניטור ושפכים חריגים. כדאי למפות את הזרמים.','s-effluent.html'],
    waste:['פסולת מסוכנת','פינוי לפי תקנות 1990, תיעוד, ואחסון זמני מסודר.','s-waste.html'],
    asb:['סקר אסבסט','במבני ציבור שנבנו עד סוף 1984 עם בידוד אקוסטי יש חובת סקר לאסבסט פריך. במבנים אחרים סקר חשוב לפני שיפוץ או הריסה.','s-asbestos-soil.html'],
    soil:['סקר היסטורי וקרקע','פעילות עבר מזהמת מעלה צורך בסקר היסטורי, ולעיתים בסקר קרקע וגזי קרקע.','s-asbestos-soil.html'],
    energy:['ממונה אנרגיה ודוח צריכה','מפעל צרכן (300 טשע״נ ומעלה, או תאגיד שהוקם בחוק) מגיש דוח שנתי וממנה ממונה אנרגיה.','s-energy.html'],
    noise:['ניטור רעש, ריח ואבק','מדידה מסודרת מזהה את המקור ומאפשרת פתרון לפני שהתלונה מגיעה לרשות.','s-monitoring.html']
  };
  var f=document.getElementById('permit-quiz'),out=document.getElementById('quiz-result');
  if(f&&out){f.addEventListener('submit',function(e){e.preventDefault();
    var picked=[].slice.call(f.querySelectorAll('input:checked')).map(function(i){return i.value;});
    out.textContent='';
    var h=document.createElement('h2');
    if(!picked.length){h.textContent='לא סימנתם אף נושא';out.appendChild(h);var p=document.createElement('p');p.textContent='ייתכן שאין חובות סביבתיות מיוחדות, אבל כדאי לבדוק את תנאי רישיון העסק.';out.appendChild(p);}
    else{h.textContent='נושאים לבדיקה ('+picked.length+')';out.appendChild(h);var ul=document.createElement('ul');
      picked.forEach(function(k){var m=MAP[k];var li=document.createElement('li');var b=document.createElement('b');b.textContent=m[0]+': ';li.appendChild(b);li.appendChild(document.createTextNode(m[1]+' '));var a=document.createElement('a');a.href=m[2];a.textContent='להסבר';li.appendChild(a);ul.appendChild(li);});
      out.appendChild(ul);var p2=document.createElement('p');var a2=document.createElement('a');a2.href='contact.html';a2.className='btn btn-primary btn-sm';a2.textContent=picked.length>=3?'שלושה נושאים או יותר: בקשו הצעה לליווי שוטף':'לבדיקה מקצועית של הנושאים';p2.appendChild(a2);out.appendChild(p2);}
    out.focus();});}
  var cl=document.getElementById('audit-cl');
  if(cl){var boxes=cl.querySelectorAll('input[type=checkbox]'),cnt=document.getElementById('cl-count');
    function upd(){var c=0;boxes.forEach(function(b){if(b.checked){c++;}});cnt.textContent='סומנו '+c+' מתוך '+boxes.length;try{localStorage.setItem('bess_cl',JSON.stringify([].map.call(boxes,function(b){return b.checked;})));}catch(e){}}
    try{var s=JSON.parse(localStorage.getItem('bess_cl')||'[]');boxes.forEach(function(b,i){b.checked=!!s[i];});}catch(e){}
    cl.addEventListener('change',upd);cl.addEventListener('reset',function(){setTimeout(upd,0);});upd();}
  document.querySelectorAll('.js-print').forEach(function(b){b.addEventListener('click',function(){window.print();});});
})();
