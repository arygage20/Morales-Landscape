const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menu?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
  });
});

const form = document.querySelector('#estimate-form');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const message =
`Morales Landscape — Free Estimate Request

Name: ${data.get('name')}
Phone: ${data.get('phone')}
Service: ${data.get('service')}

Project details:
${data.get('details')}`;

  const smsUrl = `sms:+15157790632?body=${encodeURIComponent(message)}`;
  window.location.href = smsUrl;
});
