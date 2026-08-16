function playerSearch(ev) {
    const form = document.getElementById('search_form');
    const data = Object.fromEntries(new FormData(form).entries());
    window.location.hash = `#p=${data.p}&player=${data.player}`;
}