// All experiments run locally. The search model uses a small, inspectable concept vocabulary.
export function initLab(host, t, projects) {
  const modes = [t('Semantic search','بحث دلالي'),t('Digit recognition','قراءة الأرقام'),t('Regression','الانحدار')];
  host.innerHTML = '<div class="sectionhead"><h2>'+t('AI Playground','مختبر الذكاء الاصطناعي')+'<span>.</span></h2><small>'+t('On this device · No uploads','على جهازك · دون رفع بيانات')+'</small></div><div class="switches">'+modes.map((m,i)=>'<button aria-pressed="'+(i===0)+'">'+m+'</button>').join('')+'</div><section class="experiment"></section>';
  const box = host.querySelector('.experiment');
  const choices = host.querySelectorAll('button');
  const panel = (title,body,html) => {
    box.innerHTML='<div><h3>'+title+'</h3><p>'+body+'</p></div><div class="demo">'+html+'</div>';
    return box.querySelector('.demo');
  };
  const search = () => {
    const queries = [t('Employee rights','حقوق الموظف'),t('Clean a spreadsheet','تنظيف جدول بيانات'),t('Analyse security logs','تحليل سجلات أمنية')];
    const vocab = [
      'law legal rights lawyer laws employee employment work labour labor jordan قانون لوز عمل حقوق موظف عمال تشريعات اردن',
      'security log logs alert alerts incident investigation cyber threat soc attack امن سيبراني سجل سجلات تنبيه هجوم تحقيق',
      'excel data spreadsheet spreadsheets chart charts analytics csv rows clean dashboard table analysis بيانات جدول جداول بصيرة اكسل رسم تحليل تنظيف',
      'video motion camera footage violence vision image surveillance classifier فيديو حركة عنف كاميرا رؤية صورة',
      'pharmacy prescription drug pharmacist medication medicine ocr دواء صيدلية وصفة صيدلي ادوية صيدلة',
      'cv resume job career interview graduate profile student سيرة ذاتية وظيفة خريج طالب مقابلة',
      'price car cars estimate regression used vehicle prediction سيارة سيارات سعر اسعار تكلفة توقع انحدار',
      'retrieval source sources rag citation evidence search بحث دليل ادلة مصدر مصادر استرجاع',
      'arabic jordanian عربي عربية اردني',
      'ai machine learning model classification تعلم نموذج تصنيف ذكاء'
    ];
    const codes = [[0,7,8],[1,7],[2,8],[3,9],[4,7],[5],[6,9]];
    const clean = s => s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[ً-ْ]/g,'').split(/[^a-z0-9ء-ي]+/).map(w=>w.replace(/^(وال|ال)/,'')).filter(Boolean);
    const demo=panel(t('Find the right project','اعثر على المشروع المناسب'),t('Write a short question in Arabic or English. A small bilingual dictionary maps words to concepts. Cosine similarity ranks seven project vectors. Scores show overlap, not confidence.','اكتب سؤالاً قصيراً بالعربية أو الإنجليزية. يربط قاموس صغير الكلمات بمفاهيم، ثم يرتّب سبعة مشاريع باستخدام تشابه جيب التمام. الدرجات تقيس التقارب الدلالي ضمن القاموس.'),'<input dir="auto" maxlength="180"><div class="examples"></div><div class="results" aria-live="polite"></div>');
    const input=demo.querySelector('input'), results=demo.querySelector('.results');
    input.setAttribute('aria-label',t('Project search','البحث في المشاريع'));
    function run(){
      const terms=clean(input.value);
      const q=vocab.map(group=>clean(group).some(word=>terms.includes(word))?1:0);
      const norm=Math.hypot(...q);
      const hits=codes.map((cs,i)=>{
        const weights=cs.map((c,j)=>j===0?1:.55);
        return {i,score:cs.reduce((s,k,j)=>s+q[k]*weights[j],0)/(norm*Math.hypot(...weights))};
      }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
      results.innerHTML=hits.slice(0,3).map(({i,score})=>'<a href="'+projects[i].href+'"><b>'+projects[i].name+' ↗</b><span>'+score.toFixed(2)+'</span><i style="width:'+score*100+'%"></i></a>').join('') || t('Try one of the topics above.','جرّب موضوعاً من الأمثلة أعلاه.');
    }
    queries.forEach(q=>{const b=document.createElement('button'); b.textContent=q;b.onclick=()=>{input.value=q;run()};demo.querySelector('.examples').append(b)});
    input.oninput=run; input.value=queries[0];run();
  };
  let model;
  const vision=async()=>{
    const demo=panel(t('Can it read your handwriting?','هل يقرأ خطّك؟'),t('Draw one digit from 0 to 9. A logistic classifier trained on 1,437 UCI Digits samples ranks three guesses. It can misread unfamiliar styles.','ارسم رقماً واحداً من 0 إلى 9. يعرض نموذج انحدار لوجستي تدرّب على ١٤٣٧ مثالاً من مجموعة UCI Digits أقرب ثلاث قراءات. قد يخطئ مع أنماط الخط المختلفة.'),'<div class="drawing"><canvas width="240" height="240"></canvas><div class="results" aria-live="polite"></div></div><div class="examples"><button>'+t('Try a sample','جرّب مثالاً')+'</button><button>'+t('Clear','مسح')+'</button></div>');
    const pad=demo.querySelector('canvas'), ctx=pad.getContext('2d',{willReadFrequently:true}), results=demo.querySelector('.results');
    pad.setAttribute('aria-label',t('Draw a digit','ارسم رقماً'));
    const reset=()=>{ctx.clearRect(0,0,240,240);results.textContent=t('Draw here or try a sample.','ارسم هنا أو اختر مثالاً.')};
    try { model ||= await fetch(new URL('./digits.json', import.meta.url)).then(r=>r.json()); }
    catch { results.textContent=t('Could not load the model. Reopen this tab to retry.','تعذّر تحميل النموذج. اختر التجربة من جديد.');return; }
    reset();
    function rank(features) {
      const logits=model.w.map((w,k)=>w.reduce((s,v,j)=>s+v*features[j],model.b[k]));
      const probs=logits.map(v=>Math.exp(v-Math.max(...logits))),total=probs.reduce((s,v)=>s+v);
      results.innerHTML=probs.map((v,k)=>[k,v/total*100]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>'<div><b>'+k+'</b><span>'+v.toFixed(1)+'%</span><i style="width:'+v+'%"></i></div>').join('');
    }
    function predict(){
      const p=ctx.getImageData(0,0,240,240).data;
      let x0=240,x1=0,y0=240,y1=0;
      for(let i=3;i<p.length;i+=4)if(p[i]>10){const x=(i>>2)%240,y=Math.floor(i/960);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
      if(y1-y0<12){results.textContent=t('Add a longer stroke.','ارسم خطاً أطول.');return}
      const small=document.createElement('canvas');small.width=6;small.height=8;
      const s=small.getContext('2d');s.imageSmoothingQuality='high';
      const width=Math.max(x1-x0+1,(y1-y0)*.48);
      s.drawImage(pad,(x0+x1+1-width)/2,y0,width,y1-y0+1,0,0,6,8);
      rank(Array.from(s.getImageData(0,0,6,8).data).filter((_,i)=>i%4===3).map(n=>n/255));
    }
    let drawing=false, sample=2, shown=false;
    const xy=e=>{const r=pad.getBoundingClientRect();return [(e.clientX-r.left)*240/r.width,(e.clientY-r.top)*240/r.height]};
    pad.onpointerdown=e=>{if(shown)reset();shown=false;drawing=true;pad.setPointerCapture(e.pointerId);ctx.beginPath();ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=21;ctx.strokeStyle='#fff';ctx.moveTo(...xy(e))};
    pad.onpointermove=e=>{if(drawing){ctx.lineTo(...xy(e));ctx.stroke()}};
    pad.onpointerup=pad.onpointercancel=()=>{if(drawing)predict();drawing=false};
    const [example,clear]=demo.querySelectorAll('button');
    clear.onclick=reset;
    example.onclick=()=>{reset();shown=true;sample=(sample+1)%10;const a=model.samples[sample];a.forEach((v,i)=>{ctx.fillStyle='rgba(255,255,255,'+v/255+')';ctx.fillRect(30+i%6*30,Math.floor(i/6)*30,30,30)});rank(a.map(v=>v/255))};
  };
  const regression=()=>{
    const demo=panel(t('How long will the trip take?','كم ستستغرق الرحلة؟'),t('Move the distance slider or change traffic. Each line is fitted by least squares to eight synthetic journeys. The dots represent the training examples.','غيّر المسافة أو حالة السير. يتعلّم النموذج خطاً بطريقة المربعات الصغرى من ثماني رحلات افتراضية لكل حالة. تمثّل النقاط أمثلة التدريب.'),'<output aria-live="polite"></output><svg viewBox="0 0 360 134" aria-hidden="true"></svg><label>'+t('Distance','المسافة')+' <bdi></bdi><input type="range" min="1" max="15" value="7"></label><div class="examples"><button>'+t('Light traffic','سير خفيف')+'</button><button>'+t('Heavy traffic','ازدحام')+'</button></div>');
    const range=demo.querySelector('input'), choices=demo.querySelectorAll('button');
    let heavy=0;
    function fit(){
      const x=[1,3,5,7,9,11,13,15],y=heavy?[7,13,19,31,32,44,49,60]:[4,9,11,18,19,23,30,31];
      const avg=y.reduce((a,b)=>a+b)/8;
      const m=x.reduce((v,a,i)=>v+(a-8)*(y[i]-avg),0)/x.reduce((s,v)=>s+(v-8)**2,0);
      const predict=d=>avg+(d-8)*m, px=d=>12+22*d, py=v=>125-v*1.85;
      const d=Number(range.value);
      demo.querySelector('output').textContent=predict(d).toFixed(1)+t(' minutes',' دقيقة');
      demo.querySelector('bdi').textContent=d+t(' km',' كم');
      demo.querySelector('svg').innerHTML='<path d="M12 5V125H350" fill="none" stroke="var(--grid)"/><path d="M12 '+py(predict(0))+'L342 '+py(predict(15))+'" stroke="var(--blue)" stroke-width="2"/>'+x.map((v,i)=>'<circle cx="'+px(v)+'" cy="'+py(y[i])+'" r="4" fill="var(--soft)"/>').join('')+'<circle cx="'+px(d)+'" cy="'+py(predict(d))+'" r="7" stroke="var(--paper)" stroke-width="2" fill="var(--blue)"/>';
      choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===heavy)));
    }
    choices.forEach((b,i)=>b.onclick=()=>{heavy=i;fit()});range.oninput=fit;fit();
  };
  choices.forEach((b,i)=>b.onclick=()=>{choices.forEach(n=>n.setAttribute('aria-pressed',String(b===n)));[search,vision,regression][i]()});
  search();
}
