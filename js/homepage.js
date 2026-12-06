const body=document.body, btn=document.getElementById('langBtn');
  function setLang(ar){body.classList.toggle('ar',ar);document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';btn.textContent=ar?'English':'العربية';localStorage.setItem('portfolio-lang',ar?'ar':'en');if(typeof renderPortfolioProjects==='function')renderPortfolioProjects();if(typeof renderCaseStudies==='function')renderCaseStudies()}


  // Portfolio projects are stored as editable JSON and managed in Pages CMS.
  const projectGrid = document.getElementById('portfolioProjectGrid');
  let portfolioProjects = [];
  const projectIcons = {
    'ERP & Business Automation':'fa-building',
    'Healthcare':'fa-heart-pulse',
    'Mobile Applications':'fa-mobile-screen-button',
    'ERP & Integrations':'fa-plug',
    'Infrastructure & DevOps':'fa-server',
    'Security':'fa-shield-halved',
    'ERP & Reporting':'fa-chart-column'
  };
  function escapeHTML(value){
    return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  function safeProjectURL(value){
    const url=String(value||'').trim();
    if(!url)return '';
    if(/^https:\/\//i.test(url))return url;
    if(/^(?!\/\/)(?:\/?[a-z0-9._/-]+)(?:#[a-z0-9_-]+)?(?:\?[a-z0-9_=&%-]+)?$/i.test(url))return url;
    return '';
  }
  function renderPortfolioProjects(){
    if(!projectGrid)return;
    const isArabic=body.classList.contains('ar');
    if(!portfolioProjects.length){
      projectGrid.innerHTML='<p class="muted">Projects are temporarily unavailable. Please use the contact section to request the portfolio.</p>';
      return;
    }
    projectGrid.innerHTML=portfolioProjects.map(project=>{
      const title=isArabic?(project.titleAr||project.title):(project.title||'Project');
      const description=isArabic?(project.descriptionAr||project.description):(project.description||'');
      const label=isArabic?(project.linkLabelAr||project.linkLabel||'Details'):(project.linkLabel||'Details');
      const image=safeProjectURL(project.image);
      const link=safeProjectURL(project.link);
      const tags=Array.isArray(project.tags)?project.tags:[];
      const icon=projectIcons[project.category]||'fa-layer-group';
      const screenshots=Array.isArray(project.screenshots)?project.screenshots.filter(path=>safeProjectURL(path)): [];
      const cover=screenshots.length
        ? '<div class="project-gallery" data-project-gallery data-index="0" role="region" aria-label="'+escapeHTML(title)+' screenshots">'+
            '<div class="project-gallery-track">'+screenshots.map((path,i)=>'<div class="project-gallery-slide"><img src="'+escapeHTML(path)+'" alt="'+escapeHTML(title)+' screenshot '+(i+1)+' of '+screenshots.length+'" loading="'+(i===0?'eager':'lazy')+'" decoding="async"></div>').join('')+'</div>'+
            (screenshots.length>1?'<button type="button" class="project-gallery-nav project-gallery-prev" data-gallery-prev aria-label="Previous screenshot"><i class="fas fa-chevron-left" aria-hidden="true"></i></button><button type="button" class="project-gallery-nav project-gallery-next" data-gallery-next aria-label="Next screenshot"><i class="fas fa-chevron-right" aria-hidden="true"></i></button><div class="project-gallery-dots">'+screenshots.map((_,i)=>'<button type="button" class="project-gallery-dot '+(i===0?'active':'')+'" data-gallery-dot="'+i+'" aria-label="Show screenshot '+(i+1)+'" aria-pressed="'+(i===0?'true':'false')+'"></button>').join('')+'</div><span class="project-gallery-status" aria-live="polite">1 / '+screenshots.length+'</span>':'')+
          '</div>'
        : image
          ? '<img class="project-cover" src="'+escapeHTML(image)+'" alt="'+escapeHTML(title)+' project cover" loading="lazy" decoding="async">'
          : '<div class="project-art" aria-hidden="true"><span class="art-id">'+escapeHTML(project.category||'Selected work')+'</span><i class="fas '+escapeHTML(icon)+' art-icon"></i><span class="art-label">'+escapeHTML(project.techLine||project.category||'Software engineering')+'</span></div>';
      const linkMarkup=link
        ? '<a class="btn ghost mini" href="'+escapeHTML(link)+'"'+(/^https:\/\//i.test(link)?' target="_blank" rel="noopener noreferrer"':'')+'>'+escapeHTML(label)+' ↗</a>'
        : '';
      return '<article class="card project">'+cover+'<div class="project-body"><div class="project-category">'+escapeHTML(project.category||'Selected work')+'</div><h3>'+escapeHTML(title)+'</h3><p>'+escapeHTML(description)+'</p><div class="project-tags">'+tags.map(tag=>'<span class="chip">'+escapeHTML(tag)+'</span>').join('')+'</div><div class="project-links">'+linkMarkup+'</div></div></article>';
    }).join('');
  }
  // Independent carousel controls: each project keeps its own current screenshot.
  function setProjectGalleryIndex(gallery,index){
    if(!gallery)return;
    const track=gallery.querySelector('.project-gallery-track');
    const slides=gallery.querySelectorAll('.project-gallery-slide');
    const status=gallery.querySelector('.project-gallery-status');
    const dots=gallery.querySelectorAll('[data-gallery-dot]');
    if(!track||!slides.length)return;
    const nextIndex=(index+slides.length)%slides.length;
    gallery.dataset.index=String(nextIndex);
    track.style.transform='translateX(-'+(nextIndex*100)+'%)';
    if(status)status.textContent=(nextIndex+1)+' / '+slides.length;
    dots.forEach((dot,i)=>{const active=i===nextIndex;dot.classList.toggle('active',active);dot.setAttribute('aria-pressed',active?'true':'false')});
    const prev=gallery.querySelector('[data-gallery-prev]'),next=gallery.querySelector('[data-gallery-next]');
    if(prev)prev.disabled=slides.length<2;
    if(next)next.disabled=slides.length<2;
  }
  if(projectGrid){
    projectGrid.addEventListener('click',event=>{
      const control=event.target.closest('[data-gallery-prev],[data-gallery-next],[data-gallery-dot]');
      if(!control)return;
      event.preventDefault();
      event.stopPropagation();
      const gallery=control.closest('[data-project-gallery]');
      if(!gallery)return;
      const current=Number(gallery.dataset.index||0);
      if(control.hasAttribute('data-gallery-prev'))setProjectGalleryIndex(gallery,current-1);
      else if(control.hasAttribute('data-gallery-next'))setProjectGalleryIndex(gallery,current+1);
      else setProjectGalleryIndex(gallery,Number(control.dataset.galleryDot));
    });
    projectGrid.addEventListener('keydown',event=>{
      const gallery=event.target.closest('[data-project-gallery]');
      if(!gallery||!['ArrowLeft','ArrowRight'].includes(event.key))return;
      if(event.target.matches('button'))return;
      event.preventDefault();
      setProjectGalleryIndex(gallery,Number(gallery.dataset.index||0)+(event.key==='ArrowRight'?1:-1));
    });
    let touchStartX=0;
    projectGrid.addEventListener('touchstart',event=>{
      const gallery=event.target.closest('[data-project-gallery]');
      if(gallery)gallery.dataset.touchStartX=String(event.changedTouches[0].clientX);
    },{passive:true});
    projectGrid.addEventListener('touchend',event=>{
      const gallery=event.target.closest('[data-project-gallery]');
      if(!gallery)return;
      const start=Number(gallery.dataset.touchStartX||0),delta=event.changedTouches[0].clientX-start;
      if(Math.abs(delta)>45)setProjectGalleryIndex(gallery,Number(gallery.dataset.index||0)+(delta<0?1:-1));
      delete gallery.dataset.touchStartX;
    },{passive:true});
  }

  async function loadPortfolioProjects(){
    try{
      const response=await fetch('data/portfolio-projects.json',{cache:'no-cache'});
      if(!response.ok)throw new Error('Project content could not be loaded');
      const data=await response.json();
      if(!Array.isArray(data))throw new Error('Project content must be a list');
      portfolioProjects=data.filter(item=>item&&item.title&&item.description).sort((a,b)=>Number(Boolean(b.featured))-Number(Boolean(a.featured)));
      renderPortfolioProjects();
    }catch(error){
      if(projectGrid)projectGrid.innerHTML='<p class="muted">Selected projects could not load right now. Please check back soon.</p>';
      console.error('Portfolio content error:',error);
    }
  }
  loadPortfolioProjects();


  const caseStudyGrid=document.getElementById('caseStudyGrid');
  let portfolioCaseStudies=[];
  function renderCaseStudies(){
    if(!caseStudyGrid)return;
    const isArabic=body.classList.contains('ar');
    if(!portfolioCaseStudies.length){
      caseStudyGrid.innerHTML='<p class="muted">Case studies are temporarily unavailable.</p>';
      return;
    }
    caseStudyGrid.innerHTML=portfolioCaseStudies.map(item=>{
      const title=isArabic?(item.titleAr||item.title):(item.title||'Case study');
      const summary=isArabic?(item.summaryAr||item.summary):(item.summary||'');
      const outcome=isArabic?(item.outcomeAr||item.outcome):(item.outcome||'');
      const image=safeProjectURL(item.image);
      const link=safeProjectURL(item.link);
      const tags=Array.isArray(item.tags)?item.tags:[];
      const cover=image
        ? '<img class="case-study-cover" src="'+escapeHTML(image)+'" alt="'+escapeHTML(title)+' cover" loading="lazy" decoding="async">'
        : '<div class="case-study-art" aria-hidden="true"><span class="art-id">'+escapeHTML(item.category||'Case study')+'</span><i class="fas fa-diagram-project"></i><span class="art-label">'+escapeHTML(tags.slice(0,3).join(' · '))+'</span></div>';
      const details=(item.challenge||item.solution||outcome)
        ? '<details><summary>'+(isArabic?'التحدي والحل والنتيجة':'Challenge, solution & outcome')+'</summary>'+
          (item.challenge?'<p><strong>'+(isArabic?'التحدي:':'Challenge:')+'</strong> '+escapeHTML(item.challenge)+'</p>':'')+
          (item.solution?'<p><strong>'+(isArabic?'الحل:':'Solution:')+'</strong> '+escapeHTML(item.solution)+'</p>':'')+
          (outcome?'<p class="outcome"><strong>'+(isArabic?'النتيجة:':'Outcome:')+'</strong> '+escapeHTML(outcome)+'</p>':'')+'</details>'
        : '';
      const action=link?'<a class="btn ghost mini case-link" href="'+escapeHTML(link)+'"'+(/^https:\/\//i.test(link)?' target="_blank" rel="noopener noreferrer"':'')+'>'+(isArabic?'المشروع المرتبط ↗':'Related project ↗')+'</a>':'';
      return '<article class="card case-study-card">'+cover+'<div class="project-category">'+escapeHTML(item.category||'Case study')+'</div><h3>'+escapeHTML(title)+'</h3><p>'+escapeHTML(summary)+'</p><div class="project-tags">'+tags.map(tag=>'<span class="chip">'+escapeHTML(tag)+'</span>').join('')+'</div>'+details+action+'</article>';
    }).join('');
  }
  async function loadCaseStudies(){
    try{
      const response=await fetch('data/case-studies.json',{cache:'no-cache'});
      if(!response.ok)throw new Error('Case studies could not be loaded');
      const data=await response.json();
      if(!Array.isArray(data))throw new Error('Case studies must be a list');
      portfolioCaseStudies=data.filter(item=>item&&item.title&&item.summary);
      renderCaseStudies();
    }catch(error){
      if(caseStudyGrid)caseStudyGrid.innerHTML='<p class="muted">Case studies could not load right now.</p>';
      console.error('Case study content error:',error);
    }
  }
  loadCaseStudies();

  async function loadSiteSettings(){
    try{
      const response=await fetch('data/site-settings.json',{cache:'no-cache'});
      if(!response.ok)throw new Error('Site settings could not be loaded');
      const settings=await response.json();
      if(settings.title){document.title=String(settings.title);const ogTitle=document.querySelector('meta[property="og:title"]');if(ogTitle)ogTitle.content=String(settings.title)}
      if(settings.description){const description=document.querySelector('meta[name="description"]');if(description)description.content=String(settings.description);const ogDescription=document.querySelector('meta[property="og:description"]');if(ogDescription)ogDescription.content=String(settings.description)}
      if(settings.contactEmail){
        document.querySelectorAll('a[href^="mailto:"]').forEach(link=>{link.href='mailto:'+settings.contactEmail;if(link.textContent.includes('@'))link.textContent=settings.contactEmail});
        const form=document.querySelector('.contact-form');if(form)form.action='https://formsubmit.co/'+encodeURIComponent(settings.contactEmail);
      }
      if(settings.linkedin)document.querySelectorAll('a[href*="linkedin.com/in/"]').forEach(link=>{link.href=settings.linkedin});
      if(settings.github)document.querySelectorAll('a[href="https://github.com/3bdalla3adil"],a[href="https://github.com/3bdalla3adil/"]').forEach(link=>{link.href=settings.github});
    }catch(error){console.error('Site settings error:',error)}
  }
  loadSiteSettings();

  const clients = [
    {name:"CyberMeStudio",role:"Cybersecurity & Software Solutions",logo:"images/cybermestudio.png",icon:"fa-shield-halved",desc:"Delivered software development and technical solutions with a focus on reliable backend systems and cybersecurity-oriented engineering.",tags:["Python","Cybersecurity","Backend"]},
    {name:"Ingaz",role:"Business & Digital Solutions",logo:"images/ingaz.png",icon:"fa-rocket",desc:"Supported digital business solutions through custom software development, automation and technical implementation.",tags:["Odoo","Automation","Software"]},
    {name:"Maven Technology",role:"Odoo & ERP Development",icon:"fa-gears",desc:"Worked on Odoo development and ERP customization, helping translate business requirements into practical technical solutions.",tags:["Odoo","ERP","Python"]},
    {name:"NextMove Business Solutions",role:"ERP & Business Applications",icon:"fa-building",desc:"Delivered Odoo development, customization and upgrade work, including migration and business-process improvements.",tags:["Odoo","Migration","ERP"]}
  ];

  const certificates = [
    {title:"EarTechIT Internship ",org:"EarTech IT",img:"assets/img/eartechit.png"},
    {title:"TEOFL",org:"Coursera",img:"assets/img/teofl_cert.png"},
    {title:"Getting Started with Google Kubernetes Engine",org:"Coursera",img:"assets/img/gke_cert.png"},
    {title:"Getting Started with Google Cloud",org:"Coursera",img:"assets/img/get_start_google_cloud.png"},
    {title:"Introduction to Linux",org:"The Linux Foundation",img:"assets/img/lfs101.png"},
    {title:"Introduction to Kubernetes",org:"The Linux Foundation",img:"assets/img/lfs158.png"},
    {title:"Kubernetes Cloud Native Essentials",org:"The Linux Foundation",img:"assets/img/lfs250.png"},
    {title:"Linux Fundamentals",org:"Coursera",img:"assets/img/linux_cert.png"},
    {title:"Linux Cloud & DevOps",org:"Coursera",img:"assets/img/linux_cloud_and_devops_cert.png"},
    {title:"Managing Linux Systems",org:"Coursera",img:"assets/img/managing_linux_system_cert.png"},
    {title:"Securing Linux Systems",org:"Coursera",img:"assets/img/securing_linux_system_cert.png"},
    {title:"Linux Specialization",org:"Coursera",img:"assets/img/linux_specialization_cert.png"},
    {title:"Operating System Foundations",org:"Coursera",img:"assets/img/operating_system_foundation_cert.png"},
    {title:"Python Flask",org:"Coursera",img:"assets/img/python_flask_cert.png"},
    {title:"Backend Development",org:"Meta / Coursera",img:"assets/img/backend_cert.png"},
    {title:"Accounting",org:"Coursera",img:"assets/img/acc_cert.png"},
    {title:"AWS Solutions Architect",org:"Amazon Web Services",img:"assets/img/architecting_solution_on_aws_cert.png"},
    {title:"AWS Associate",org:"Amazon Web Services",img:"assets/img/aws_associate_cert.png"},
    {title:"AWS General Certificate",org:"Amazon Web Services",img:"assets/img/aws_cert.png"},
    {title:"AWS Specialization",org:"Amazon Web Services",img:"assets/img/aws_specialization_cert.png"},
    {title:"Brand Certificate",org:"Coursera",img:"assets/img/brand_cert.png"},
    {title:"Canva Design",org:"Canva",img:"assets/img/canva_cert.png"},
    {title:"CompTIA Project+",org:"CompTIA",img:"assets/img/comptia_project_cert.png"},
    {title:"Computer Hardware & Software",org:"Coursera",img:"assets/img/computer_hardware_and_software_cert.png"},
    {title:"Computer Maintenance & Networking",org:"Coursera",img:"assets/img/computer_maintenance_and_networking_cert.png"},
    {title:"Computer Maintenance & Network",org:"Coursera",img:"assets/img/computer_maintenance_and network_cert.png"},
    {title:"Cyber Incident Response",org:"Coursera",img:"assets/img/cyber_incident_response_cert.png"},
    {title:"Cyber Incident Response Specialization",org:"Coursera",img:"assets/img/cyber_incident_response_specialization_cert.png"},
    {title:"Cybersecurity Foundation",org:"Coursera",img:"assets/img/cybersecurity_foundation_cert.png"},
    {title:"Cybersecurity Foundations Specialization",org:"Coursera",img:"assets/img/cybersecurity_foundations_specialization_cert.png"},
    {title:"Cybersecurity Policy Foundation",org:"Coursera",img:"assets/img/cybersecurity_policy_foundation_cert.png"},
    {title:"Data Lake",org:"Coursera",img:"assets/img/data_lake_cert.png"},
    {title:"Deep Dive",org:"Coursera",img:"assets/img/deep_dive_cert.png"},
    {title:"Effective Communication for Professional Success",org:"Coursera",img:"assets/img/effective_comunication_cert.png"},
    {title:"University Certificate",org:"University of Khartoum",img:"assets/img/university_cert.png"},
    {title:"Successful Presentation",org:"Coursera",img:null,url:"https://coursera.org/share/c20cd7c345a07f20f7f0c04da09df947"}
  ];
  let clientIndex=0;
  function renderClients(){
    const track=document.getElementById("clientTrack"),dots=document.getElementById("clientDots");
    if(!track||!dots)return;
    track.innerHTML=clients.map((c,i)=>`<article class="client-card">
      ${c.logo
        ? `<div class="client-logo-wrap"><img class="client-logo" src="${c.logo}" alt="${c.name} logo" loading="lazy" decoding="async"></div>`
        : `<div class="client-icon" aria-hidden="true"><i class="fas ${c.icon}"></i></div>`}
      <div><p class="client-role">${c.role}</p><h3>${c.name}</h3><p>${c.desc}</p>
      <div class="client-tags">${c.tags.map(t=>`<span class="chip">${t}</span>`).join("")}</div></div>
    </article>`).join("");
    dots.innerHTML=clients.map((_,i)=>`<button class="client-dot ${i===0?"active":""}" onclick="showClient(${i})" aria-label="Show client ${i+1}"></button>`).join("");
  }
  function showClient(index){
    clientIndex=(index+clients.length)%clients.length;
    const track=document.getElementById("clientTrack");
    if(track)track.style.transform=`translateX(-${clientIndex*100}%)`;
    document.querySelectorAll(".client-dot").forEach((dot,i)=>dot.classList.toggle("active",i===clientIndex));
  }
  function moveClient(direction){showClient(clientIndex+direction)}
  let clientAutoSlide;
  function startClientAutoSlide(){
    if(clientAutoSlide)clearInterval(clientAutoSlide);
    const slider=document.querySelector(".client-slider");
    if(!slider||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    clientAutoSlide=setInterval(()=>showClient(clientIndex+1),300000);
    slider.addEventListener("mouseenter",()=>clearInterval(clientAutoSlide));
    slider.addEventListener("mouseleave",()=>{
      clearInterval(clientAutoSlide);
      clientAutoSlide=setInterval(()=>showClient(clientIndex+1),300000);
    });
    slider.addEventListener("focusin",()=>clearInterval(clientAutoSlide));
    slider.addEventListener("focusout",()=>{
      clearInterval(clientAutoSlide);
      clientAutoSlide=setInterval(()=>showClient(clientIndex+1),300000);
    });
  }

  const certTrack=document.getElementById("certTrack"),certCount=document.getElementById("certCount");
  if(certTrack){
    certCount.textContent=`${certificates.length} certificates`;
    const allCerts=[...certificates,...certificates];
    certTrack.innerHTML=allCerts.map((c,i)=>`<article class="cert-card" onclick="${c.img ? `openModal(${i%certificates.length})` : c.url ? `window.open('${c.url}','_blank','noopener')` : ''}">
      ${c.img ? `<img src="${c.img}" alt="${c.title}" loading="lazy">` : `<div style="height:205px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(100,216,255,.12),rgba(139,124,255,.14));font-size:2rem;color:var(--accent)">✓</div>`}
      <div class="cert-card-info"><h4>${c.title}</h4><p>${c.org}${c.url ? ' · Verify ↗' : ''}</p></div></article>`).join("");
  }
  let currentCertIndex=0;
  const modal=document.getElementById("certModal"),modalImg=document.getElementById("modalImage"),modalCounter=document.getElementById("modalCounter");
  function updateModal(){const c=certificates[currentCertIndex];if(!c||!c.img)return;modalImg.src=c.img;modalImg.alt=c.title;modalCounter.textContent=`${currentCertIndex+1} / ${certificates.length}`;}
  function openModal(index){currentCertIndex=index;updateModal();modal.classList.add("show");document.body.style.overflow="hidden";modal.setAttribute("aria-hidden","false");}
  function closeModal(){modal.classList.remove("show");document.body.style.overflow="";modal.setAttribute("aria-hidden","true");}
  function nextCert(){currentCertIndex=(currentCertIndex+1)%certificates.length;updateModal();}
  function prevCert(){currentCertIndex=(currentCertIndex-1+certificates.length)%certificates.length;updateModal();}
  document.addEventListener("keydown",e=>{if(!modal.classList.contains("show"))return;if(e.key==="Escape")closeModal();if(e.key==="ArrowRight")nextCert();if(e.key==="ArrowLeft")prevCert();});
  modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
  renderClients();
  startClientAutoSlide();


  // Accessible sliding picture puzzle. Every shuffle is made with legal moves.
  (function initAbdullaPicturePuzzle(){
    const board=document.getElementById('abdullaPuzzleBoard');
    const difficulty=document.getElementById('abdullaPuzzleDifficulty');
    const startButton=document.getElementById('abdullaPuzzleStart');
    const previewButton=document.getElementById('abdullaPuzzlePreview');
    const movesOutput=document.getElementById('abdullaPuzzleMoves');
    const timeOutput=document.getElementById('abdullaPuzzleTime');
    const tilesOutput=document.getElementById('abdullaPuzzleTiles');
    const message=document.getElementById('abdullaPuzzleMessage');
    if(!board||!difficulty||!startButton||!previewButton)return;
    let size=3,tiles=[],empty=8,moves=0,startedAt=0,timerId=null,completed=false,previewTimeout=null,selected=-1;
    const isArabic=()=>document.body.classList.contains('ar');
    const word=(en,ar)=>isArabic()?ar:en;
    const shuffleNeighbors=index=>{
      const row=Math.floor(index/size),col=index%size,neighbors=[];
      if(row>0)neighbors.push(index-size);
      if(row<size-1)neighbors.push(index+size);
      if(col>0)neighbors.push(index-1);
      if(col<size-1)neighbors.push(index+1);
      return neighbors;
    };
    const formatTime=seconds=>String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
    function updateStats(){
      movesOutput.textContent=String(moves);
      tilesOutput.textContent=String(size*size-1);
      timeOutput.textContent=formatTime(startedAt?Math.floor((Date.now()-startedAt)/1000):0);
    }
    function stopTimer(){if(timerId){clearInterval(timerId);timerId=null}}
    function solved(){return tiles.every((value,index)=>value===index)}
    function render(){
      board.style.setProperty('--puzzle-size',String(size));
      board.style.setProperty('--puzzle-bg-size',(size*100)+'%');
      board.innerHTML='';
      tiles.forEach((value,index)=>{
        const button=document.createElement('button');
        button.type='button';
        button.className='puzzle-tile'+(value===size*size-1?' empty':'')+(selected===index?' selected':'');
        button.setAttribute('aria-label',value===size*size-1?word('Empty space','مساحة فارغة'):word('Move picture tile '+(value+1),'حرّك قطعة الصورة '+(value+1)));
        button.setAttribute('aria-pressed',selected===index?'true':'false');
        if(value===size*size-1){button.disabled=true;button.setAttribute('aria-label',word('Empty space','مساحة فارغة'))}
        else{
          const row=Math.floor(value/size),col=value%size;
          button.style.backgroundPosition=(size===1?'0%':(col/(size-1)*100)+'%')+' '+(size===1?'0%':(row/(size-1)*100)+'%');
          button.addEventListener('click',()=>moveTile(index));
        }
        board.appendChild(button);
      });
      updateStats();
    }
    function moveTile(index){
      if(completed||tiles[index]===size*size-1)return;
      if(!shuffleNeighbors(empty).includes(index)){
        selected=index;
        message.textContent=word('Choose a tile beside the empty space.','اختر قطعة بجانب المساحة الفارغة.');
        render();
        return;
      }
      [tiles[index],tiles[empty]]=[tiles[empty],tiles[index]];
      empty=index;selected=-1;moves++;
      if(!startedAt){startedAt=Date.now();timerId=setInterval(updateStats,1000)}
      if(solved()){
        completed=true;stopTimer();
        message.textContent=word('Picture complete — brilliant! Moves: ','اكتملت الصورة — أحسنت! عدد الحركات: ')+moves;
      }else message.textContent='';
      render();
    }
    function newGame(){
      stopTimer();if(previewTimeout)clearTimeout(previewTimeout);
      size=Math.max(3,Math.min(5,Number.parseInt(difficulty.value,10)||3));
      difficulty.value=String(size);
      tiles=Array.from({length:size*size},(_,i)=>i);empty=tiles.length-1;moves=0;startedAt=0;completed=false;selected=-1;
      let previous=-1;
      const steps=size*size*size*8;
      for(let i=0;i<steps;i++){
        const choices=shuffleNeighbors(empty).filter(index=>index!==previous);
        const next=choices[Math.floor(Math.random()*choices.length)];
        [tiles[next],tiles[empty]]=[tiles[empty],tiles[next]];
        previous=empty;empty=next;
      }
      if(solved()){const next=shuffleNeighbors(empty)[0];[tiles[next],tiles[empty]]=[tiles[empty],tiles[next]];empty=next}
      message.textContent=word('Puzzle shuffled. You’ve got this!','تم خلط اللغز. بالتوفيق!');
      render();
    }
    startButton.addEventListener('click',newGame);
    difficulty.addEventListener('change',newGame);
    previewButton.addEventListener('click',()=>{
      if(previewTimeout)clearTimeout(previewTimeout);
      board.classList.add('puzzle-preview');
      const oldTiles=tiles.slice();
      tiles=Array.from({length:size*size},(_,i)=>i);empty=tiles.length-1;selected=-1;render();
      message.textContent=word('Picture preview — the puzzle will return in 2 seconds.','معاينة الصورة — سيعود اللغز بعد ثانيتين.');
      previewTimeout=setTimeout(()=>{
        tiles=oldTiles;empty=tiles.indexOf(size*size-1);board.classList.remove('puzzle-preview');render();
        message.textContent=completed?word('Picture complete!','اكتملت الصورة!'):word('Keep going!','واصل المحاولة!');
      },2000);
    });
    newGame();
  })();

  setLang(localStorage.getItem('portfolio-lang')==='ar');
  btn.addEventListener('click',()=>setLang(!body.classList.contains('ar')));
