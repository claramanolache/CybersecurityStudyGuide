for (const viewer of document.querySelectorAll('.slide-viewer')) {
  const slides = Array.from(viewer.querySelectorAll('img'));
  const controls = viewer.querySelector('.slide-controls');
  const position = viewer.querySelector('.slide-position');
  let current = 0;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== current;
    });
    position.textContent = `Slide ${current + 1} of ${slides.length}`;
  }

  for (const button of controls.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      showSlide(current + Number(button.dataset.step));
    });
  }

  showSlide(0);
  controls.hidden = false;
}
