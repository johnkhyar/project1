document.addEventListener('DOMContentLoaded', function () {
    var navbarContainer = document.getElementById('navbar');
    if (!navbarContainer) return;

    fetch('partials/nav.html', { cache: 'no-store' })
        .then(function (response) { return response.text(); })
        .then(function (html) { navbarContainer.innerHTML = html; })
        .catch(function (err) { console.error('Failed to load navbar:', err); });
});


