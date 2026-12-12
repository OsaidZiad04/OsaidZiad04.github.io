import {initLab} from './lab.js';
const $ = id => document.getElementById(id);
const url = new URL(location.href);
const ar = url.searchParams.get('lang')==='ar';
const t = (en,arabic) => ar?arabic:en;
const home = !!$('projects');
const root = home?'':'../';
const local = path => {
  const next=new URL(root+path,location.href);
  if(ar) next.searchParams.set('lang','ar');
  return next.href;
};
const technologies = {"python": "Python", "javascript": "JavaScript", "java": "Java", "sql": "SQL", "pytorch": "PyTorch", "tensorflow": "TensorFlow", "scikitlearn": "scikit-learn", "opencv": "OpenCV", "huggingface": "Hugging Face", "llm": "LLMs", "rag": "RAG", "agents": "AI Agents", "pandas": "Pandas", "numpy": "NumPy", "matplotlib": "Matplotlib", "jupyter": "Jupyter", "fastapi": "FastAPI", "flask": "Flask", "rest": "REST APIs", "docker": "Docker", "postgresql": "PostgreSQL", "mongodb": "MongoDB", "neo4j": "Neo4j", "weaviate": "Weaviate", "git": "Git", "github": "GitHub", "vscode": "VS Code", "typescript": "TypeScript", "react": "React", "nextjs": "Next.js", "html5": "HTML5", "css3": "CSS3"};
const git='https://github.com/OsaidZiad04/';
const samples=[
 ['Lawz AI JO','projects/lawz-ai-jo.html','nextjs fastapi weaviate neo4j rag llm rest python','Team lead · Interface and evaluation','قائد الفريق · الواجهة والتقييم','images/projects/lawz-ai-jo/lawz-legal-assistant.jpeg'],
 ['SOC Copilot','projects/soc-copilot.html','python fastapi postgresql sql docker rag llm rest','Retrieval pipeline and API development','تطوير الاسترجاع وواجهة البرمجة'],
 ['Baseera','https://baseera-analytics.osaidziad84.chatgpt.site/','typescript react','Creator · Arabic analytics workspace','المطوّر · مساحة تحليل عربية'],
 ['SentinelAI','projects/sentinel-ai.html','python tensorflow flask','Video classification · 97.17% test accuracy','تصنيف الفيديو · دقة اختبار ٩٧٫١٧٪','images/projects/sentinel-ai/sentinel-benchmark-results.png'],
 ['PharmaGuard AI','projects/pharmaguard-ai.html','python nextjs fastapi rag','Prototype · 46 retrieval cases','نموذج تجريبي · ٤٦ حالة استرجاع','images/projects/pharmaguard-ai/pharmaguard-hero.png'],
 ['AI CV Copilot',git+'ai-cv-copilot','typescript nextjs react llm','Creator · Seven-step CV interview','المطوّر · مقابلة من سبع خطوات'],
 ['Car Price Predictor','projects/car-price-predictor.html','python pandas scikitlearn jupyter','Model development · 400K+ listings','تطوير النموذج · أكثر من ٤٠٠ ألف إعلان']
].map(([name,path,keys,en,arabic,img])=>({name,href:path.startsWith('https:')?path:local(path),keys:keys.split(' '),blurb:t(en,arabic),img}));
const icon = key => '<svg aria-hidden="true" viewBox="0 0 128 128"><use href="'+root+'assets/v2/icons.svg#tech-'+key+'" width="128" height="128"/></svg>';
const groups = [
 ['Programming','البرمجة','Writing programs and querying records.','كتابة البرامج والاستعلام عن السجلات.'],
 ['Machine learning','تعلّم الآلة','Training models and working with images.','تدريب النماذج ومعالجة الصور.'],
 ['Generative AI','الذكاء التوليدي','Finding sources and generating grounded answers.','البحث في المصادر وصياغة إجابات مدعومة بالأدلة.'],
 ['Data science','علم البيانات','Cleaning data, analysing patterns and charting results.','تنظيف البيانات وتحليل الأنماط ورسم النتائج.'],
 ['Backend','الخدمات الخلفية','Serving models and connecting applications.','تشغيل النماذج وربط التطبيقات.'],
 ['Data & retrieval','البيانات والاسترجاع','Storing, connecting and retrieving records.','تخزين السجلات وربطها واسترجاعها.'],
 ['Development','التطوير','Editing, versioning and sharing code.','تحرير الشيفرة وإدارة نسخها ومشاركتها.'],
 ['Frontend','الواجهات','Building interfaces for people to use.','بناء واجهات تفاعلية للمستخدمين.']
];
const techKeys=Object.keys(technologies);
const aboutTech=key=>groups[Math.floor(techKeys.indexOf(key)/4)];
const themeButton=$('theme');
$('lang').onclick=()=>{
  if(ar)url.searchParams.delete('lang');else url.searchParams.set('lang','ar');
  url.hash=location.hash;
  location.assign(url);
};
if(ar){
  document.documentElement.lang='ar';document.documentElement.dir='rtl';
  const dict={...window.ozArabic,'AI Lab':'المختبر','Search':'بحث','Rotate 3D':'تدوير 3D'};
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node=walker.currentNode;
    if(node.parentElement.closest('script,style,svg,.cover'))continue;
    const key=node.data.trim();
    if(Object.hasOwn(dict,key))node.data=node.data.replace(key,dict[key]);
  }
  for(const attr of ['alt','aria-label']){
    for(const el of document.querySelectorAll('['+attr+']')){
      const key=el.getAttribute(attr);
      if(Object.hasOwn(dict,key))el.setAttribute(attr,dict[key]);
    }
  }
  $('lang').textContent='EN';$('lang').lang='en';$('lang').setAttribute('aria-label','English');
  document.title=home?'أُسيد زياد الحوامدة | مهندس ذكاء اصطناعي ومدرّب':document.querySelector('h1').innerText+' | أُسيد زياد الحوامدة';
  for(const link of document.links){
    if(link.origin===location.origin && !link.hasAttribute('download')&&!link.hasAttribute('data-expand')&&!link.getAttribute('href').startsWith('#')){
      const path=new URL(link.href);path.searchParams.set('lang','ar');link.href=path;
    }
  }
}

const toolRoles={
  python:['Data preparation, training and inference.','تجهيز البيانات وتدريب النماذج وتشغيلها.'],
  java:['Object-oriented programming and data structures.','البرمجة كائنية التوجّه وهياكل البيانات.'],
  javascript:['Browser interactions and local AI demonstrations.','التفاعل في المتصفح وتجارب الذكاء الاصطناعي المحلية.'],
  sql:['Filtering, joining and aggregating table records.','تصفية السجلات وربط الجداول وتجميع النتائج.'],
  pytorch:['Designing neural networks and training loops.','تصميم الشبكات العصبية وحلقات التدريب.'],
  tensorflow:['Training and running deep learning models.','تدريب نماذج التعلّم العميق وتشغيلها.'],
  scikitlearn:['Preprocessing features, fitting models and evaluating predictions.','تهيئة الخصائص وتدريب النماذج وتقييم التنبؤات.'],
  opencv:['Extracting video frames and processing images.','استخراج إطارات الفيديو ومعالجة الصور.'],
  huggingface:['Exploring pretrained models and tokenizers.','استكشاف النماذج المدرّبة مسبقاً وأدوات تجزئة النصوص.'],
  llm:['Generating explanations and drafts from context.','توليد الشروحات والمسودات من السياق.'],
  rag:['Retrieving evidence before drafting an answer.','استرجاع الأدلة قبل صياغة الإجابة.'],
  agents:['Coordinating tools and steps to complete a task.','تنسيق الأدوات والخطوات لإتمام مهمة.'],
  pandas:['Cleaning tables and analysing records.','تنظيف الجداول وتحليل السجلات.'],
  numpy:['Vector operations and numerical arrays.','عمليات المتجهات والمصفوفات العددية.'],
  matplotlib:['Plotting distributions and comparing results.','رسم التوزيعات ومقارنة النتائج.'],
  jupyter:['Testing ideas in reproducible notebooks.','اختبار الأفكار في دفاتر تجارب قابلة لإعادة التشغيل.'],
  fastapi:['Exposing retrieval and model services through typed endpoints.','ربط النماذج وخدمات الاسترجاع بالتطبيق من خلال واجهات برمجية.'],
  flask:['Building lightweight web interfaces for model predictions.','تطوير واجهات ويب خفيفة لعرض التنبؤات.'],
  rest:['Connecting clients and backend services over HTTP.','ربط الواجهات بالخدمات الخلفية عبر HTTP.'],
  docker:['Packaging applications and dependencies in containers.','تجميع التطبيقات واعتمادياتها في حاويات.'],
  postgresql:['Storing structured records and vectors with pgvector.','تخزين السجلات والمتجهات باستخدام امتداد pgvector.'],
  mongodb:['Working with document-oriented data.','التعامل مع البيانات المخزنة كمستندات.'],
  neo4j:['Modelling connections between entities in a graph.','نمذجة العلاقات بين الكيانات في رسم بياني.'],
  weaviate:['Searching indexed passages by vector similarity.','البحث في المقاطع المفهرسة بتشابه المتجهات.'],
  git:['Tracking changes and comparing revisions.','تتبّع التعديلات ومقارنة الإصدارات.'],
  github:['Sharing repositories and automating checks.','مشاركة المستودعات وأتمتة الفحوص.'],
  vscode:['Editing and debugging applications.','تحرير التطبيقات وتنقيح الأخطاء.'],
  typescript:['Defining types for application data and components.','تحديد أنواع البيانات ومكوّنات التطبيق.'],
  react:['Creating reusable components and managing interface state.','بناء مكوّنات قابلة لإعادة الاستخدام وإدارة حالة الواجهة.'],
  nextjs:['Connecting React pages to server-side logic.','ربط صفحات React بمنطق الخادم.'],
  html5:['Structuring accessible web pages.','تنظيم صفحات الويب وعناصرها الدلالية.'],
  css3:['Responsive layouts, colour themes and motion.','تنسيق الشاشات المختلفة والألوان والحركة.']
};

function initSkills() {
  const section=$('skills');
  section.className='feature';
  section.innerHTML='<div class="eyebrow">'+t('Engineering','الهندسة')+'</div><h2>'+t('Toolkit','أدواتي')+'<span>.</span></h2><p>'+t('Choose a tool to see its role and related work.','اختر أداة لتعرف دورها وتستعرض الأعمال المرتبطة بها.')+'</p><div class="toolgrid"></div><div id="toolinfo" aria-live="polite"></div>';
  const host=section.querySelector('.toolgrid');
  let pinned='fastapi';
  function draw(key){
    const block=aboutTech(key);
    const examples=samples.filter(project=>project.keys.includes(key));
    if(['scikitlearn','numpy','python'].includes(key))examples.push({name:t('Digit recognition','قراءة الأرقام'),href:local('?demo=digits#lab')});
    if(['git','github','css3','html5','javascript'].includes(key))examples.push({name:t('This portfolio','هذا الموقع'),href:git+'OsaidZiad04.github.io'});
    $('toolinfo').innerHTML='<div><b>'+technologies[key]+' · '+t(...block)+'</b><p>'+t(...toolRoles[key])+'</p></div><div>'+examples.map(p=>'<a class="link" href="'+p.href+'">'+p.name+' ↗</a>').join('')+'</div>';
    for(const b of host.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.key===key));
  }
  for(let i=0;i<groups.length;i++){
    const list=document.createElement('div');
    list.innerHTML='<b>'+t(...groups[i])+'</b>';
    for(const key of techKeys.slice(i*4,i*4+4)){
      const b=document.createElement('button');
      b.dataset.key=key;b.innerHTML=icon(key)+'<span>'+technologies[key]+'</span>';
      b.onclick=()=>{
        pinned=key;draw(key);
        if(matchMedia('(max-width:1050px)').matches) $('toolinfo').scrollIntoView({block:'nearest'});
      };
      b.onpointerenter=e=>{if(e.pointerType==='mouse' && matchMedia('(min-width:1051px) and (hover:hover)').matches)draw(key)};
      b.onfocus=()=>draw(key);
      list.append(b);
    }
    host.append(list);
  }
  host.onpointerleave=()=>draw(pinned);
  const chosen=techKeys.includes(url.searchParams.get('tool'))?url.searchParams.get('tool'):pinned;
  pinned=chosen;draw(chosen);
}
function initProjects(){
  const articles=document.querySelectorAll('.grid article');
  articles.forEach((el,i)=>{
    const project=samples[i],cover=el.querySelector('.cover');
    if(project.img)cover.insertAdjacentHTML('beforeend','<img loading="lazy" class="revealshot" alt="" src="assets/'+project.img+'">');
    const details=document.createElement('div');details.className='cardinfo';
    details.innerHTML='<span>'+project.blurb+'</span><div>'+project.keys.slice(0,4).map(key=>'<a href="'+local('?tool='+key+'#skills')+'" title="'+technologies[key]+'" aria-label="'+technologies[key]+'">'+icon(key)+'</a>').join('')+'</div>';
    el.querySelector('p').after(details);
  });
  // Make the remaining applications available with a tap as well as a hover.
  const rows=document.querySelectorAll('.other a.row');
  for(const [i,k] of [5,4,6].entries()){
    const row=rows[i]; if(!row)continue;
    const p=samples[k], detail=document.createElement('details');
    detail.className='extra';
    const summary=document.createElement('summary');summary.className='row';
    summary.innerHTML=row.innerHTML.replace('class="icon up"','class="icon down"');
    detail.append(summary);
    const extra=document.createElement('div');extra.className='extra-body';
    const link=k===5?'https://ai-cv-copilot.vercel.app/':p.href;
    extra.innerHTML='<img loading="lazy" src="'+(p.img?'assets/'+p.img:k===5?'assets/v2/cv.svg':'assets/studio/car-price-predictor.svg')+'" alt="'+p.name+'"><div><b>'+p.blurb+'</b><p>'+p.keys.map(k=>technologies[k]).join(' · ')+'</p><a class="link" href="'+link+'">'+(k===5?t('Open app','جرّب التطبيق'):t('Case study','دراسة المشروع'))+' ↗</a>'+(k===5?'<a class="link" href="'+p.href+'">'+t('Code','الكود')+' ↗</a>':'')+'</div>';
    detail.append(extra);row.replaceWith(detail);
  }
}
function approach(){
  const a=$('approach');
  a.className='feature';
  const lanes=[
    ['Data','البيانات','Start with a question and check the source data.','أبدأ بسؤال وأتحقق من مصدر البيانات.'],
    ['Model','النموذج','Try retrieval, computer vision or a predictive model.','أختبر الاسترجاع أو الرؤية الحاسوبية أو نموذجاً تنبؤياً.'],
    ['API','الخدمة','Connect the model to the application.','أربط النموذج بالتطبيق.'],
    ['Evaluate','التقييم','Measure failures as well as successful cases.','أقيس مواضع الإخفاق إلى جانب حالات النجاح.'],
    ['Review','المراجعة','Show the evidence and let the user decide.','أعرض الأدلة وأترك القرار للمستخدم.']
  ];
  a.innerHTML='<h2>'+t('How I build','كيف أبني مشاريعي')+'<span>.</span></h2><ol class="pipeline">'+lanes.map(([en,arabic,desc,info],i)=>'<li>'+icon(['sql','rag','fastapi','matplotlib','agents'][i])+'<b>'+t(en,arabic)+'</b><p>'+t(desc,info)+'</p></li>').join('')+'</ol>';
  $('awards').insertAdjacentHTML('beforebegin','<div class="medals">'+[
    ['3rd','الثالث','IEEE Jordan'],['2nd','الثاني','Irada Tech'],['JO','الأردن',t('Youth AI Forum','منتدى الشباب')],['20+','+٢٠',t('Workshops','ورشة')]
  ].map(([n,v,s])=>'<div><strong>'+t(n,v)+'</strong>'+s+'</div>').join('')+'</div>');
}
function timeline(){
  const events=[
    ['2025','Youth AI Forum','منتدى الشباب','I represented Jordan in Egypt with research on how to classify network traffic across 1.1 million records.','مثّلت الأردن في مصر ببحث لتصنيف حركة الشبكة شمل أكثر من ١٫١ مليون سجل.'],
    ['2025','Data Storm','فريق Data Storm','Our team finished third overall at IEEE Jordan and won the sentiment analysis challenge.','حققنا المركز الثالث في هاكاثون IEEE الأردن وفزنا بتحدي تحليل المشاعر.','assets/ModelingHackathone1.jpg'],
    ['2026','AI.SPIRE','زمالة AI.SPIRE','During six months of engineering practice I compared retrieval methods and learned to test which passages a model actually uses.','على مدار ستة أشهر قارنت طرق استرجاع النصوص وتعلّمت اختبار المقاطع التي يعتمد عليها النموذج فعلاً.'],
    ['2026','Graduation','التخرّج','I graduated from Tafila Technical University. My part in SOC Copilot connected retrieval to the application API.','تخرّجت من جامعة الطفيلة التقنية. ربطت في مشروع التخرّج استرجاع الأدلة بخدمات تطبيق SOC Copilot.','assets/studio/soc-copilot.svg'],
    ['2026','Lawz AI JO','قيادة فريق لوز','I led the capstone team and built an interface for checking each Arabic explanation against its sources.','قدت فريق المشروع الختامي وطوّرت واجهة تتيح التحقق من الشرح العربي بالعودة إلى مصادره.','assets/images/projects/lawz-ai-jo/lawz-home.jpeg'],
    ['2026','Building tools','تطوير الأدوات','Baseera and AI CV Copilot grew from questions about cleaning spreadsheets and writing a first CV.','تطوّرت بصيرة وAI CV Copilot من أسئلة عملية حول تنظيف الجداول وكتابة أول سيرة ذاتية.','assets/studio/baseera.svg'],
    ['2026','Teaching','التدريب','In more than 20 workshops, learners explored AI through their own charts, games and projects.','في أكثر من عشرين ورشة استكشف المشاركون الذكاء الاصطناعي عبر رسوم بيانية وألعاب ومشاريع صنعوها بأنفسهم.','assets/workshop5.jpg']
  ];
  const s=$('journey');s.className='feature';
  s.innerHTML='<h2>'+t('My journey','محطّات من رحلتي')+'<span>.</span></h2><div class="timeline"><div></div><article aria-live="polite"></article></div>';
  const list=s.querySelector('.timeline > div');
  function choose(i){
    const [year,en,arabic,body,translation,img]=events[i];
    s.querySelector('article').innerHTML=(img?'<img alt="'+t(en,arabic)+'" src="'+img+'">':'<div class="year">'+year+'</div>')+'<h3>'+t(en,arabic)+'</h3><p>'+t(body,translation)+'</p>';
    Array.from(list.children).forEach((b,index)=>b.setAttribute('aria-pressed',String(i===index)));
  }
  events.forEach(([year,en,arabic],i)=>{
    const b=document.createElement('button');b.innerHTML='<small>'+year+'</small>'+t(en,arabic);
    b.onclick=()=>choose(i);list.append(b);
  });
  choose(1);
}
function commands(){
  const popup=document.createElement('dialog');
  popup.className='commands';
  popup.setAttribute('aria-label',t('Quick navigation','التنقّل السريع'));
  popup.innerHTML='<div><input type="search" dir="auto" autocomplete="off"><button aria-label="'+t('Close','إغلاق')+'">×</button></div><section></section>';
  document.body.append(popup);
  const field=popup.querySelector('input'), list=popup.querySelector('section');
  field.placeholder=t('Find a project, skill or page…','ابحث عن مشروع أو مهارة أو صفحة…');
  field.setAttribute('aria-label',field.placeholder);
  const actions=[
    ...[['Work','المشاريع','projects'],['AI Playground','المختبر','lab'],['Toolkit','الأدوات','skills'],['Training','التدريب','training'],['Journey','رحلتي','journey'],['About','عني','about'],['Contact','تواصل','contact']].map(([en,arabic,id])=>[t(en,arabic),local('#'+id),en+' '+arabic]),
    [t('Download CV','تحميل السيرة الذاتية'),()=>document.querySelector('.cv').click(),'resume cv'],
    [t('Switch theme','تبديل المظهر'),()=>themeButton.click(),'dark light theme مظلم فاتح'],
    [t('العربية','English'),()=>$('lang').click(),'language لغة'],
    ...samples.map((p,i)=>[p.name,p.href,p.keys.join(' ')+' '+['لوز قانون','أمن','بصيرة','رؤية','صيدلة','السيرة','سيارات'][i]]),
    ...techKeys.map(key=>[technologies[key],local('?tool='+key+'#skills'),key+' '+aboutTech(key).slice(0,2).join(' ')]),
    ['GitHub',git,''],['LinkedIn','https://www.linkedin.com/in/osaid-z-alhawamdeh/','']
  ];
  let selected=0;
  function filter(){
    list.replaceChildren();selected=0;
    const q=field.value.toLowerCase().trim();
    actions.filter(([name,,keywords])=>(name+' '+keywords).toLowerCase().includes(q))
      .sort((a,b)=>Number(b[0].toLowerCase()===q)-Number(a[0].toLowerCase()===q)).forEach(([name,action])=>{
      const b=document.createElement('button');b.textContent=name;
      b.onclick=()=>{
        popup.close();
        if(typeof action==='function'){action();return}
        const next=new URL(action);
        if(home && next.hash==='#skills' && next.searchParams.has('tool')){
          const key=next.searchParams.get('tool');
          document.querySelector('button[data-key="'+key+'"]').click();
          $('toolinfo').scrollIntoView({block:'center'});
          history.replaceState(null,'',next);
        }else location.assign(next);
      };
      list.append(b);
    });
    if(!list.children.length)list.textContent=t('No matches','لا توجد نتائج');
    list.firstElementChild?.classList.add('chosen');list.scrollTop=0;
  }
  popup.querySelector('button').onclick=()=>popup.close();
  function open(){field.value='';filter();popup.showModal();field.focus()}
  $('searchBtn').onclick=open;
  document.addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.code==='KeyK'){
      e.preventDefault();
      if(popup.open)popup.close();else if(!document.querySelector('dialog[open]'))open();
    }
  });
  field.oninput=filter;
  field.onkeydown=e=>{
    const n=list.children.length;if(!n)return;
    if(e.key==='Enter'){e.preventDefault();list.children[selected].click()}
    if(e.key==='ArrowUp'||e.key==='ArrowDown'){
      e.preventDefault();list.children[selected].classList.remove('chosen');
      selected=(n+selected+(e.key==='ArrowDown'?1:-1))%n;
      const b=list.children[selected];b.classList.add('chosen');b.scrollIntoView({block:'nearest'});
    }
  };
}

commands();
if(home){
  initProjects();initSkills();timeline();approach();initLab($('lab'),t,samples);
  if(url.searchParams.get('demo')==='digits')$('lab').querySelectorAll('.switches button')[1].click();
  const rotate=$('rotate');
  rotate.onclick=async()=>{
    rotate.disabled=true;
    try{
      const {mount}=await import('./form.js');
      mount(document.querySelector('.field'),document.querySelector('.cycle'),rotate,Number($('form').dataset.current||0),t);
      rotate.disabled=false;
    }catch{
      document.querySelector('.field').classList.remove('interactive');
      rotate.textContent=t('3D unavailable','تعذّر عرض 3D');
    }
  };
  const section=location.hash.slice(1);
  if(section && $(section))requestAnimationFrame(()=>$(section).scrollIntoView({behavior:'instant'}));
}
