(function () {
  if (window.DaresEmbedLoaded) return;
  window.DaresEmbedLoaded = true;

  var baseUrl = "https://github.io";
  var iframes = {};

  function initEmbeds() {
    var scripts = document.querySelectorAll('script[data-chart]');
    scripts.forEach(function (script) {
      if (script.dataset.processed) return;
      script.dataset.processed = "true";

      var file = script.getAttribute('data-chart');
      var id = 'chart_' + Math.random().toString(36).substr(2, 9);

      var iframe = document.createElement('iframe');
      iframe.src = baseUrl + file + '?embedId=' + id;
      iframe.style.width = '100%';
      iframe.style.height = '450px';
      iframe.style.border = 'none';
      iframe.style.overflow = 'hidden';
      iframe.style.display = 'block';
      iframe.setAttribute('scrolling', 'no');
      iframe.setAttribute('loading', 'lazy');

      iframes[id] = iframe;
      script.parentNode.insertBefore(iframe, script.nextSibling);
    });
  }

  window.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'daresHeight' && iframes[e.data.id]) {
      iframes[e.data.id].style.height = e.data.height + 'px';
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEmbeds);
  } else {
    initEmbeds();
  }
})();
