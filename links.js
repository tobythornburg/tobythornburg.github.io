// Opens links that leave the site, and links to PDFs, in a new tab.
document.querySelectorAll('a[href]').forEach(function (a) {
  var external = a.hostname && a.hostname !== location.hostname;
  var pdf = /\.pdf($|[?#])/i.test(a.getAttribute('href'));
  if ((external || pdf) && !a.href.startsWith('mailto:')) {
    a.target = '_blank';
    a.rel = 'noopener';
  }
});
