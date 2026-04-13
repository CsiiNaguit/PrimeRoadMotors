const mainForm = document.getElementById('mainForm');

/*  
 * DOCU: Handles the contact form submission. Prevents default reload,
 *       checks authentication status, then either shows the sent confirmation
 *       modal or loads the auth alert, and resets the form afterward.
 *  
 * Last Updated: 2026-02-18  
 * Author: Princess  
 */
if (mainForm) {
    mainForm.addEventListener('submit', function (e) {
        e.preventDefault();

        checkAuthStatus() ? showContactSentModal() : loadauthAlert();

        mainForm.reset();
    });
}

const faqQuestions = {
    "Product Information & Availability": [
        {
            question: "Are the prices shown on the website inclusive of taxes?",
            answer: "Yes, all prices listed are Suggested Retail Prices (SRP) and already include VAT."
        },
        {
            question: "How often do you update your vehicle inventory?",
            answer: "Our product listing is updated in real-time. If a car is marked as \"Out of Stock,\" it means the current allotment is already reserved."
        },
        {
            question: "Do you provide the full specifications for each car?",
            answer: "Yes, Once you click on a car from our inventory, you will be taken to its Detail Page. Here, you can immediately see the Quick Specs (like Fuel Type, Top Speed, and Capacity) right beside the car image. If you scroll down, you'll find the Full Description, Customer Reviews, and even Recommendations for similar vehicles."
        },
        {
            question: "Are the images on the website the actual units?",
            answer: "The images are high-resolution professional shots of the specific model and variant. Actual color may vary slightly due to lighting."
        }
    ],
    "My Garage & Selection Process": [
        {
            question: "What is \"Add to Garage\"?",
            answer: "The \"Add to Garage\" feature allows you to save and shortlist your favorite car models while you browse. Think of it as your personal showroom where you can compare different units before making a final choice."
        },
        {
            question: "How many cars can I save in My Garage?",
            answer: "You can add up to 5 different vehicles to your Garage at a time. This helps you keep a focused list of the cars you are seriously considering for purchase."
        },
        {
            question: "Will the price change if I leave a car in My Garage for too long?",
            answer: "Saving a car in your Garage does not lock in the price. The total price will update dynamically if there are any changes in the manufacturer's SRP or current promos while the unit is in your list."
        },
        {
            question: "How do I remove a vehicle I'm no longer interested in?",
            answer: "Simply open your Garage modal and click the \"Remove\" icon. Your Garage will automatically refresh, and the \"Total Value\" of your selection will be updated."
        },
        {
            question: "What happens if I empty my Garage?",
            answer: "If you haven't added any vehicles yet, you will see a \"Your Garage is empty\" message. You can head back to our car listing and start adding your dream cars."
        }
    ],
    "Test Drive Scheduling & Requirements": [
        {
            question: "How do I book a test drive for my favorite car?",
            answer: "Simply click the \"Test Drive\" button on the detailed car page. A modal will appear where you can provide your contact details and preferred schedule."
        },
        {
            question: "What documents should I bring for the test drive?",
            answer: "You only need to present a valid Driver's License and one government-issued ID upon arrival at your selected location."
        },
        {
            question: "Can I choose the time and location for the test drive?",
            answer: "Yes, the schedule form allows you to select your \"Preferred Date,\" \"Preferred Time,\" and \"Preferred Location\" for your convenience."
        },
        {
            question: "Is there a confirmation for my request?",
            answer: "Once you click \"Submit Request\", our team will review your details and send a confirmation via the email address you provided."
        },
        {
            question: "Can I add specific requests for the test drive?",
            answer: "Yes, you can use the \"Additional Notes\" field in the form to mention any specific requirements or questions you have before the drive."
        }
    ],
    "Loans & Insurance": [
        {
            question: "What kind of loan services do you offer?",
            answer: "We provide quick approvals and flexible terms for personal, business, or education-related vehicle needs."
        },
        {
            question: "What are the key benefits of applying for a loan through your site?",
            answer: "Our partners offer competitive interest rates and dedicated support to guide you through every step of the process."
        },
        {
            question: "What documents should I prepare for a loan application?",
            answer: "You should have your Government IDs, Business/Employment & Salary Documents, and Rental Documentation ready."
        },
        {
            question: "Is there a specific form I need to fill out for the bank?",
            answer: "Yes, you will need to complete the Loan Application Forms provided in our Loans section."
        },
        {
            question: "Can I get insurance through this platform as well?",
            answer: "Yes, our Loans & Insurance page is designed to help you reach your goals by providing both financing and protective coverage options."
        }
    ]
};

const faqList = document.querySelector('.faqList');
const faqContent = document.querySelector('.faqContent');

window.matchMedia('(min-width: 1025px)').addEventListener('change', () => {
    faqList.querySelectorAll('.faqItem').forEach(item => item.remove());
    faqContent.innerHTML = '';
    resetAllCategoryArrows();
});

/*  
 * DOCU: Populate the FAQ category list and creates clickable category buttons from the faqQuestions object.
 *  
 * Last Updated: 2026-02-14  
 * Author: Rexie  
 */
function populateFaqList() {
    faqList.innerHTML = '';

    Object.keys(faqQuestions).forEach(category => {
        const li = document.createElement('li');
        li.className = 'faqCategory';
        li.setAttribute('data-category', category);
        li.innerHTML = `
            <p>${category}</p>
            <img src="../Assets/CustomerServicePage/arrow-right.png" alt="arrow icon">
        `;

        li.addEventListener('click', () => {
            toggleCategory(li);
        });

        faqList.appendChild(li);
    });
}

const isDesktop = () => window.matchMedia('(min-width: 1025px)').matches;

/*  
 * DOCU: Toggle category selection and display corresponding questions and handles both desktop and mobile layouts.
 * @param {HTMLElement} li - The faqCategory element that was clicked.
 *  
 * Last Updated: 2026-02-14  
 * Author: Rexie  
 */
function toggleCategory(li) {
    const currentCategory = li.getAttribute('data-category');
    const arrow = li.querySelector('img');
    const questions = faqQuestions[currentCategory];
    const categoryIndex = Array.from(faqList.children).indexOf(li);

    faqList.querySelectorAll('.faqCategory').forEach(category => category.classList.remove('selected'));
    li.classList.add('selected');

    if (isDesktop()) {
        faqContent.innerHTML = '';
        arrow.classList.remove('arrowNormal');
        arrow.classList.add('arrowRotated');
        displayQuestions(faqContent, questions, currentCategory, categoryIndex);
    } else {
        const existingQuestions = faqList.querySelectorAll(`.faqItem[data-category="${currentCategory}"]`);

        if (existingQuestions.length > 0) {
            existingQuestions.forEach(question => question.remove());
            arrow.classList.remove('arrowRotated');
            arrow.classList.add('arrowNormal');
            return;
        }

        closeAllQuestions();
        li.classList.add('selected');
        arrow.classList.remove('arrowNormal');
        arrow.classList.add('arrowRotated');

        displayQuestions(faqList, questions, currentCategory, categoryIndex);
    }
}

/*  
 * DOCU: Reset all category arrow icons to normal rotation state.
 *  
 * Last Updated: 2026-02-14  
 * Author: Rexie  
 */
function resetAllCategoryArrows() {
    faqList.querySelectorAll('.faqCategory').forEach(category => {
        const arrowIcon = category.querySelector('img');
        arrowIcon.classList.remove('arrowRotated');
        arrowIcon.classList.add('arrowNormal');
    });
}

/*  
 * DOCU: Removes all question elements from the faqList and resets visual states. Used to enforce accordion behavior when opening a new category.
 *  
 * Last Updated: 2026-02-14  
 * Author: Rexie  
 */
function closeAllQuestions() {
    faqList.querySelectorAll('.faqItem').forEach(item => item.remove());
    resetAllCategoryArrows();
    faqList.querySelectorAll('.faqCategory').forEach(category => category.classList.remove('selected'));
}

/*  
 * DOCU: Display questions for the current selected category and inserts question elements into either faqList (mobile) or faqContent (desktop) container.
 *       Mobile: Uses insertAdjacentElement to position after faqCategory. Desktop: Uses appendChild.
 * @param {HTMLElement} container - Target container for questions, either on faqList or faqContent.
 * @param {Array} questions - Array of question/answer objects to display.
 * @param {string} category - Category name for data attribute.
 * @param {number} categoryIndex - Index of category in faqList (for mobile positioning).
 *  
 * Last Updated: 2026-02-14  
 * Author: Rexie  
 */
function displayQuestions(container, questions, category, categoryIndex) {
    questions.forEach((item, index) => {
        const faqItem = createQuestionElement(item, category, index);

        if (container === faqList) {
            const insertAfter = faqList.children[categoryIndex + index];
            if (insertAfter) {
                insertAfter.insertAdjacentElement('afterend', faqItem);
            } else {
                faqList.appendChild(faqItem);
            }
        } else {
            container.appendChild(faqItem);
        }
    });
}

/*  
 * DOCU: Create an individual FAQ question element and adds HTML for question with answer.
 * @param {Object} item - Question object with 'question' and 'answer' properties.
 * @param {string} category - Category name for data attribute.
 * @param {number} index - Question index within category.
 * @returns {HTMLElement} - Constructed question list item element.
 *  
 * Last Updated: 2026-02-14  
 * Author: Rexie  
 */
function createQuestionElement(item, category, index) {
    const faqItem = document.createElement('li');
    faqItem.className = 'faqItem';
    faqItem.setAttribute('data-category', category);
    faqItem.setAttribute('data-question-index', index);
    faqItem.innerHTML = `
        <div class="faqQuestion">
            <p>${item.question}</p>
            <img src="../Assets/CustomerServicePage/plus.png" alt="plus icon" class="toggleIcon">
        </div>
        <div class="faqAnswer">
            ${item.answer}
        </div>
    `;

    faqItem.addEventListener('click', () => {
        toggleFaqItemIcon(faqItem);
    });

    const faqAnswer = faqItem.querySelector('.faqAnswer');
    faqAnswer.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    return faqItem;
}

/*  
 * DOCU: Shows/hides the answer and changes icon between plus and minus.
 *       Enforces accordion behavior by closing other questions in the same container.
 * @param {HTMLElement} faqItem - The question item element to toggle.
 *  
 * Last Updated: 2026-02-14  
 * Author: Rexie  
 */
function toggleFaqItemIcon(faqItem) {
    const faqAnswer = faqItem.querySelector('.faqAnswer');
    const icon = faqItem.querySelector('.toggleIcon');

    if (faqAnswer.style.display === 'none') {
        const faqList = faqItem.parentElement;
        faqList.querySelectorAll('.faqItem').forEach(item => {
            if (item !== faqItem) {
                const faqAnswer = item.querySelector('.faqAnswer');
                const itemIcon = item.querySelector('.toggleIcon');
                faqAnswer.style.display = 'none';
                itemIcon.src = '../Assets/CustomerServicePage/plus.png';
            }
        });

        faqAnswer.style.display = 'block';
        icon.src = '../Assets/CustomerServicePage/minus.png';
    } else {
        faqAnswer.style.display = 'none';
        icon.src = '../Assets/CustomerServicePage/plus.png';
    }
}

populateFaqList();

if (isDesktop()) {
    const firstCategory = faqList.querySelector('.faqCategory');
    if (firstCategory) {
        toggleCategory(firstCategory);
    }
}
