document.addEventListener('DOMContentLoaded',function(){
  var toggle=document.querySelector('.mobile-toggle');
  var nav=document.querySelector('.navlinks');
  if(toggle&&nav){toggle.addEventListener('click',function(){var open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
  document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=String(new Date().getFullYear());});
  var form=document.querySelector('[data-contact-form]');
  if(form){form.addEventListener('submit',function(event){event.preventDefault();var message=document.querySelector('[data-form-status]');if(!form.reportValidity()){if(message)message.textContent='Please complete the required fields with a valid email address.';return;}if(message)message.textContent='Your message is ready, but this static site has no verified email or server endpoint to deliver it. Please contact ROSHNEX using a verified address once one is published.';});}
});
