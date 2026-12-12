/* Last-resort notice: this site renders its listings and detail pages with
   JavaScript. If app.js never runs — old WebView that cannot parse it, a
   blocked or failed script, a browser extension — the page keeps its static
   hero and silently loses every card, which reads as a broken site. <noscript>
   does not cover this case because JS is enabled, it just failed.

   Keep this file ES5 and dependency-free: it must run on the same engines that
   failed to run app.js. It is loaded with `defer`, so it runs after app.js has
   had its chance. If the notice does appear, it keeps watching the DOM until
   content arrives and removes itself the moment app.js lands — however late —
   so a slow connection can never leave a stale "content failed" banner on a
   page that has since rendered. */
(function () {
  var CONTAINERS =
    '[data-home-projects],[data-project-library],[data-note-library],[data-project-detail],[data-note-detail],[data-showcase],[data-now-building]';
  var CARDS =
    '.work-card,.note-card,.repo-card,.note-entry-card,.showcase-card,.track-card,' +
    '.essay-lead,.essay-row,.essay-point,.essay-build,.notfound-hero,.about-now-row';
  var observer = null;
  var pollTimer = 0;
  var pollTries = 0;

  function rendered() {
    return document.querySelectorAll(CARDS).length > 0;
  }

  function stopWatching() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (pollTimer) {
      clearTimeout(pollTimer);
      pollTimer = 0;
    }
  }

  function remove() {
    var box = document.getElementById('boot-guard');
    if (box && box.parentNode) box.parentNode.removeChild(box);
    stopWatching();
  }

  function check() {
    if (!rendered()) return false;
    remove();
    return true;
  }

  function watch() {
    if (observer || pollTimer) return;
    if (typeof MutationObserver === 'function') {
      /* The cards are inserted by innerHTML after app.js runs, so a childList
         observer catches a late landing immediately and costs nothing while
         the page is idle. */
      observer = new MutationObserver(check);
      observer.observe(document.documentElement || document.body, {
        childList: true,
        subtree: true
      });
    } else {
      /* Old engines without MutationObserver: poll, backing off after the
         first 30 seconds. A page that can never render keeps the notice, but
         the timer stays cheap (one querySelectorAll every 5s). */
      pollTimer = setTimeout(function poll() {
        pollTries += 1;
        if (check()) return;
        pollTimer = setTimeout(poll, pollTries < 30 ? 1000 : 5000);
      }, 1000);
    }
  }

  function show() {
    if (!document.querySelector(CONTAINERS)) return;
    if (check()) return;
    if (!document.getElementById('boot-guard')) {
      var box = document.createElement('div');
      box.id = 'boot-guard';
      box.className = 'boot-guard';
      box.setAttribute('role', 'status');
      // Lead with the visitor's language: the boot script already set data-lang.
      var zh = document.documentElement.getAttribute('data-lang') !== 'en';
      var zhHtml =
        '<p><strong>内容未能加载。</strong>这些条目由脚本渲染，而脚本在当前浏览器上没有运行成功。' +
        '<a href="./archive.html">查看静态站点索引</a>，或在 <a href="./llms-full.txt">llms-full.txt</a> 读完整文本。</p>';
      var enHtml =
        '<p><strong>Content failed to load.</strong> These entries are rendered by JavaScript, ' +
        'which did not run in this browser. Read the <a href="./archive.html">static index</a> ' +
        'or the full text in <a href="./llms-full.txt">llms-full.txt</a>.</p>';
      box.innerHTML = zh ? zhHtml + enHtml : enHtml + zhHtml;
      // First child of <main>: it lands under the nav and inherits the page's
      // horizontal padding, so it lines up with the content it explains.
      var host = document.querySelector('main') || document.querySelector('.site-frame') || document.body;
      host.insertBefore(box, host.firstChild);
    }
    watch();
  }

  function start() {
    setTimeout(show, 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
