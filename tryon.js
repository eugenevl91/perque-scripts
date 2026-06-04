(function () {
  function addButton() {
    var wrapper = document.querySelector('.t-store__prod-popup__btn-wrapper');
    if (!wrapper || document.querySelector('.tryon-offline-btn')) return;
    var btn = document.createElement('a');
    btn.href = '#map';
    btn.className = 'tryon-offline-btn';
    btn.textContent = 'Примерить в офлайн-магазине';
    btn.style.cssText = 'display:flex;align-items:center;justify-content:center;white-space:nowrap;margin-top:10px;height:45px;padding:0 30px;border:1px solid rgb(34,34,34);border-radius:5px;background-color:transparent;color:rgb(34,34,34);font-family:Montserrat,sans-serif;font-size:14px;font-weight:500;text-transform:uppercase;text-decoration:none;cursor:pointer;box-sizing:border-box;';
    btn.addEventListener('mouseenter', function () {
      btn.style.backgroundColor = 'rgb(34,34,34)';
      btn.style.color = '#fff';
    });
    btn.addEventListener('mouseleave', function () {
      btn.style.backgroundColor = 'transparent';
      btn.style.color = 'rgb(34,34,34)';
    });
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openMapPopup();
    });
    wrapper.parentNode.insertBefore(btn, wrapper.nextSibling);
  }

  function openMapPopup() {
    var block = document.getElementById('rec2341667691');
    if (block) {
      showPopup(block);
      return;
    }
    fetch('/catalog')
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var src = doc.getElementById('rec2341667691');
        if (!src) return;
        document.body.appendChild(src);
        showPopup(src);
      });
  }

  function showPopup(block) {
    block.classList.add('t-popup_show');
    var pop = block.querySelector('.t-popup');
    if (pop) pop.style.display = 'block';
    document.body.classList.add('t-body_popupshowed');
    var close = block.querySelector('.t-popup__close, .t-popup__close-wrapper');
    if (close) {
      close.addEventListener('click', function () {
        block.classList.remove('t-popup_show');
        if (pop) pop.style.display = 'none';
        document.body.classList.remove('t-body_popupshowed');
      });
    }
    block.addEventListener('click', function (e) {
      if (e.target === block || (e.target.classList && e.target.classList.contains('t-popup'))) {
        block.classList.remove('t-popup_show');
        if (pop) pop.style.display = 'none';
        document.body.classList.remove('t-body_popupshowed');
      }
    });
  }

  document.addEventListener('catalog:popupShowed', addButton);
  var tries = 0;
  var iv = setInterval(function () {
    tries++;
    if (document.querySelector('.t-store__prod-popup__btn-wrapper')) addButton();
    if (tries > 50) clearInterval(iv);
  }, 100);
})();
