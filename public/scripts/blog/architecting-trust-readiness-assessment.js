(function(){
  var form = document.getElementById('assessForm');
  var btn = document.getElementById('calcBtn');
  var warn = document.getElementById('warnMsg');
  var result = document.getElementById('result');
  if(!form || !btn){ return; }

  form.addEventListener('change', function(e){
    var card = e.target && e.target.closest ? e.target.closest('.qcard') : null;
    if(card){ card.classList.remove('missing'); }
  });

  var contKeys = ['c1','c2','c3','c4','c5','c6','c7'];
  var labels = {
    c1:'Least data (what it can see)',
    c2:'Least privilege (what it can do)',
    c3:'Isolating untrusted input',
    c4:'Human-in-the-loop on irreversible actions',
    c5:'Guardrails / filters',
    c6:'Monitoring and logging',
    c7:'Continuous measurement'
  };
  var priority = ['c1','c2','c4','c3','c6','c7','c5'];

  function val(name){
    var el = form.querySelector('input[name="'+name+'"]:checked');
    return el ? el.value : null;
  }

  function dropOne(band){
    if(band==='green') return 'teal';
    if(band==='teal') return 'amber';
    return band;
  }

  btn.addEventListener('click', function(){
    var required = ['e1','e2','e3','c1','c2','c3','c4','c5','c6','c7','g1','g2','g3'];
    var cards = form.querySelectorAll('.qcard');
    for(var c=0;c<cards.length;c++){ cards[c].classList.remove('missing'); }
    var missing = [];
    required.forEach(function(name){
      if(val(name)===null){
        missing.push(name);
        var inp = form.querySelector('input[name="'+name+'"]');
        var card = inp && inp.closest ? inp.closest('.qcard') : null;
        if(card){ card.classList.add('missing'); }
      }
    });
    if(missing.length){
      warn.style.display='block';
      var firstInp = form.querySelector('input[name="'+missing[0]+'"]');
      var firstCard = firstInp && firstInp.closest ? firstInp.closest('.qcard') : null;
      if(firstCard){ firstCard.scrollIntoView({behavior:'smooth', block:'center'}); }
      return;
    }
    warn.style.display='none';

    var exposure = (+val('e1')) + (+val('e2')) + (+val('e3'));
    var cont = 0;
    contKeys.forEach(function(k){ cont += (+val(k)); });
    var contMax = 14;
    var pct = cont / contMax;

    var g1 = val('g1'), g2 = val('g2'), g3 = val('g3');

    var t;
    if(exposure>=3) t=[0.85,0.65,0.40];
    else if(exposure===2) t=[0.70,0.50,0.30];
    else t=[0.55,0.40,0.25];

    var band;
    if(pct>=t[0]) band='green';
    else if(pct>=t[1]) band='teal';
    else if(pct>=t[2]) band='amber';
    else band='red';

    if(exposure>=3 && pct<0.30) band='red';
    if(g1==='0' && (band==='green'||band==='teal')) band='amber';
    if(g2==='0') band=dropOne(band);

    var bandData = {
      green:{cls:'green', title:'Strong readiness', blurb:'Your containment layers are broadly in line with this system’s exposure.'},
      teal:{cls:'teal', title:'Solid readiness', blurb:'Containment is largely in place, with some gaps relative to this system’s exposure.'},
      amber:{cls:'amber', title:'Limited readiness', blurb:'There are meaningful gaps between this system’s exposure and the containment in place.'},
      red:{cls:'red', title:'Low readiness', blurb:'This system’s exposure is high relative to the containment layers in place.'}
    };
    var b = bandData[band];

    document.getElementById('resultBand').className = 'band '+b.cls;
    document.getElementById('bandTitle').textContent = b.title;
    document.getElementById('bandBlurb').textContent = b.blurb;

    var expText;
    if(exposure>=3) expText = 'This system has all three legs of the lethal trifecta: it can see private data, read untrusted content, and act outward. That combination is what researchers call breach-capable.';
    else if(exposure===2) expText = 'This system has two of the three trifecta legs.';
    else if(exposure===1) expText = 'This system has one of the three trifecta legs, so its inherent exposure is lower.';
    else expText = 'As answered, this system has none of the trifecta legs, so its inherent exposure is low.';
    document.getElementById('exposureLine').textContent = expText;

    var pctRounded = Math.round(pct*100);
    document.getElementById('contPctLabel').textContent = pctRounded + '%';
    var bar = document.getElementById('contBar');
    var barColors = {green:'#2f7d54', teal:'#3E8B8F', amber:'#9A6B22', red:'#8C3A2B'};
    bar.style.background = barColors[band];
    bar.style.width = '0%';
    setTimeout(function(){ bar.style.width = pctRounded + '%'; }, 60);

    var recs = [];
    priority.forEach(function(k){
      var v = val(k);
      if(v==='0') recs.push(labels[k] + ': missing or unsure.');
      else if(v==='1') recs.push(labels[k] + ': partial.');
    });
    if(g1==='0') recs.push('Named owner for AI risk: not in place.');
    if(g2==='0') recs.push('Data and action policy, and incident plan: not in place.');
    if(g3==='0') recs.push('Vendor accountability in contracts: not in place.');
    if(recs.length===0) recs.push('No layers scored as a gap. Re-run this whenever the system changes.');
    recs = recs.slice(0,8);

    var ul = document.getElementById('recsList');
    ul.innerHTML='';
    recs.forEach(function(r){ var li=document.createElement('li'); li.textContent=r; ul.appendChild(li); });

    var offers = {
      green:'<b>Recommended next step:</b> a high score is a reason to verify, not to skip review. Have a qualified security professional confirm it before you rely on this system.',
      teal:'<b>Recommended next step:</b> review the gaps above with a qualified security professional before you rely on this system.',
      amber:'<b>Recommended next step:</b> work through the gaps above with a qualified security professional before relying on this system.',
      red:'<b>Recommended next step:</b> have a qualified security professional review this before it connects to sensitive systems or goes live.'
    };
    document.getElementById('offerLine').innerHTML = offers[band];

    result.style.display='block';
    result.scrollIntoView({behavior:'smooth', block:'start'});
  });
})();
