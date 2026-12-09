/* Prevent a practice form from navigating or placing entered values in the URL. */
const practiceForm = document.querySelector('#practice-form');
const feedback = document.querySelector('#form-feedback');

/* Native HTML validation runs before this submit handler is called. */
practiceForm.addEventListener('submit', (event) => {
  event.preventDefault();
  feedback.textContent = 'The form is valid. This demonstration does not send or save your information.';
});
