const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const yearElement = document.getElementById('year');
const bookingForm = document.getElementById('booking-form');
const serviceSelect = document.getElementById('service-select');
const formMessage = document.getElementById('form-message');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

if (serviceSelect) {
  api.getServices()
    .then((services) => {
      serviceSelect.innerHTML = '<option value="">Selecione um serviço</option>';
      services.forEach((service) => {
        const option = document.createElement('option');
        option.value = service.id;
        option.textContent = `${service.name} - R$ ${service.price}`;
        serviceSelect.appendChild(option);
      });
    })
    .catch(() => {
      serviceSelect.innerHTML = '<option value="">Serviços indisponíveis</option>';
    });
}

if (bookingForm && formMessage) {
  bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitButton = bookingForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    formMessage.textContent = 'Enviando agendamento...';

    try {
      await api.createBooking(Object.fromEntries(new FormData(bookingForm)));
      formMessage.textContent = 'Agendamento solicitado com sucesso!';
      bookingForm.reset();
    } catch (error) {
      formMessage.textContent = error.message;
    } finally {
      submitButton.disabled = false;
    }
  });
}
