(function(){
  function init(){
    if(!document.querySelector('.skip-link')){var skip=document.createElement('a');skip.className='skip-link';skip.href='#main';skip.textContent='Skip to content';document.body.prepend(skip);}
    var main=document.querySelector('main');if(main)main.id='main';
    var current=location.pathname.split('/').pop()||'index.html';
    document.querySelectorAll('.navlinks a').forEach(function(a){if(a.getAttribute('href')===current)a.setAttribute('aria-current','page');});
    var nav=document.querySelector('.navlinks');var toggle=document.querySelector('.mobile-toggle');
    if(toggle&&nav&&!toggle.dataset.bound){toggle.dataset.bound='true';toggle.addEventListener('click',function(){var open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});}
    if(nav&&!nav.querySelector('.nav-dropdown')){
      var serviceLink=Array.prototype.slice.call(nav.querySelectorAll('a')).find(function(a){return a.getAttribute('href').split('?')[0].endsWith('services.html');});
      if(serviceLink){var path=location.pathname;var segments=path.split('/').filter(Boolean);var depth=Math.max(0,segments.length-(path.endsWith('/')?0:1));var base='../'.repeat(depth);var group=document.createElement('div');group.className='nav-dropdown';var button=document.createElement('button');button.className='nav-drop-trigger';button.type='button';button.setAttribute('aria-expanded','false');button.setAttribute('aria-haspopup','true');button.textContent='Services';var panel=document.createElement('div');panel.className='nav-drop-panel';panel.setAttribute('aria-label','Service pages');var groups=[['Technology',['technologies.html|Technology solutions','website-development.html|Website development','software-development.html|Software development','it-consulting.html|IT consulting']],['Cybersecurity',['cybersecurity.html|Cybersecurity services','cybersecurity-awareness.html|Awareness programmes','cybersecurity-training.html|Cybersecurity training']],['Academy',['academy.html|ROSHNEX Academy','linux-training.html|Linux fundamentals','cybersecurity-fundamentals.html|Cybersecurity fundamentals','networking-fundamentals.html|Networking fundamentals','digital-literacy.html|Digital literacy']],['Leadership & resilience',['leadership-development.html|Leadership development','gesi-training.html|GESI training','disaster-preparedness.html|Disaster preparedness','disaster-resilience.html|Disaster resilience']]];groups.forEach(function(entry){var col=document.createElement('section');var heading=document.createElement('h3');heading.textContent=entry[0];col.appendChild(heading);entry[1].forEach(function(item){var parts=item.split('|');var a=document.createElement('a');a.href=base+parts[0];a.textContent=parts[1];col.appendChild(a);});panel.appendChild(col);});group.append(button,panel);serviceLink.replaceWith(group);button.addEventListener('click',function(){var open=group.classList.toggle('is-open');button.setAttribute('aria-expanded',String(open));});document.addEventListener('click',function(e){if(!group.contains(e.target)){group.classList.remove('is-open');button.setAttribute('aria-expanded','false');}});document.addEventListener('keydown',function(e){if(e.key==='Escape'){group.classList.remove('is-open');button.setAttribute('aria-expanded','false');button.focus();}});}
    }
    document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=String(new Date().getFullYear());});
    var form=document.querySelector('[data-contact-form]');
    if(form&&!form.dataset.bound){form.dataset.bound='true';form.addEventListener('submit',function(event){event.preventDefault();var message=document.querySelector('[data-form-status]');if(!form.reportValidity()){if(message)message.textContent='Please complete required fields with a valid email address.';return;}if(message)message.textContent='Your details are valid, but this site has no configured secure delivery endpoint. No enquiry has been sent. Please use a verified ROSHNEX contact channel.';});}
    var slider=document.querySelector('[data-testimonials]');
    if(slider&&!slider.dataset.bound){
      slider.dataset.bound='true';var track=slider.querySelector('.testimonials-grid');
      if(track){var firstGroup=document.createElement('div');firstGroup.className='testimonials-group';while(track.firstChild)firstGroup.appendChild(track.firstChild);var secondGroup=firstGroup.cloneNode(true);secondGroup.setAttribute('aria-hidden','true');secondGroup.querySelectorAll('[id]').forEach(function(el){el.removeAttribute('id');});track.className='testimonials-track';track.append(firstGroup,secondGroup);}
      slider.addEventListener('keydown',function(event){if(event.key==='ArrowRight'){event.preventDefault();slider.scrollBy({left:slider.clientWidth*.8,behavior:'smooth'});}else if(event.key==='ArrowLeft'){event.preventDefault();slider.scrollBy({left:-slider.clientWidth*.8,behavior:'smooth'});}});
    }
    var reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!reduceMotion&&'IntersectionObserver' in window){
      var revealTargets=document.querySelectorAll('.section-head,.card,.article,.step,.feature,.feature-item,.trainer,.trainer-preview article,.faq-intro,.faq-item,.footer-cta,.testimonials-copy,.testimonial-hold,.testimonial-card');
      revealTargets.forEach(function(el,index){el.classList.add('reveal');el.style.setProperty('--reveal-delay',((index%4)*65)+'ms');});
      document.body.classList.add('motion-ready');
      var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{threshold:.12,rootMargin:'0px 0px -28px 0px'});
      revealTargets.forEach(function(el){observer.observe(el);});
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
