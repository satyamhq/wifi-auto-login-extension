function attemptLogin() {
    chrome.storage.local.get(['wifi_username', 'wifi_password'], (result) => {
        if (!result.wifi_username || !result.wifi_password) {
            console.log('WiFi Auto Login: Credentials not set. Click the extension icon to configure.');
            return;
        }

        const username = result.wifi_username;
        const password = result.wifi_password;

        let retries = 0;
        const maxRetries = 20; // 10 seconds total

        const intervalId = setInterval(() => {
            retries++;

            // Check if page already shows success/logged in state
            const isLogoutVisible = document.querySelector('input[value*="Logout"]') || document.querySelector('button[value*="Logout"]') || document.body.innerText.includes('Successfully Logged In');

            if (isLogoutVisible) {
                console.log('WiFi Auto Login: Already logged in.');
                clearInterval(intervalId);
                return;
            }

            // Common selectors for captive portal login pages
            const userField = document.querySelector('input[name="username"]') ||
                              document.querySelector('input[name="uid"]') ||
                              document.querySelector('input[id="username"]') ||
                              document.querySelector('input[id="userid"]') ||
                              document.querySelector('input[type="text"]:not([hidden])');

            const passField = document.querySelector('input[type="password"]');

            const agreeCheckbox = document.querySelector('input[type="checkbox"][name*="agree"]') ||
                                  document.querySelector('input[type="checkbox"][id*="agree"]') ||
                                  document.querySelector('input[type="checkbox"]');


            // Wait for elements to be present in DOM
            if (userField && passField) {
                clearInterval(intervalId);

                // Fill credentials
                userField.value = username;
                passField.value = password;

                // Dispatch input events to trigger framework handlers
                userField.dispatchEvent(new Event('input', { bubbles: true }));
                userField.dispatchEvent(new Event('change', { bubbles: true }));
                passField.dispatchEvent(new Event('input', { bubbles: true }));
                passField.dispatchEvent(new Event('change', { bubbles: true }));

                setTimeout(() => {
                    // Handle "Save Password" / "Remember Me" checkbox
                    const savePasswordCheckbox = document.querySelector('input[type="checkbox"][name*="save"]') ||
                                                document.querySelector('input[type="checkbox"][id*="save"]') ||
                                                document.querySelector('input[type="checkbox"][name*="remember"]');
                    if (savePasswordCheckbox && !savePasswordCheckbox.checked) {
                        savePasswordCheckbox.click();
                    }

                    // Handle "I Agree" checkbox
                    if (agreeCheckbox && !agreeCheckbox.checked) {
                        agreeCheckbox.click();
                        if (!agreeCheckbox.checked) {
                           agreeCheckbox.checked = true;
                           agreeCheckbox.dispatchEvent(new Event('change', { bubbles: true }));
                        }
                    }

                    // Submit the form
                    setTimeout(() => {
                        const loginButton = document.querySelector('input[type="submit"]') ||
                                            document.querySelector('button[type="submit"]') ||
                                            document.querySelector('input[id*="login"]') ||
                                            document.querySelector('button[id*="login"]') ||
                                            document.querySelector('input[value*="Login"]') ||
                                            document.querySelector('button[value*="Login"]');

                        if (loginButton) {
                            loginButton.focus();
                            loginButton.click();
                        } else if (userField.closest('form')) {
                            userField.closest('form').submit();
                        } else {
                            const form = document.querySelector('form');
                            if (form) form.submit();
                        }
                    }, 600);
                }, 1000);
            }

            if (retries >= maxRetries) {
                clearInterval(intervalId);
                console.log('WiFi Auto Login: Could not find login fields after 10 seconds.');
            }

        }, 500);
    });
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attemptLogin);
} else {
    attemptLogin();
}
