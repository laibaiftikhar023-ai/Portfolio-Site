// Navbar toggle for mobile
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Smooth scroll for links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    if(navLinks.classList.contains('active')) navLinks.classList.remove('active');
  });
});

// Back to top button
const topBtn = document.getElementById('topBtn');
window.addEventListener('scroll', () => {
  if(document.body.scrollTop > 200 || document.documentElement.scrollTop > 200){
    topBtn.style.display = "block";
  } else { topBtn.style.display = "none"; }

  // Animate sections
  document.querySelectorAll('section').forEach(section => {
    const top = section.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){ section.classList.add('visible'); }
  });

  // Animate skill bars
  document.querySelectorAll('.skill-bar div').forEach(bar => {
    bar.style.width = bar.getAttribute('data-width');
  });
});

topBtn.addEventListener('click', () => {
  window.scrollTo({top:0, behavior:'smooth'});
});


