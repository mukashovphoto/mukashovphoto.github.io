(function () {
  // The viewport meta must precede this script on physical mobile devices.
  const phone = /iPhone|iPod|Android.*Mobile|Windows Phone/i.test(navigator.userAgent);
  const narrow = matchMedia('(max-width: 767px)').matches;
  if (phone || narrow) {
    location.replace('/mobile' + location.pathname + location.search + location.hash);
    return;
  }
  matchMedia('(max-width: 767px)').addEventListener('change', function(e) {
    if(e.matches) location.replace('/mobile' + location.pathname + location.search + location.hash);
  });
})();