$(document).ready(function() {
    // Select the contact form and message element
    const $contactForm = $('#contactForm');
    const $formMessage = $('#formMessage');

    // Handle form submission
    $contactForm.on('submit', function(e) {
        // Prevent the default form submission (page reload)
        e.preventDefault();

        // Simple validation check
        const name = $('#name').val().trim();
        const email = $('#email').val().trim();
        const message = $('#message').val().trim();

        if (name === '' || email === '' || message === '') {
            $formMessage.removeClass('hidden').text('❌ Error: Please fill in all required fields.').css('background-color', 'red');
            return;
        }

        // --- AJAX Simulation for a static site ---
        
        // 1. Show success message
        $formMessage.removeClass('hidden').text('🎉 Thank you! Your message has been sent successfully.').css('background-color', '#28a745');
        
        // 2. Clear the form fields
        $contactForm[0].reset();

        // 3. Hide message after a few seconds
        setTimeout(function() {
            $formMessage.addClass('hidden').text('').css('background-color', '#28a745'); // Reset style
        }, 5000); // Hide after 5 seconds
    });
});