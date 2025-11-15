/* script.js - interactions for NewsBot site */
(function(){
  // Theme persist and init
  const initial = localStorage.getItem('nb_theme') || 'dark';
  document.body.classList.add(initial);
  window.toggleTheme = function(){
    const next = document.body.classList.contains('dark') ? 'light' : 'dark';
    document.body.classList.remove('dark','light');
    document.body.classList.add(next);
    localStorage.setItem('nb_theme', next);
  };
  // Mobile Nav
  window.toggleMenu = function(){
    const nav = document.getElementById('nav');
    if(!nav) return;
    const isShown = nav.style.display === 'flex';
    nav.style.display = isShown ? 'none' : 'flex';
  };
  // Lang switch (simple client-side)
  window.setLang = function(code){
    // show elements with data-lang attribute, hide others
    document.querySelectorAll('[data-lang]').forEach(el=>{
      el.style.display = el.getAttribute('data-lang').split(',').includes(code) ? '' : 'none';
    });
    localStorage.setItem('nb_lang', code);
  };
  // Initialize lang
  const savedLang = localStorage.getItem('nb_lang') || 'pt';
  setLang(savedLang);
  // small search for docs
  window.searchDocs = function(){
    const q = (document.getElementById('q') || {}).value || '';
    document.querySelectorAll('.doc-section').forEach(sec=>{
      sec.style.display = sec.innerText.toLowerCase().includes(q.toLowerCase()) ? '' : 'none';
    });
  };
})();