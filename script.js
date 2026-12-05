/* FINDORA application entry point.
 * Loads the application modules in dependency order so the project remains
 * easy to understand and edit as separate source files.
 */
(function () {
  'use strict';
  const modules = ['./js/storage.js', './js/matching.js', './js/app.js'];
  function loadNext(index) {
    if (index >= modules.length) return;
    const script = document.createElement('script');
    script.src = modules[index];
    script.defer = false;
    script.onload = () => loadNext(index + 1);
    script.onerror = () => {
      const view = document.getElementById('view');
      if (view) view.innerHTML = '<section class="panel"><h2>FINDORA could not load</h2><p>One of the application files is missing. Please re-extract the complete project folder and run it through the included local server.</p></section>';
      console.error('FINDORA failed to load module:', modules[index]);
    };
    document.body.appendChild(script);
  }
  loadNext(0);
})();
