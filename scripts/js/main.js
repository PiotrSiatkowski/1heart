// Enlarged view for the prints. Without JavaScript each print is a plain link to its image.
(function () {
  var dialog = document.querySelector('.viewer');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  var links = Array.prototype.slice.call(document.querySelectorAll('.prints a'));
  var image = dialog.querySelector('figure img');
  var caption = dialog.querySelector('figcaption');
  var current = 0;

  function show(index) {
    current = (index + links.length) % links.length;
    var link = links[current];
    image.src = link.getAttribute('href');
    image.alt = link.dataset.caption;
    caption.textContent = link.dataset.caption;
    // screenshots already carry their caption in the picture
    caption.classList.toggle('unseen', /\bcut-/.test(link.parentNode.className));
  }

  links.forEach(function (link, index) {
    link.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      show(index);
      dialog.showModal();
    });
  });

  dialog.addEventListener('click', function (event) {
    var button = event.target.closest('button');
    if (event.target === dialog || (button && button.hasAttribute('data-close'))) dialog.close();
    else if (button) show(current + Number(button.dataset.step));
  });

  dialog.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
