(function () {
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var ddb = document.querySelector('.ddb');
  if (ddb) {
    ddb.addEventListener('click', function () {
      var dd = ddb.parentNode;
      var open = dd.classList.toggle('open');
      ddb.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
})();
