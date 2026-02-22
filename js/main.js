const navLinks = document.querySelectorAll('nav a');
const pages = document.querySelectorAll('.page');

navLinks.forEach(link => {
  link.addEventListener('click', () => {

    pages.forEach(page => page.classList.remove('active'));
    navLinks.forEach(l => l.classList.remove('active-link'));

    const pageId = link.getAttribute('data-page');
    document.getElementById(pageId).classList.add('active');

    link.classList.add('active-link');

  });
});
