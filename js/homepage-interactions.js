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
