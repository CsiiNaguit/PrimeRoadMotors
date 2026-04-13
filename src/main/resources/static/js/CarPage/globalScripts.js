 
/*  
 * DOCU: Stores a reference to the currently open modal instance.  
 * @type {HTMLElement|null}  
 * @default null  
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco 
 * Last Updated By: Russel Jay Bayos  
 */  
let modalInstance = null;

/*  
 * DOCU: Stores a reference to the currently open confirmation modal instance.  
 * @type {HTMLElement|null}  
 * @default null  
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Russel Jay Bayos  
 */  
let confirmationModalInstance = null;

/*  
 * DOCU: Selects all buttons that trigger a test drive modal or mobile buy modal.  
 * @type {NodeListOf<Element>}  
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco 
 * Last Updated By: Russel Jay Bayos  
 */  
const testDriveButtons = document.querySelectorAll('.btnTestDrive, .mobBuyBtn');

/*  
 * DOCU: Provides validators for email, password, name, and password confirmation inputs.  
 * @type {Object} validators - Collection of validation functions.  
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Russel Jay Bayos  
 */  
const validators = {
    checkEmail: function(email) {
        if (email === "") return "Email is required";
        
        var atIndex = email.indexOf("@");
        var dotIndex = email.lastIndexOf(".");
        
        if (atIndex < 1 || dotIndex < atIndex + 2 || dotIndex === email.length - 1) {
            return "Please enter a valid email address";
        }
        
        return "";
    },
    
    checkPassword: function(password) {
        if (password === "") return "Password is required";
        if (password.length < 8) return "Password must be at least 8 characters long";
        return "";
    },

    checkPassword2: function(password) {
        if (password === "") return "Password is required"; 
        return "";
    },
    
    checkName: function(name, fieldName) {
        if (name === "") return fieldName + " is required";
        if (name.length < 2) return fieldName + " must be at least 2 characters long";
        
        for (var i = 0; i < name.length; i++) {
            var char = name[i];
            if (!(char >= 'a' && char <= 'z') && !(char >= 'A' && char <= 'Z') && 
                char !== ' ' && char !== '-' && char !== "'") {
                return fieldName + " can only contain letters, spaces, hyphens, and apostrophes";
            }
        }
        return "";
    },
    
    checkConfirmPassword: function(password, confirmPassword) {
        if (confirmPassword === "") return "Please confirm your password";
        if (password !== confirmPassword) return "Passwords do not match";
        return "";
    }
};
/*  
 * DOCU: Adds click event listeners to all test drive and mobile buy buttons.  
 *       Determines the car ID, checks authentication, and opens the appropriate modal.  
 * @returns {void}  
 * @throws {none}  
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco 
 * Last Updated By: Russel Jay Bayos  
 */  
testDriveButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();  
        const card = button.closest('.car-card');
        let carId;
        if (card) { 
            carId = parseInt(carCard.getAttribute('data-car-id'));
        } else {
            carId = getCarIdFromURL();
        }
        if (!carId) {
            console.error('Car ID not found');
            showToast('Unable to book test drive. Please try again.', 'Error');
            return;
        }
        checkAuthStatus() 
        ? showTestDriveModal(carId) 
        : loadauthAlert();
    });
});

/*  
 * DOCU: Updates the profile dropdown in the header based on authentication status.  
 *       Changes avatar icon, border color, and creates login/logout or signup options dynamically.  
 * @returns {void}  
 * @throws {none}  
 * Last Updated: 2026-02-18  
 * Author: Russel Jay Bayos  
 * Last Updated By: Russel Jay Bayos  
 */  
function updateDropdown() {
    const isAuthenticated = checkAuthStatus();

    const dropdown = document.querySelector(".profileDropdown");
    dropdown.innerHTML = "";  
 
    const avatarBtn = document.querySelector(".navAvatar.profileBtn");
    const avatarIcon = avatarBtn.querySelector("i");

    if (isAuthenticated) { 
        avatarIcon.className = "fa-solid fa-user-check";  
        avatarIcon.style.color = "var(--primary)";  
        avatarBtn.style.border = "1px solid var(--primary)";

        const logoutBtn = document.createElement("a");
        logoutBtn.textContent = "Logout";
        logoutBtn.className = "btnLogout";
        logoutBtn.href = "#";

        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            window.name = "";
            dropdown.classList.remove("active");
            updateDropdown();
            renderCars();
        });

        dropdown.appendChild(logoutBtn);

    } else {
        avatarIcon.className = "fa-regular fa-user";  
        avatarIcon.style.color = "var(--muted)";  
        avatarBtn.style.border = "1px solid var(--border)";

        const loginBtn = document.createElement("a");
        loginBtn.textContent = "Login";
        loginBtn.className = "btnLogin";

        loginBtn.addEventListener("click", (e) => {
            e.preventDefault();
            dropdown.classList.remove("active");
            loadAuthModal(); 
        });

        const signUpBtn = document.createElement("a");
        signUpBtn.textContent = "Sign Up";
        signUpBtn.className = "btnSignUp";

        signUpBtn.addEventListener("click", (e) => {
            e.preventDefault();
            dropdown.classList.remove("active");
            loadSignUpModal(); 
        });

        dropdown.appendChild(loginBtn);
        dropdown.appendChild(signUpBtn);
    }
}

/*  
 * DOCU: Closes any open modal by removing the '.modalBackdrop' element from the DOM.  
 * @returns {void}  
 * @throws {none}  
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco   
 * Last Updated By: Russel Jay Bayos  
 */  
function closeModal() {
    const loginPage = document.querySelector('.modalBackdrop');
    if (loginPage) { 
        loginPage.remove();   
        console.log("Modal removed from DOM");
    } else {
        console.log("Modal not found");
    }
}


/*  
 * DOCU: Checks the user's authentication status based on `window.name`.  
 * @returns {boolean} - Returns true if the user is authenticated, false otherwise.  
 * @throws {none} - Does not throw exceptions.  
 *  
 * Last Updated: 2026-02-17  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function checkAuthStatus() {
    if (window.name === "authenticated") {
        console.log("User is authenticated");
        return true;
    } else {
        console.log("User is NOT authenticated");
        return false;
    }
} 

/*  
 * DOCU: Displays a "Contact Message Sent" modal alert to inform the user that their message has been successfully sent.  
 *       The modal is created dynamically if it does not already exist and can be closed by clicking the button or the overlay.  
 * @returns {void} - This function does not return a value.  
 * @throws {none} - This function does not throw exceptions.  
 *  
 * Last Updated: 2026-02-18  
 * Author: Russel Jay Bayos  
 * Last Updated By: Russel Jay Bayos  
 */  
function showContactSentModal() {
    let existingModal = document.querySelector('.contactSentBackdrop');
    
    if (!existingModal) {
        const modalHTML = `
        <div class="contactSentBackdrop">
            <div class="contactSentBox">
                <figure>
                    <i class="fas fa-envelope-open-text"></i>
                </figure>
                <h3>Message Sent!</h3>
                <p>Your message has been successfully sent. We'll get back to you soon.</p>
                <button class="contactSentClose">Got It</button>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        existingModal = document.querySelector('.contactSentBackdrop');
    }

    existingModal.style.display = "flex";

    const closeBtn = existingModal.querySelector('.contactSentClose');
    closeBtn.addEventListener('click', () => {
        existingModal.style.display = "none";
    });

    existingModal.addEventListener('click', (e) => {
        if (e.target === existingModal) {
            existingModal.style.display = "none";
        }
    });
}


/*  
 * DOCU: Loads an authentication alert modal (login/signup prompt) from an external HTML file and appends it to the document.  
 * @param {string} modalPath - Path to the HTML file containing the auth alert modal. Defaults to "../Auth/authAlert.html".  
 * @returns {Promise<HTMLElement|null>} - Returns a promise that resolves with the appended alert box element, or null if not found.  
 * @throws {Error} - Throws an error if fetching the HTML file fails.  
 *  
 * Last Updated: 2026-02-18  
 * Author: Russel Jay Bayos  
 * Last Updated By: Russel Jay Bayos  
 */  
function loadauthAlert(modalPath = "../Auth/authAlert.html") {
    if (document.querySelector('.authAlertBackdrop')) return;

    return fetch(modalPath)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(data => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(data, 'text/html');

            const alertBox = doc.querySelector('.authAlertBackdrop');
            if (!alertBox) {
                console.error('Auth alert container not found.');
                return null;
            }

            document.body.appendChild(alertBox);

            const closeBtn = alertBox.querySelector('.authAlertClose');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    alertBox.remove();
                });
            }

            const loginBtn = alertBox.querySelector('.btnAlertLogin');
            if (loginBtn) {
                loginBtn.addEventListener('click', () => {
                    alertBox.remove();
                    loadAuthModal();
                });
            }

            const signupBtn = alertBox.querySelector('.btnAlertSignup');
            if (signupBtn) {
                signupBtn.addEventListener('click', () => {
                    alertBox.remove();
                    loadSignUpModal();
                });
            }

            return alertBox;
        })
        .catch(error => {
            console.error('Error loading auth alert:', error);
            throw error;
        });
}

/*  
 * DOCU: Loads and displays a temporary authentication success modal that auto-closes after a specified duration.  
 * @param {string} modalPath - Path to the HTML file containing the auth success modal. Defaults to "../Auth/authAlert.html".  
 * @param {number} duration - Time in milliseconds before the modal automatically closes. Defaults to 2000 ms.  
 * @returns {Promise<HTMLElement|null>} - Returns a promise that resolves with the appended success box element, or null if not found.  
 * @throws {Error} - Logs any errors encountered during fetching or parsing.  
 *  
 * Last Updated: 2026-02-18  
 * Author: Russel Jay Bayos  
 * Last Updated By: Russel Jay Bayos  
 */  
function loadAuthSuccess(modalPath = "../Auth/authAlert.html", duration = 2000) {
    if (document.querySelector('.authSuccessBackdrop')) return;

    return fetch(modalPath)
        .then(response => response.text())
        .then(data => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(data, 'text/html');

            const successBox = doc.querySelector('.authSuccessBackdrop');
            if (!successBox) {
                console.error('Auth success container not found.');
                return null;
            }

            document.body.appendChild(successBox);
            successBox.style.display = 'flex';
            document.body.style.overflow = 'hidden';

            setTimeout(() => {
                successBox.style.opacity = "0";
                successBox.style.transition = "opacity 0.4s ease";

                setTimeout(() => {
                    successBox.remove();
                    document.body.style.overflow = '';
                }, 400); 

            }, duration);

            return successBox;
        })
        .catch(err => console.error(err));
}

/*  
 * DOCU: Displays a signup success alert that auto-closes after a specified duration. Creates the modal dynamically if it does not exist.  
 * @param {string} message - Custom success message to display in the modal. Defaults to a standard signup success message.  
 * @param {number} duration - Time in milliseconds before the modal automatically closes. Defaults to 2000 ms.  
 * @returns {void} - This function does not return a value.  
 * @throws {none} - This function does not throw exceptions.  
 *  
 * Last Updated: 2026-02-18  
 * Author: Russel Jay Bayos  
 * Last Updated By: Russel Jay Bayos  
 */  
function showSignupSuccess(message = "Your account has been created successfully and you have been logged in automatically.", duration = 2000) {
    let successBackdrop = document.querySelector('.signupSuccessBackdrop');
    
    if (!successBackdrop) {
        successBackdrop = document.createElement('div');
        successBackdrop.classList.add('signupSuccessBackdrop');
        successBackdrop.innerHTML = `
            <div class="signupSuccessBox">
                <figure>
                    <i class="fas fa-check-circle"></i>
                </figure>
                <h3>Sign-Up Successful!</h3>
                <p>${message}</p>
            </div>
        `;
        document.body.appendChild(successBackdrop);
    } else {
        const msgEl = successBackdrop.querySelector('p');
        if (msgEl) msgEl.textContent = message;
    }

    successBackdrop.style.display = "flex";
    successBackdrop.style.opacity = "1";
    document.body.style.overflow = "hidden";

    setTimeout(() => {
        successBackdrop.style.opacity = "0";
        successBackdrop.style.transition = "opacity 0.4s ease";

        setTimeout(() => {
        successBackdrop.style.display = "none";
            document.body.style.overflow = "";
        }, 400); 

    }, duration);
}

/*  
 * DOCU: Loads and appends the login modal HTML to the document dynamically, including any scripts and CSS it references.  
 * @param {string} modalPath - Path to the HTML file containing the login modal. Defaults to "../Auth/Login.html".  
 * @returns {Promise<HTMLElement|null>} - Returns a promise that resolves with the appended login modal element, or null if not found.  
 * @throws {Error} - Throws an error if fetching the login page fails.  
 *  
 * Last Updated: 2026-02-18  
 * Author: Russel Jay Bayos  
 * Last Updated By: Russel Jay Bayos  
 */  
function loadAuthModal(modalPath = "../Auth/Login.html") {
    return fetch(modalPath)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(data => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(data, 'text/html');

            const loginPage = doc.querySelector('.modalBackdrop');
            if (loginPage) { 
                document.body.appendChild(loginPage);
            } else {
                console.error('Login page container not found in fetched HTML.');
                return null;
            }

            const scripts = doc.querySelectorAll('script');
            scripts.forEach(script => {
                const newScript = document.createElement('script');
                if (script.src) {
                    newScript.src = script.src;
                    newScript.async = false; 
                } else {
                    newScript.textContent = script.textContent;
                }
                document.body.appendChild(newScript);
            });

            const styles = doc.querySelectorAll('link[rel="stylesheet"]');
            styles.forEach(style => {
                const newLink = document.createElement('link');
                newLink.rel = 'stylesheet';
                newLink.href = style.href;
                document.head.append(newLink);
            });

            return loginPage; 
        })
        .catch(error => {
            console.error('Error loading login page:', error);
            throw error; 
        });
}


/*  
 * DOCU: Loads and displays the sign-up modal from an external HTML file, including its scripts and styles.  
 * @param {string} [modalPath="../Auth/SignUp.html"] - Path to the sign-up modal HTML file.  
 * @returns {Promise<HTMLElement|null>} - Resolves with the appended modal element if successful, or null if the container is not found.  
 * @throws {Error} - Throws an error if the fetch fails or HTTP response is not OK.  
 *  
 * Last Updated: 2026-02-17  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function loadSignUpModal(modalPath = "../Auth/SignUp.html") {
    return fetch(modalPath)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(data => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(data, 'text/html');

           
            const loginPage = doc.querySelector('.modalBackdrop');
            if (loginPage) { 
                 
                document.body.appendChild(loginPage);
            } else {
                console.error('Login page container not found in fetched HTML.');
                return null;
            }

           
            const scripts = doc.querySelectorAll('script');
            scripts.forEach(script => {
                const newScript = document.createElement('script');
                if (script.src) {
                    newScript.src = script.src;
                    newScript.async = false;  
                } else {
                    newScript.textContent = script.textContent;
                }
                document.body.appendChild(newScript);
            });

             
            const styles = doc.querySelectorAll('link[rel="stylesheet"]');
            styles.forEach(style => {
                const newLink = document.createElement('link');
                newLink.rel = 'stylesheet';
                newLink.href = style.href;
                document.head.append(newLink);
            });

            return loginPage;  
        })
        .catch(error => {
            console.error('Error loading login page:', error);
            throw error; 
        });
}

/*  
 * DOCU: Generates a 5-star rating HTML string based on a numeric rating value. 
 * 
 * @param {number} rating - The numeric rating value (e.g., 4.5) used to determine star display.
 * @returns {string} - A string of HTML <i> elements representing the star rating.
 * @throws {TypeError} - May throw an error if rating is not a number.
 *  
 * Last Updated: 2026-02-15  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.1;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fa-solid fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fa-solid fa-star-half-stroke"></i>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="fa-regular fa-star"></i>';
    }
    
    return stars;
}

/*  
 * DOCU: Displays a toast notification message on the screen. 
 * 
 * @param {string} message - The message text to display inside the toast notification.
 * @param {string} [type='Success'] - The type of toast notification (Success, Info, or Error).
 * @returns {void} - Does not return a value.
 * @throws {Error} - May throw an error if DOM manipulation fails.
 *  
 * Last Updated: 2026-02-15  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function showToast(message, type = 'Success') {
    const existingToast = document.querySelector('.toastNotification');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toastNotification toast${type}`;
    toast.innerHTML = `
        <div class="toastIcon">
            ${type === 'Success' ? `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
            ` : type === 'Info' ? `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="16" x2="12" y2="12"/>
                    <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
            ` : `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>
            `}
        </div>
        <div class="toastMessage">${message}</div>
        <button class="toastClose" onclick="this.parentElement.remove()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
        </button>
    `;

    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}


/*  
 * DOCU: Initializes the modal system by creating a single modal container
 *       and attaching it to the document body if it does not already exist.
 *       Prevents multiple initializations of the modal container.
 * 
 * @param {void} - This function does not accept parameters.
 * @returns {void} - Does not return a value.
 * @throws {ReferenceError} - May throw an error if modalInstance is not defined globally.
 *  
 * Last Updated: 2026-02-15  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function initializeModalSystem() {
    if (modalInstance) return; 
    
    const modalContainer = document.createElement('div');
    modalContainer.id = 'modalContainer';
    document.body.appendChild(modalContainer);
    
    modalInstance = modalContainer;
}


/**
 * DOCU: Displays a modal window that allows users to schedule or reschedule a test drive.
 * 
 * @param {number|string} carId - The unique identifier of the selected car used to retrieve its details from the carDatabase.
 * @param {Object|null} [existingBooking=null] - Optional booking object used to pre-fill the form when rescheduling.
 * @returns {void} - This function does not return a value.
 * @throws {Error} - May throw errors if carDatabase is undefined or DOM manipulation fails.
 *  
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */

function showTestDriveModal(carId, existingBooking = null) {
    if (!modalInstance) initializeModalSystem();
    
    const car = carDatabase.find(c => c.id === carId);
    if (!car) {
        showToast('Car not found', 'error');
        return;
    }
     
    window.currentCar = car;
    
    modalInstance.innerHTML = `
        <div class="modalOverlay active" id="testDriveModal">
            <div class="modalContent">
                <button class="modalClose" type="button" onclick="closeTestDriveModal()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 6L6 18M6 6l12 12"/>
                    </svg>
                </button>
                
                <div class="modalHeader">
                    <h2>${existingBooking ? 'Reschedule Test Drive' : 'Schedule Your Test Drive'}</h2>
                    <p class="modalSubtitle">${existingBooking ? `Update your booking for the ${car.model}` : `Experience the ${car.model} firsthand`}</p>
                </div>
                
                
                <form class="modalForm" id="testDriveForm" onsubmit="${existingBooking ? 'handleBookingUpdate(event)' : 'handleTestDriveSubmit(event)'}">
                    <div class="formRow">
                        <div class="formGroup">
                            <label for="firstName">First Name</label>
                            <input type="text" id="firstName" name="firstName" required placeholder="John" value="Russel" />
                        </div>
                        <div class="formGroup">
                            <label for="lastName">Last Name</label>
                            <input type="text" id="lastName" name="lastName" required placeholder="Doe" value="Bayos" />
                        </div>
                    </div>
                    
                    <div class="formGroup">
                        <label for="email">Email Address</label>
                        <input type="email" id="email" name="email" required placeholder="john.doe@example.com" />
                    </div>
                    
                    <div class="formGroup">
                        <label for="phone">Phone Number</label>
                        <input type="tel" id="phone" name="phone" required placeholder="+1 (555) 000-0000" />
                    </div>
                    
                    <div class="formRow">
                        <div class="formGroup">
                            <label for="preferredDate">Preferred Date</label>
                            <input type="date" id="preferredDate" name="preferredDate" required min="${new Date().toISOString().split('T')[0]}" />
                        </div>
                        <div class="formGroup">
                            <label for="preferredTime">Preferred Time</label>
                            <select id="preferredTime" name="preferredTime" required>
                                <option value="">Select time</option>
                                <option value="09:00">9:00 AM</option>
                                <option value="10:00">10:00 AM</option>
                                <option value="11:00">11:00 AM</option>
                                <option value="12:00">12:00 PM</option>
                                <option value="13:00">1:00 PM</option>
                                <option value="14:00">2:00 PM</option>
                                <option value="15:00">3:00 PM</option>
                                <option value="16:00">4:00 PM</option>
                                <option value="17:00">5:00 PM</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="formGroup">
                        <label for="location">Preferred Location</label>
                        <select id="location" name="location" required>
                            <option value="">Select dealership</option>
                            <option value="downtown">Downtown Showroom</option>
                            <option value="northside">Northside Location</option>
                            <option value="westend">West End Dealership</option>
                        </select>
                    </div>
                    
                    <div class="formGroup">
                        <label for="message">Additional Notes (Optional)</label>
                        <textarea id="message" name="message" rows="3" placeholder="Any specific requirements or questions?"></textarea>
                    </div>
                    
                   <button type="submit" class="btnSubmit">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                        ${existingBooking ? 'Save Changes' : 'Submit Request'}
                    </button>
                </form>
            </div>
        </div>
    `;
    
    document.body.style.overflow = 'hidden';
    
    const overlay = document.getElementById('testDriveModal');
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeTestDriveModal();
        }
    });
    
    const escapeHandler = (e) => {
        if (e.key === 'Escape') {
            closeTestDriveModal();
            document.removeEventListener('keydown', escapeHandler);
        }
    };

    if (existingBooking) {
        document.getElementById('firstName').value  = existingBooking.firstName  || '';
        document.getElementById('lastName').value   = existingBooking.lastName   || '';
        document.getElementById('email').value      = existingBooking.email      || '';
        document.getElementById('phone').value      = existingBooking.phone      || '';
        document.getElementById('preferredDate').value = existingBooking.preferredDate || '';
        document.getElementById('preferredTime').value = existingBooking.preferredTime || '';
        document.getElementById('location').value   = existingBooking.location   || '';
        document.getElementById('message').value    = existingBooking.message    || '';
    }else{
        console.log("no existing");
    }


    document.addEventListener('keydown', escapeHandler);
}

/*  
 * DOCU: Closes the Test Drive modal by clearing its content  
 * 
 * @param {void} - This function does not accept parameters.
 * @returns {void} - Does not return a value.
 * @throws {Error} - May throw an error if modalInstance is undefined or DOM manipulation fails.
 *  
 * Last Updated: 2026-02-15  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function closeTestDriveModal() {
    if (modalInstance) {
        modalInstance.innerHTML = '';
    }
    document.body.style.overflow = '';
}


/*  
 * DOCU: Handles the submission of the Test Drive scheduling form. 
 * 
 * @param {Event} event - The form submission event object used to prevent default behavior.
 * @returns {void} - Does not return a value.
 * @throws {Error} - May throw errors if required car data is missing or DOM elements are not found.
 *  
 * Last Updated: 2026-02-15  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function handleTestDriveSubmit(event) {

    event.preventDefault();

    const getValue = (id) => document.getElementById(id).value.trim();

    const data = {
        firstName: getValue('firstName'),
        lastName: getValue('lastName'),
        email: getValue('email'),
        phone: getValue('phone'),
        preferredDate: getValue('preferredDate'),
        preferredTime: getValue('preferredTime'),
        location: getValue('location'),
        message: getValue('message'),
        carId: window.currentCar?.id,
        carModel: window.currentCar?.model,
        carPrice: window.currentCar?.price
    };

    if (!data.carId || !data.carModel) {
        showToast('Car information is missing. Please try again.', 'Error');
        return;
    }

    const errors = [];

    const validate = (condition, message) => {
        if (!condition) {
            errors.push(message); 
        }
    };

    validate(data.firstName.length >= 2 && data.firstName.length <= 50,
        'First name must be between 2-50 characters', 'firstName');

    validate(data.lastName.length >= 2 && data.lastName.length <= 50,
        'Last name must be between 2-50 characters', 'lastName');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    validate(emailRegex.test(data.email),
        'Please enter a valid email address', 'email');

    const phoneRegex = /^[\d\s\-+()]{10,20}$/;
    validate(phoneRegex.test(data.phone.replace(/\s/g, '')),
        'Please enter a valid phone number (10-20 digits)', 'phone');

    if (data.preferredDate) {
        const selected = new Date(data.preferredDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const max = new Date();
        max.setMonth(max.getMonth() + 3);

        validate(selected >= today,
            'Preferred date cannot be in the past', 'preferredDate');

        validate(selected <= max,
            'Preferred date cannot be more than 3 months in advance', 'preferredDate');
    } else {
        validate(false, 'Preferred date is required', 'preferredDate');
    }

    if (data.preferredTime) {
        const hour = parseInt(data.preferredTime.split(':')[0]);
        validate(hour >= 9 && hour < 18,
            'Preferred time must be between 9:00 AM and 6:00 PM',
            'preferredTime');
    } else {
        validate(false, 'Preferred time is required', 'preferredTime');
    }

    validate(data.location, 'Please select a location', 'location');

    validate(data.message.length <= 500,
        'Message must be less than 500 characters', 'message');

    if (errors.length) {
        showToast(errors.join('<br>'), 'Error');
        return;
    }

    const submitBtn = event.target.querySelector('.btnSubmit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span style="opacity: 0.7;">Processing...</span>';
    submitBtn.disabled = true;

    setTimeout(() => {
        closeTestDriveModal();
        console.log('Test drive booking submitted:', data);

        showToast(`Test drive booked for ${window.currentCar.model}!`, 'Success');
        

        setTimeout(() => {
            showSuccessModal(window.currentCar.model);
        }, 300);

        resetTestDriveForm();
    }, 1000);
}


function resetTestDriveForm() {
    const form = document.getElementById('testDriveForm');
    if (form) {
        form.reset();
        
        // Remove any error classes
        const errorFields = form.querySelectorAll('.error');
        errorFields.forEach(field => field.classList.remove('error'));
    }
}
  
 
/*  
 * DOCU: Displays a success confirmation modal after a test drive request 
 *       has been successfully submitted.  
 * @param {string} carModel - The name or model of the car used to personalize the success message.
 * @returns {void} - Does not return a value.
 * @throws {Error} - May throw errors if modalInstance is undefined or DOM manipulation fails.
 *  
 * Last Updated: 2026-02-15  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function showSuccessModal(carModel) {
    if (!modalInstance) initializeModalSystem();
    
    modalInstance.innerHTML = `
        <div class="modalOverlay active" id="successModal">
            <div class="modalContent successContent">
                <button class="modalClose" type="button" onclick="closeSuccessModal()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 6L6 18M6 6l12 12"/>
                    </svg>
                </button>
                
                <div class="successIcon">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                </div>
                
                <h2>Test Drive Request Submitted!</h2>
                <p class="successMessage">
                    Thank you for your interest in the ${carModel}. 
                    Our team will contact you within 24 hours to confirm your test drive appointment.
                </p>
                
                <div class="successDetails">
                    <p><strong>What's Next?</strong></p>
                    <ul>
                        <li>Check your email for confirmation</li>
                        <li>Our sales team will call to finalize details</li>
                        <li>Bring a valid driver's license on the day</li>
                    </ul>
                </div>
                
                <button type="button" class="btnSubmit" onclick="closeSuccessModal()">Got It</button>
            </div>
        </div>
    `;
    
    document.body.style.overflow = 'hidden';
    
    const overlay = document.getElementById('successModal');
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeSuccessModal();
        }
    });
}


/*  
 * DOCU: Closes the success confirmation modal 
 * @param {void} - This function does not accept parameters.
 * @returns {void} - Does not return a value.
 * @throws {Error} - May throw errors if modalInstance is undefined.
 *  
 * Last Updated: 2026-02-15  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function closeSuccessModal() {
    if (modalInstance) {
        modalInstance.innerHTML = '';
    }
    document.body.style.overflow = '';
}

 
/*  
 * DOCU: Displays a reusable confirmation modal with customizable title, message, buttons, and callbacks.  
 * @param {Object} options - Configuration options for the modal.  
 * @param {string} [options.title='Confirm Action'] - Title text of the modal.  
 * @param {string} [options.message='Are you sure you want to proceed?'] - Message body of the modal.  
 * @param {string} [options.confirmText='Delete'] - Text for the confirm action button.  
 * @param {string} [options.cancelText='Cancel'] - Text for the cancel button.   
 * @param {function} [options.onConfirm=() => {}] - Callback executed when the confirm button is clicked.  
 * @param {function} [options.onCancel=() => {}] - Callback executed when the cancel button or overlay is clicked.  
 * @returns {void} - Does not return a value.  
 * @throws {none} - This function does not throw exceptions.  
 *  
 * Last Updated: 2026-02-17  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function showConfirmationModal(options) {
    const {
        title = 'Confirm Action',
        message = 'Are you sure you want to proceed?',
        confirmText = 'Delete',
        cancelText = 'Cancel',
        type = 'danger',
        onConfirm = () => {},
        onCancel = () => {}
    } = options;

    if (!confirmationModalInstance) {
        confirmationModalInstance = document.createElement('div');
        confirmationModalInstance.id = 'confirmationModalContainer';
        document.body.appendChild(confirmationModalInstance);
    }

    confirmationModalInstance.innerHTML = `
        <div class="confirmationModalOverlay active" id="confirmationModal">
            <div class="confirmationModalContent">
                <div class="confirmationModalIcon confirmDanger">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="15" y1="9" x2="9" y2="15"/>
                        <line x1="9" y1="9" x2="15" y2="15"/>
                    </svg>
                </div>
                
                <h2 class="confirmationModalTitle">${title}</h2>
                <p class="confirmationModalMessage">${message}</p>
                
                <div class="confirmationModalActions">
                    <button type="button" class="btnPageView" id="confirmCancelBtn">
                        ${cancelText}
                    </button>
                    <button type="button" class="btnPageCancel confirmDanger" id="confirmActionBtn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            <line x1="10" y1="11" x2="10" y2="17"/>
                            <line x1="14" y1="11" x2="14" y2="17"/>
                        </svg>
                        ${confirmText}
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.style.overflow = 'hidden';

    const overlay = document.getElementById('confirmationModal');
    const cancelBtn = document.getElementById('confirmCancelBtn');
    const actionBtn = document.getElementById('confirmActionBtn');

    const handleCancel = () => {
        closeConfirmationModal();
        onCancel();
    };

    const handleConfirm = () => {
        closeConfirmationModal();
        onConfirm();
    };

    cancelBtn.addEventListener('click', handleCancel);
    actionBtn.addEventListener('click', handleConfirm);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            handleCancel();
        }
    }); 
}

/*  
 * DOCU: Closes the currently open confirmation modal and restores body scroll.  
 * @returns {void} - Does not return a value.  
 * @throws {none} - This function does not throw exceptions.  
 *  
 * Last Updated: 2026-02-17  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function closeConfirmationModal() {
    if (confirmationModalInstance) {
        confirmationModalInstance.innerHTML = '';
    }
    document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
    if (!confirmationModalInstance) {
        confirmationModalInstance = document.createElement('div');
        confirmationModalInstance.id = 'confirmationModalContainer';
        document.body.appendChild(confirmationModalInstance);
    } 
    initializeModalSystem();

    const pagesToShowNav = [
        '/FrontEnd/CarPage/carPage.html',  
    ];

    const intervalId = setInterval(() => {
        const navSearchWrap = document.querySelector('.navSearchWrap');
        
        const navLinks = document.querySelectorAll('.navLinks a');
        const currentPath = window.location.pathname;

        if (navSearchWrap) {
            if (pagesToShowNav.includes(window.location.pathname)) {
                navSearchWrap.style.visibility = 'visible';
            } else {
                navSearchWrap.style.visibility = 'hidden';
            }

            clearInterval(intervalId); 
        }

        console.log('Current page pathname:', currentPath);

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            
            const keyword = href.split('/').pop(); 
            console.log('Checking keyword:', keyword);

            if (currentPath.includes(keyword)) {
                link.classList.add('active');
                console.log('Added active class to:', href);
            }
        });
    }, 100); 
});


 