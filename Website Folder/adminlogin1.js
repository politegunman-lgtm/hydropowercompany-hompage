document.addEventListener('DOMContentLoaded', () => {
    
    const loginForm = document.getElementById('login-form');
    const errorMsg = document.getElementById('error-msg');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    if(loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous errors
            errorMsg.innerText = "";
            usernameInput.style.borderColor = "#ddd";
            passwordInput.style.borderColor = "#ddd";

            // Get values
            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();

            // --- SIMULATED AUTHENTICATION LOGIC ---
            // In a real application, you would send a fetch() request to your server here.
            
            if (username === 'admin' && password === 'admin123') {
                // Success: Change button text and redirect
                const btn = document.querySelector('.btn-login');
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
                btn.style.opacity = '0.8';

                setTimeout(() => {
                    // Redirect to the Admin Dashboard
                    window.location.href = 'admin.html';
                }, 1000); // 1 second artificial delay for effect

            } else {
                // Failure: Show error
                showError("Invalid Username or Password");
            }
        });
    }

    function showError(message) {
        errorMsg.innerText = message;
        
        // Add red border to inputs to indicate error
        usernameInput.style.borderColor = "#ff4d4d";
        passwordInput.style.borderColor = "#ff4d4d";

        // Simple shake animation effect
        const card = document.querySelector('.login-card');
        card.style.transform = "translateX(10px)";
        setTimeout(() => { card.style.transform = "translateX(-10px)"; }, 100);
        setTimeout(() => { card.style.transform = "translateX(5px)"; }, 200);
        setTimeout(() => { card.style.transform = "translateX(0)"; }, 300);
    }

});