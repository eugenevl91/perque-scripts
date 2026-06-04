(function() {
  var BTN_CLASS = 'perque-tryon-btn';
  var BTN_STYLES = 'display:flex;align-items:center;justify-content:center;white-space:nowrap;margin-top:10px;height:45px;padding:0 30px;border:1px solid rgb(34,34,34);border-radius:5px;background-color:transparent;color:rgb(34,34,34);font-family:Montserrat,sans-serif;font-size:14px;font-weight:500;text-transform:uppercase;text-decoration:none;cursor:pointer;box-sizing:border-box;';

  function openMapPopup(e) {
    e.preventDefault();
    var existing = document.querySelector('[data-tooltip-hook="#map"]');
    if (existing) {
      existing.classList.add('t-popup_show');
      document.body.classList.add('t-body_popupshowed');
      return;
    }
    fetch('https://perque.studio/catalog')
      .then(function(r) { return r.text(); })
      .then(function(html) {
        var start = html.indexOf('<div id="rec2341667691"');
        var end = html.indexOf('<div id="rec', start + 10);
        var popupHTML = html.substring(start, end > start ? end : start + 2500);
        var wrapper = document.createElement('div');
        wrapper.innerHTML = popupHTML;
        var popup = wrapper.querySelector('.t-popup');
        if (popup) {
          document.body.appendChild(wrapper);
          popup.classList.add('t-popup_show');
          document.body.classList.add('t-body_popupshowed');
          popup.querySelector('.t-popup__close-wrapper') && popup.querySelector('.t-popup__close-wrapper').addEventListener('click', function() {
            popup.classList.remove('t-popup_show');
            document.body.classList.remove('t-body_popupshowed');
          });
        }
      });
  }

  function addBtn() {
    document.querySelectorAll('.t-store__prod-popup__btn-wrapper').forEach(function(wrapper) {
      if (wrapper.parentElement.querySelector('.' + BTN_CLASS)) return;
      var btn = document.createElement('a');
      btn.href = '#map';
      btn.className = BTN_CLASS;
      btn.textContent = 'Примерить в офлайн-магазине';
      btn.style.cssText = BTN_STYLES;
      btn.onmouseover = function() { btn.style.backgroundColor='rgb(34,34,34)'; btn.style.color='#fff'; };
      btn.onmouseout = function() { btn.style.backgroundColor='transparent'; btn.style.color='rgb(34,34,34)'; };
      btn.addEventListener('click', openMapPopup);
      wrapper.insertAdjacentElement('afterend', btn);
    });
  }

  document.addEventListener('catalog:popupShowed', addBtn);

  var n=0, iv=setInterval(function(){
    n++;
    var w=document.querySelector('.t-store__prod-popup__btn-wrapper');
    if(w && !w.parentElement.querySelector('.'+BTN_CLASS)) addBtn();
    if(n>=50) clearInterval(iv);
  }, 100);
})();
