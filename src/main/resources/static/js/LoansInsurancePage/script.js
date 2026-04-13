/*  
 * DOCU: Selects primary navigation elements and form references used across the page.  
 * @param {NodeList} menuItems - Navigation menu anchor elements  
 * @param {HTMLFormElement} form - Rental document form element  
 * @param {HTMLElement} successMessage - Success message container  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
const menuItems = document.querySelectorAll('.navbar ul li a');
const form = document.getElementById("rental-doc-form");
const successMessage = document.getElementById("success-message");


/*  
 * DOCU: Attaches click navigation behavior to card elements using their data-link attribute.  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
document.querySelectorAll('.card').forEach(item => {
    item.addEventListener('click', function () {
        const page = this.getAttribute('data-link');
        if (page) {
            window.location.href = page;
        }
    });
});


/*  
 * DOCU: Closes the mobile navigation menu when a menu item is clicked.  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        const navbar = document.querySelector('.navbar ul');
        navbar.classList.remove('active');
    });
});


/*  
 * DOCU: Closes the navigation menu when clicking outside of the navbar or hamburger menu.  
 * @param {MouseEvent} e - Click event object  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
document.addEventListener('click', function (e) {
    const navbar = document.querySelector('.navbar ul');
    const hamburgerMenu = document.querySelector('.hamburger-menu');

    if (!navbar.contains(e.target) && !hamburgerMenu.contains(e.target)) {
        navbar.classList.remove('active');
    }
});


/*  
 * DOCU: Handles loan application form submission and displays success notification.  
 * @param {Event} event - Form submission event  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
document.getElementById("loanApplicationForm").addEventListener("submit", function (event) {
    event.preventDefault(); 
    document.getElementById("successNotification").style.display = "block";
});


/*  
 * DOCU: Handles government ID form submission and displays success notification.  
 * @param {Event} event - Form submission event  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
document.getElementById("govIdForm").addEventListener("submit", function (event) {
    event.preventDefault(); 
    document.getElementById("successNotification").style.display = "block";
});


/*  
 * DOCU: Toggles the visibility of the mobile navigation menu.  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
function toggleMenu() {
    const navbar = document.querySelector('.navbar ul');
    navbar.classList.toggle('active');
}


/*  
 * DOCU: Displays car details inside a popup modal including name, price, image, and description.  
 * @param {string} carName - Name of the car  
 * @param {string} carModel - Model of the car  
 * @param {string} carPrice - Rental or sale price of the car  
 * @param {string} carDescription - Description of the car  
 * @param {string} carImage - Image source URL of the car  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
function showCarDetails(carName, carModel, carPrice, carDescription, carImage) {
    document.getElementById('car-popup-name').innerText = carName + ' - ' + carModel;
    document.getElementById('car-popup-price').innerText = 'Price: ' + carPrice;
    document.getElementById('car-popup-img').src = carImage;
    document.getElementById('car-popup-description').innerText = carDescription;
    document.getElementById('car-details-popup').style.display = 'block';
}


/*  
 * DOCU: Closes the car details popup modal.  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
function closePopup() {
    document.getElementById('car-details-popup').style.display = 'none';
}


/*  
 * DOCU: Handles car rental confirmation and displays alert message based on user choice.  
 * @param {boolean} isRent - Indicates whether the user confirmed the rental  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
function rentCar(isRent) {
    if (isRent) {
        alert("Congrats! You have a new car!");
    } else {
        alert("You can choose another car.");
    }
    closePopup();
}


/*  
 * DOCU: Handles rental document form submission and displays success message.  
 * @param {Event} event - Form submission event  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
form.addEventListener("submit", function (event) {
    event.preventDefault();
    successMessage.style.display = "block";
});
