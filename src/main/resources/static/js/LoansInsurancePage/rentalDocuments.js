/*  
 * DOCU: Displays a temporary submission success message, reveals the car table, 
 * and enables all rent buttons after form submission.  
 * @param {Event} event - The form submission event object  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
function showSubmissionNotification(event) {
    event.preventDefault(); 
    document.getElementById("successMessage").style.display = "block"; 
    setTimeout(function () {
        document.getElementById("successMessage").style.display = "none"; 
    }, 5000);

    document.getElementById("carTable").style.display = "block"; 
    const rentButtons = document.querySelectorAll(".rentButton");
    rentButtons.forEach(button => {
        button.disabled = false; 
    });
}


/*  
 * DOCU: Confirms selected car for rental, disables all other rent buttons, 
 * and removes the selected row from the table display.  
 * @param {HTMLButtonElement} button - The clicked rent button element  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
function confirmCarSelection(button) {
    const rowElement = button.closest("tr"); 
    showToast("You have selected the car for rental!");

    button.disabled = true;
    button.innerText = "Selected"; 

    const rentButtons = document.querySelectorAll(".rentButton");
    rentButtons.forEach(btn => {
        if (btn !== button) {
            btn.disabled = true; 
        }
    });

    rowElement.style.display = "none";
}


/*  
 * DOCU: Creates and displays a temporary toast notification message on the screen.  
 * @param {string} message - The message text to display in the toast notification  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos
 */
function showToast(message) {
    const toast = document.createElement("div");
    toast.classList.add("toast");
    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(function () {
        toast.remove(); 
    }, 3000);
}
