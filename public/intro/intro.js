(function () {
  if (sessionStorage.getItem('sa_intro_seen')) return;
  sessionStorage.setItem('sa_intro_seen', '1');

  var TOTAL_MS = 9000;

  function build() {
    var wrap = document.createElement('div');
    wrap.className = 'sa-intro';
    wrap.innerHTML =`
      <button class="sa-intro__skip" type="button">O\'tkazib yuborish</button> 
      <div class="sa-intro__inner"> 
        <img class="sa-intro__logo" src="SardorArt/public/intro/logo.png" alt="SARDOR ART"> 
        <div class="sa-intro__title" >SARDOR ART</div> 
        <div class="sa-intro__line"></div> 
      </div>;`

    document.body.appendChild(wrap);
    document.body.style.overflow = 'hidden';

    var timer = setTimeout(close, TOTAL_MS);

    wrap.querySelector('.sa-intro__skip').addEventListener('click', function () {
      clearTimeout(timer);
      close();
    });

    function close() {
      wrap.classList.add('sa-hide');
      document.body.style.overflow = '';
      setTimeout(function () {
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      }, 800);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();