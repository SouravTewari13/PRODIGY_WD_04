// Contact Form Submission
const form = document.getElementById('contact-form');
const message = document.getElementById('form-message');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const msg = form.querySelector('textarea').value;

    if(name && email && msg) {
        message.textContent = `Thank you, ${name}! Your message has been sent.`;
        message.style.color = 'green';
        form.reset();
    } else {
        message.textContent = 'Please fill all the fields!';
        message.style.color = 'red';
    }
});
