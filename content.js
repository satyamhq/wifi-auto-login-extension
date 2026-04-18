function attemptLogin() {
    chrome.storage.local.get(['lpu_username', 'lpu_password'], (result) => {
        if (!result.lpu_username || !result.lpu_password) {
            console.log('LPU Auto Login: Credentials not set in extension. Please click the extension icon to set them.');
            return;
        }

        const username = result.lpu_username;
        const password = result.lpu_password;

        let retries = 0;
        const maxRetries = 20; // 10 seconds total

        const intervalId = setInterval(() => {
            retries++;
            
            // Check if page already shows success/logged in state
            const isLogoutVisible = document.querySelector('input[value*="Logout"]') || document.querySelector('button[value*="Logout"]') || document.body.innerText.includes('Successfully Logged In');
            
            if (isLogoutVisible) {
                console.log('LPU Auto Login: Already logged in.');
                clearInterval(intervalId);
                return;
            }

            // Common selectors for 24online / LPU portal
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
                
                // Dispatch input events widely to trigger any React/Angular/Vue handlers
                userField.dispatchEvent(new Event('input', { bubbles: true }));
                userField.dispatchEvent(new Event('change', { bubbles: true }));
                passField.dispatchEvent(new Event('input', { bubbles: true }));
                passField.dispatchEvent(new Event('change', { bubbles: true }));

                // Wait ~1 second before checking "I Agree" and logging in
                setTimeout(() => {
                    // Look for "Save Password" or "Remember Me" checkbox
                    const savePasswordCheckbox = document.querySelector('input[type="checkbox"][name*="save"]') || 
                                                document.querySelector('input[type="checkbox"][id*="save"]') ||
                                                document.querySelector('input[type="checkbox"][name*="remember"]');
                    if (savePasswordCheckbox && !savePasswordCheckbox.checked) {
                        savePasswordCheckbox.click();
                    }

                    // Handle "I Agree" checkbox
                    if (agreeCheckbox && !agreeCheckbox.checked) {
                        // Simulate a real click to trigger the website's internal handlers
                        agreeCheckbox.click();
                        // Redundant check just in case click() didn't toggle it (rare)
                        if (!agreeCheckbox.checked) {
                           agreeCheckbox.checked = true;
                           agreeCheckbox.dispatchEvent(new Event('change', { bubbles: true }));
                        }
                    }

                    // Give the site a bit more time to process the checkbox click
                    setTimeout(() => {
                        const loginButton = document.querySelector('input[type="submit"]') || 
                                            document.querySelector('button[type="submit"]') || 
                                            document.querySelector('input[id*="login"]') || 
                                            document.querySelector('button[id*="login"]') ||
                                            document.querySelector('input[value*="Login"]') ||
                                            document.querySelector('button[value*="Login"]');
                        
                        if (loginButton) {
                            // Focus and click
                            loginButton.focus();
                            loginButton.click();
                        } else if (userField.closest('form')) {
                            userField.closest('form').submit();
                        } else {
                            const form = document.querySelector('form');
                            if (form) form.submit();
                        }
                    }, 600); // 600ms buffer after checking agreement
                }, 1000);
            }

            if (retries >= maxRetries) {
                clearInterval(intervalId);
                console.log('LPU Auto Login: Could not find login fields after 10 seconds.');
            }
            
        }, 500); // Check every 500ms
    });
}

// Ensure the code runs when DOM is ready or wait if dynamically injected
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attemptLogin);
} else {
    attemptLogin();
}
