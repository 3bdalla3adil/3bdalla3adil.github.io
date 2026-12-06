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
