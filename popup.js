document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const statusMessage = document.getElementById('statusMessage');

    // Load saved credentials
    chrome.storage.local.get(['wifi_username', 'wifi_password'], (result) => {
        if (result.wifi_username) {
            usernameInput.value = result.wifi_username;
        }
        if (result.wifi_password) {
            passwordInput.value = result.wifi_password;
        }
    });

    // Save credentials on form submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        const saveBtn = document.getElementById('saveBtn');
        const originalText = saveBtn.textContent;
        saveBtn.textContent = 'Saving…';
        saveBtn.disabled = true;

        chrome.storage.local.set({
            'wifi_username': username,
            'wifi_password': password
        }, () => {
            saveBtn.textContent = originalText;
            saveBtn.disabled = false;

            statusMessage.textContent = 'Credentials saved successfully';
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
