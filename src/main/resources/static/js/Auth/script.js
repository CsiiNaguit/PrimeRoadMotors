
/*  
 * DOCU: Initializes modal element references and form references used for authentication.  
 * @param {HTMLElement} signupBtn2 - Button that opens the Sign Up modal  
 * @param {HTMLElement} signinBtn2 - Button that opens the Sign In modal  
 * @param {HTMLElement} closeBtn - Button that closes the modal  
 * @param {HTMLElement} backdrop - Modal overlay background  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Cyrus Carbungco  
 * Last Updated By: Russel Jay Bayos  
 */
var signupBtn2 = document.getElementById('signupBtn2');
var signinBtn2 = document.getElementById('signinBtn2'); 
var closeBtn = document.getElementById('closeModal');
var backdrop = document.querySelector('.modalBackdrop');
var loginPage = document.getElementById('loginPage');
var signupPage = document.getElementById('signupPage');
var loginForm = document.getElementById("loginForm");
var signupForm = document.getElementById("signupForm");


/*  
 * DOCU: Defines validation configuration for login form fields.  
 * @param {Array} loginFields - List of login field validation rules  
 * @returns {Array} - Validation configuration array  
 *  
 * Last Updated: 2026-02-19  
 * Author: Cyrus Carbungco  
 * Last Updated By: Russel Jay Bayos  
 */
var loginFields = [
    { id: "email", validator: validators.checkEmail, errorId: "emailError" },
    { id: "password", validator: validators.checkPassword2, errorId: "passwordError" }
];


/*  
 * DOCU: Defines validation configuration for signup form fields including password confirmation.  
 * @param {Array} signupFields - List of signup field validation rules  
 * @returns {Array} - Validation configuration array  
 *  
 * Last Updated: 2026-02-19  
 * Author: Cyrus Carbungco  
 * Last Updated By: Russel Jay Bayos  
 */
var signupFields = [
    { 
        id: "fName", 
        validator: function(val) { 
            return validators.checkName(val, "First name"); 
        }, 
        errorId: "fNameError" 
    },
    { 
        id: "lName", 
        validator: function(val) { 
            return validators.checkName(val, "Last name"); 
        }, 
        errorId: "lNameError" 
    },
    { id: "signupEmail", validator: validators.checkEmail, errorId: "signupEmailError" },
    { id: "signupPassword", validator: validators.checkPassword, errorId: "signupPasswordError" },
    { 
        id: "confirmPassword", 
        validator: function(val) {
            var passEl = document.getElementById("signupPassword");
            var passVal = passEl ? passEl.value.trim() : "";
            return validators.checkConfirmPassword(passVal, val);
        }, 
        errorId: "confirmPasswordError" 
    }
];


/*  
 * DOCU: Attaches click event listeners to modal containers to prevent event bubbling.  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Cyrus Carbungco  
 * Last Updated By: Russel Jay Bayos  
 */
signupPage?.addEventListener('click', (event) => {
    event.stopPropagation();
});

loginPage?.addEventListener('click', (event) => {
    event.stopPropagation();
});

signupBtn2?.addEventListener('click', () => {
    closeModal();
    loadSignUpModal();
});

// Open Sign In modal
signinBtn2?.addEventListener('click', () => {
    closeModal();
    loadAuthModal();
});

closeBtn?.addEventListener('click', closeModal);
backdrop.addEventListener('click', closeModal);


/*  
 * DOCU: Handles password visibility toggle for all password input fields.  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Cyrus Carbungco  
 * Last Updated By: Russel Jay Bayos 
 */
document.querySelectorAll(".toggle-password").forEach(icon => {
    icon.addEventListener("click", function () {
        const targetId = this.getAttribute("data-target");
        const input = document.getElementById(targetId);

        if (input.type === "password") {
            input.type = "text";
            this.classList.remove("fa-eye-slash");
            this.classList.add("fa-eye");
        } else {
            input.type = "password";
            this.classList.remove("fa-eye");
            this.classList.add("fa-eye-slash");
        }
    });
});


/*  
 * DOCU: Handles login form submission, validation, authentication state update, and UI refresh.  
 * @param {Event} e - Form submission event  
 * @returns {void}  
 * @throws {ValidationError} - If login validation fails  
 *  
 * Last Updated: 2026-02-19  
 * Author: Cyrus Carbungco  
 * Last Updated By: Russel Jay Bayos  
 */
if (loginForm) {
    loginForm.onsubmit = function(e) {
        e.preventDefault();
        
        var errorIds = [];
        for (var i = 0; i < loginFields.length; i++) {
            errorIds.push(loginFields[i].errorId);
        }
        clearErrors(errorIds);
        
        var isValid = true;
        for (var i = 0; i < loginFields.length; i++) {
            var field = loginFields[i];
            var inputEl = document.getElementById(field.id);
            var value = inputEl ? inputEl.value.trim() : "";
            var error = field.validator(value);
            
            if (error !== "") {
                showError(field.errorId, error);
                isValid = false;
            }
        }
        
        if (isValid) {
            window.name = "authenticated";

            const loginModal = document.querySelector('.modalBackdrop');
            if (loginModal) {
                loginModal.remove();
                document.body.style.overflow = '';
            } 

            updateDropdown();
            loadAuthSuccess();
            renderCars();
        }
    };
}


/*  
 * DOCU: Handles signup form submission, validation, terms agreement check, and authentication state update.  
 * @param {Event} e - Form submission event  
 * @returns {void}  
 * @throws {ValidationError} - If signup validation fails  
 *  
 * Last Updated: 2026-02-19  
 * Author: Cyrus Carbungco  
 * Last Updated By: Russel Jay Bayos  
 */
if (signupForm) {
    signupForm.onsubmit = function(e) {
        e.preventDefault();
        
        var errorIds = [];
        for (var i = 0; i < signupFields.length; i++) {
            errorIds.push(signupFields[i].errorId);
        }
        errorIds.push("termsError");
        clearErrors(errorIds);
        
        var isValid = true;
        for (var i = 0; i < signupFields.length; i++) {
            var field = signupFields[i];
            var inputEl = document.getElementById(field.id);
            var value = inputEl ? inputEl.value.trim() : "";
            var error = field.validator(value);
            
            if (error !== "") {
                showError(field.errorId, error);
                isValid = false;
            }
        }
        
        var termsEl = document.getElementById("terms");
        var termsAccepted = termsEl ? termsEl.checked : false;
        if (!termsAccepted) {
            showError("termsError", "You must agree to the Terms & Conditions");
            isValid = false;
        }
        
        if (isValid) {
            window.name = "authenticated";
            const loginModal = document.querySelector('.modalBackdrop');
            if (loginModal) {
                loginModal.remove();
                document.body.style.overflow = '';
            } 
            
            updateDropdown();
            showSignupSuccess();
        }
    };
}

// Simple error display function
/*  
 * DOCU: Displays an error message for a  input field and highlights the field if there is an error.  
 * @param {string} elementId - The ID of the error display element.  
 * @param {string} message - The error message to display. If empty, the error is cleared.  
 * @returns {void} - This function does not return a value.  
 * @throws {none} - This function does not throw exceptions.  
 *  
 * Last Updated: 2026-02-17  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function showError(elementId, message) {
    var errorEl = document.getElementById(elementId);
    if (errorEl) {
        errorEl.innerHTML = message;
    }
    
    var inputId = elementId.replace("Error", "");
    var inputEl = document.getElementById(inputId);
    if (inputEl) {
        if (message !== "") {
            inputEl.style.borderColor = "red";
        } else {
            inputEl.style.borderColor = "";
        }
    }
}

/*  
 * DOCU: Clears error messages for multiple input fields.  
 * @param {Array<string>} errorIds - An array of IDs of the error display elements to clear.  
 * @returns {void} - This function does not return a value.  
 * @throws {none} - This function does not throw exceptions.  
 *  
 * Last Updated: 2026-02-17  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function clearErrors(errorIds) {
    for (var i = 0; i < errorIds.length; i++) {
        showError(errorIds[i], "");
    }
}

/*  
 * DOCU: Sets up real-time validation for input fields, calling the field-specific validator on blur.  
 * @param {Array<Object>} fields - Array of field objects, each containing:  
 *    - id {string} - The input element's ID.  
 *    - errorId {string} - The ID of the corresponding error display element.  
 *    - validator {function} - Function that receives the field value and returns an error message.  
 * @returns {void} - This function does not return a value.  
 * @throws {none} - This function does not throw exceptions.  
 *  
 * Last Updated: 2026-02-17  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function setupValidation(fields) {
    for (var i = 0; i < fields.length; i++) {
        var field = fields[i];
        var inputEl = document.getElementById(field.id);
        
        if (inputEl) {
            inputEl.onblur = function(f) {
                return function() {
                    var value = this.value.trim();
                    showError(f.errorId, f.validator(value));
                };
            }(field);
        }
    }
}


