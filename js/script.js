(function () {
  'use strict';

  var header = document.getElementById('header');
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('nav');

  function closeMenu() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  }

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Uma pergunta aberta por vez no FAQ
  var items = document.querySelectorAll('.faq__item');
  items.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) items.forEach(function (other) { if (other !== item) other.open = false; });
    });
  });

  // WhatsApp flutuante: escolher a unidade
  var waBtn = document.getElementById('wa-btn');
  var waMenu = document.getElementById('wa-menu');
  if (waBtn && waMenu) {
    waBtn.addEventListener('click', function () {
      var open = waMenu.classList.toggle('is-open');
      waBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) {
      if (!waMenu.contains(e.target) && !waBtn.contains(e.target)) { waMenu.classList.remove('is-open'); waBtn.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { waMenu.classList.remove('is-open'); waBtn.setAttribute('aria-expanded', 'false'); } });
  }


  // Botões por serviço: abrem a escolha de unidade com a mensagem do serviço
  var menu = document.getElementById('wa-menu');
  var links = menu ? menu.querySelectorAll('a') : [];
  var nums = ['558133140465', '5581997350394'];
  var units = ['Recife', 'Surubim'];
  function setTopic(topic) {
    links.forEach(function (a, i) {
      var msg = topic
        ? 'Olá! Gostaria de agendar uma consulta com o Dr. Hugo Gomes em ' + units[i] + ' sobre ' + topic + '.'
        : 'Olá! Gostaria de agendar uma consulta com o Dr. Hugo Gomes em ' + units[i] + '.';
      a.href = 'https://wa.me/' + nums[i] + '?text=' + encodeURIComponent(msg);
    });
  }
  document.querySelectorAll('.js-unit').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      setTopic(b.getAttribute('data-topic'));
      menu.classList.add('is-open');
      var wb = document.getElementById('wa-btn'); if (wb) wb.setAttribute('aria-expanded', 'true');
    });
  });
  var wbtn = document.getElementById('wa-btn');
  if (wbtn) wbtn.addEventListener('click', function () { setTopic(''); });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
