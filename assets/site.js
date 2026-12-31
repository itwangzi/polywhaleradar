document.querySelectorAll('.faq-q').forEach(function(button){
  button.addEventListener('click',function(){
    var expanded=button.getAttribute('aria-expanded')==='true';
    document.querySelectorAll('.faq-q').forEach(function(other){
      other.setAttribute('aria-expanded','false');
      document.getElementById(other.getAttribute('aria-controls')).hidden=true;
    });
    if(!expanded){
      button.setAttribute('aria-expanded','true');
      document.getElementById(button.getAttribute('aria-controls')).hidden=false;
    }
  });
});
