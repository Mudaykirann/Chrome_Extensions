// FontCraft: auto-apply on every page load
chrome.storage.sync.get(['fontFamily', 'sizeScale', 'enabled'], function(data) {
  if (!data.enabled || !data.fontFamily) return;
  var fontFamily = data.fontFamily;
  var sizeScale  = data.sizeScale || 100;
  var link = document.createElement('link');
  link.id = 'fontcraft-link';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(fontFamily) + ':wght@300;400;600;700&display=swap';
  document.head.appendChild(link);
  var style = document.createElement('style');
  style.id = 'fontcraft-style';
  style.textContent = '*, *::before, *::after { font-family: \'' + fontFamily + '\', sans-serif !important; } html { font-size: ' + sizeScale + '% !important; }';
  document.head.appendChild(style);
});
