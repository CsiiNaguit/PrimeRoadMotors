/*  
 * DOCU: Loads the header HTML fragment and replaces the current header element in the DOM.  
 *       Also inserts side navigation and overlay elements and initializes header interactions.  
 * @returns {void}  
 * @throws {Error} - Logs an error if header HTML cannot be fetched.  
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */  

fetch('../header.html')
    .then(response => response.text())
    .then(data => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(data, 'text/html');

        const newHeader = doc.querySelector('header');
        const currentHeader = document.querySelector('header');

        if (newHeader && currentHeader) {
            currentHeader.replaceWith(newHeader);
        }

        const sideNav = doc.querySelector('.sideNav');
        if (sideNav) {
            document.body.insertAdjacentElement('beforeend', sideNav);
        }
         
        const overlay = doc.querySelector('.overlay');
        if (overlay) {
            document.body.insertAdjacentElement('beforeend', overlay);
        }
         
        initializeHeader();
    })
    .catch(error => console.error('Error loading header:', error));

/*  
 * DOCU: Loads the footer HTML fragment and injects it into the page footer.  
 * @returns {void}  
 * @throws {Error} - Logs an error if footer HTML cannot be fetched.  
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */  

fetch('../footer.html')
    .then(response => response.text())
    .then(data => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(data, 'text/html');

        const footerContent = doc.querySelector('footer').innerHTML;
        document.querySelector('footer').innerHTML = footerContent;
    })
    .catch(error => console.error('Error loading footer:', error));

/*  
 * DOCU: Initializes the website header navigation system   
 * @param {void} - This function does not accept parameters.
 * @returns {void} - Does not return a value.
 * @throws {Error} - Logs an error if required header elements are not found in the DOM.
 *  
 * Last Updated: 2026-02-15  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function initializeHeader() {
    const hamburger = document.querySelector('.hamburger');
    const sideNav = document.querySelector('.sideNav');
    const overlay = document.querySelector('.overlay');
    const sideNavClose = document.querySelector('.sideNavClose');

    if (!hamburger || !sideNav || !overlay) {
        console.error('Header elements not found');
        return;
    }

    /*  
     * DOCU: Toggles the visibility state of the hamburger menu,
     *       side navigation panel, and overlay  
     * @param {void} - This function does not accept parameters.
     * @returns {void} - Does not return a value.
     * @throws {void} - No explicit exceptions thrown.
     *  
     * Last Updated: 2026-02-15  
     * Author: Cyrus Carbungco  
     * Last Updated By: Cyrus Carbungco  
     */
    function toggleMenu() {
        hamburger.classList.toggle('active');
        sideNav.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = sideNav.classList.contains('active') ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);
     
    if (sideNavClose) {
        sideNavClose.addEventListener('click', toggleMenu);
    }
     
    document.querySelectorAll('.sideNav a').forEach(link => {
        link.addEventListener('click', toggleMenu);
    });
    
    const profileBtn = document.querySelector(".profileBtn");
    const dropdown = document.querySelector(".profileDropdown");

    if (profileBtn && dropdown) {
        profileBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            dropdown.classList.toggle("active");
        });
        document.addEventListener("click", () => {
            dropdown.classList.remove("active");
        });
        updateDropdown();
    }

    const myTestDrive = document.getElementById("testDriveHeader");
    if (myTestDrive) {
        myTestDrive.addEventListener("click", (e) => {
            e.preventDefault();
            if (checkAuthStatus()) {
                window.location.href = "../CarPage/bookings.html";
            } else {
                loadauthAlert();
            }
        });
    }

    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {   
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

}

