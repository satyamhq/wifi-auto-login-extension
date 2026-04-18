document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const statusMessage = document.getElementById('statusMessage');

    // Load saved credentials
    chrome.storage.local.get(['lpu_username', 'lpu_password'], (result) => {
        if (result.lpu_username) {
            usernameInput.value = result.lpu_username;
        }
        if (result.lpu_password) {
            passwordInput.value = result.lpu_password;
        }
    });

    // Save credentials on form submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        // Visual feedback state
        const saveBtn = document.getElementById('saveBtn');
        const originalText = saveBtn.textContent;
        saveBtn.textContent = 'Saving...';
        saveBtn.disabled = true;

        chrome.storage.local.set({
            'lpu_username': username,
            'lpu_password': password
        }, () => {
            saveBtn.textContent = originalText;
            saveBtn.disabled = false;
            
            statusMessage.textContent = 'Credentials saved successfully!';
            statusMessage.className = 'status-success';
            
            setTimeout(() => {
                statusMessage.style.opacity = '0';
                setTimeout(() => {
                    statusMessage.className = 'status-hidden';
                    statusMessage.style.opacity = '';
                }, 300);
            }, 3000);
        });
    });
});
