let currentPage = 1;
const carsPerPage = 9;
let filteredCars = [...carDatabase];
let garageItems = [];
let isGarageMode = false;
let searchQuery = '';
let searchDebounceTimer;

const minPriceEl= document.getElementById('minPrice');
const maxPriceEl = document.getElementById('maxPrice');
const minYearEl = document.getElementById('minYear');
const maxYearEl  = document.getElementById('maxYear');
const minPriceValue = document.getElementById('minPriceValue');
const maxPriceValue = document.getElementById('maxPriceValue');
const filterToggle = document.querySelector('.mobileFilterToggle');
const filterSidebar = document.querySelector('aside');
const filterOverlay = document.querySelector('.mobileFilterOverlay');
const carsGrid  = document.querySelector('.carsGrid');
const pagination  = document.querySelector('.pagination');

 

let carSearchElement = null;

const interval = setInterval(() => {
    const el = document.getElementById('carSearch');
    if (el) {
        carSearchElement = el;
        clearInterval(interval);
        carSearchElement.addEventListener('input', handleSearchInput);
    }
}, 100);

/*  
 * DOCU: Handles the search input with debouncing
 * @param {Event} e - The input event object.
 * @returns {void} - Triggers search after debounce delay
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 */
function handleSearchInput(e) {
    e.preventDefault();
    searchQuery = e.target.value;
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => applyFilters(), 500);
}

/*  
 * DOCU: Resets search and reapplies filters
 * @returns {void} - Clears search and updates display
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 */
function clearSearch() {
    if (carSearchElement) {
        carSearchElement.value = '';
        searchQuery = '';
        applyFilters();
    }
}

/*  
 * DOCU: Filters cars by price, year, brand, and type, then updates the display.
 * @param {void} - None  
 * @returns {void} - Does not return a value.
 * @throws {TypeError} If required DOM elements or data are undefined.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function applyFilters() {
    isGarageMode = false;

    const query = searchQuery.toLowerCase().trim();
    const minPrice = parseInt(minPriceEl?.value) || 0;
    const maxPrice = parseInt(maxPriceEl?.value) || 150000;
    const minYear = parseInt(minYearEl?.value)  || 2000;
    const maxYear = parseInt(maxYearEl?.value)  || 2025;


    const selectedBrands = [];
    const brandCheckboxes = document.querySelectorAll('input[name="brand"]:checked');
    
    for (let i = 0; i < brandCheckboxes.length; i++) {
        selectedBrands.push(brandCheckboxes[i].value.toLowerCase());
    }
    
    const selectedTypes = [];
    const typeCheckboxes = document.querySelectorAll('input[name="type"]:checked');
    
    for (let i = 0; i < typeCheckboxes.length; i++) {
        selectedTypes.push(typeCheckboxes[i].value.toLowerCase());
    }
    
    let results = [...carDatabase];

    if (query) {
        results = results.filter(car =>
            car.model.toLowerCase().includes(query) ||
            car.brand.toLowerCase().includes(query)  || 
            car.fuelType.toLowerCase().includes(query) ||
            car.condition.toLowerCase().includes(query)  ||
            car.transmission.toLowerCase().includes(query) ||
            car.year.toString().includes(query)   ||
            car.price.toString().includes(query)
        );
    }

    results = results.filter(car => car.price >= minPrice && car.price <= maxPrice);
    results = results.filter(car => car.year  >= minYear  && car.year  <= maxYear);

    if (selectedBrands.length > 0) {
        results = results.filter(car =>
            selectedBrands.some(brand => car.brand.toLowerCase().includes(brand))
        );
    }
    
    if (selectedTypes.length > 0 && !selectedTypes.includes('all')) {
        results = results.filter(car =>
            selectedTypes.includes(car.condition.toLowerCase())
        );
    }

    filteredCars = results;
    currentPage  = 1;
    renderCars();
    renderPagination();
}

/*  
 * DOCU: Resets all filters (price, year, brand, type) to default values and reapplies filtering.
 * @param {void} - Does not take any parameters.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If DOM elements or global variables are undefined.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function resetFilters() {
    minPriceEl.value = 0;
    maxPriceEl.value = 150000;
    minYearEl.value = '';
    maxYearEl.value = '';
 
    document.querySelectorAll('input[name="brand"]').forEach(checkbox => {
        checkbox.checked = false;
    });
 
    document.querySelectorAll('input[name="type"]').forEach(checkbox => {
        checkbox.checked = false;
    });

    updatePriceSliders();
    clearSearch();
}


/*  
 * DOCU: Formats a numeric value into a localized price string (e.g., 10000 → "10,000").
 * @param {number|string} value - The numeric value to format.
 * @returns {string} - The value formatted as a locale-aware string.
 * @throws {TypeError} - If value cannot be converted to a number.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function formatPrice(value) {
    return parseInt(value).toLocaleString();
}

/*  
 * DOCU: Updates the price sliders visually and updates the displayed min/max price values.
 * @param {void} - Does not take any parameters.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If minPriceEl, maxPriceEl, minPriceValue, or maxPriceValue are undefined.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function updatePriceSliders() {
    let minVal = parseInt(minPriceEl.value);
    let maxVal = parseInt(maxPriceEl.value);

    if (minVal > maxVal - 5000) { minPriceEl.value = maxVal - 5000; minVal = maxVal - 5000; }
    if (maxVal < minVal + 5000) { maxPriceEl.value = minVal + 5000; maxVal = minVal + 5000; }

    minPriceValue.textContent = formatPrice(minVal);
    maxPriceValue.textContent = formatPrice(maxVal);

    const minPct = (minVal / 150000) * 100;
    const maxPct = (maxVal / 150000) * 100;

    const track = `var(--primary) 0%, var(--primary) {pct}%, var(--border2) {pct}%, var(--border2) 100%`;
    minPriceEl.style.background = `linear-gradient(to right, ${track.replace(/{pct}/g, minPct)})`;
    maxPriceEl.style.background = `linear-gradient(to right, ${track.replace(/{pct}/g, maxPct)})`;
}

/*  
 * DOCU: Populates the brand filter section dynamically based on the car database.
 * @param {void} - Does not take any parameters.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If carDatabase or the brand container element is undefined.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function initializeBrandFilters() {
    const brands = [];
    
    // Collect unique brands
    for (let i = 0; i < carDatabase.length; i++) {
        if (!brands.includes(carDatabase[i].brand)) {
            brands.push(carDatabase[i].brand);
        }
    }

    // Sort brands alphabetically
    brands.sort();

    const brandContainer = document.querySelector('aside section:nth-child(3) .filterContent');
    brandContainer.innerHTML = '';

    // Create checkbox elements
    for (let i = 0; i < brands.length; i++) {
        const label = document.createElement('label'); 
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.name = 'brand';
        input.value = brands[i].toLowerCase();

        const span = document.createElement('span');
        span.textContent = brands[i];

        label.appendChild(input);
        label.appendChild(span);
        brandContainer.appendChild(label);
    }
}


/*  
 * DOCU: Adds a random set of cars to the garage without duplicates.
 * @param {number} count - Number of random cars to add (default: 5).
 * @returns {void} Updates the garageItems array.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function addRandomToGarage(count = 5) {
    const shuffled = [...carDatabase].sort(() => 0.5 - Math.random()).slice(0, count);
    shuffled.forEach(car => {
        if (!garageItems.includes(car.id)) garageItems.push(car.id);
    });
}

/*  
 * DOCU: Switches the view to show only cars in the garage.
 * @param {void} - Does not take any parameters.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If garageItems or carDatabase is undefined.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function viewGarage() {
    if (!checkAuthStatus()) { loadauthAlert(); return; }
    if (garageItems.length === 0) {
         showToast('Your garage is empty. Add some cars first!', 'Success');
        return;
     }

    isGarageMode = true;
    filteredCars = carDatabase.filter(car => garageItems.includes(car.id));
    currentPage  = 1;

    renderCars();
    renderPagination();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/*  
 * DOCU: Exits garage mode and restores the full car listings view.
 * @param {void} - Does not take any parameters.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If carDatabase is undefined.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function exitGarageMode() {
    isGarageMode = false;
    filteredCars = [...carDatabase];
    currentPage  = 1;
    renderCars();
    renderPagination();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/*  
 * DOCU: Adds or removes a car from the garage.
 * @param {number} carId - The ID of the car to toggle in the garage.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If carDatabase or garageItems is undefined, or carId is invalid.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function toggleGarage(carId) {
    const car   = carDatabase.find(c => c.id === carId);
    const index = garageItems.indexOf(carId);

    if (index > -1) {
        showConfirmationModal({
            title:       'Remove from Garage',
            message:     `Are you sure you want to remove ${car.model} from your garage?`,
            confirmText: 'Yes, Remove',
            cancelText:  'No, Keep It',
            type:        'warning',
            onConfirm: () => {
                garageItems.splice(index, 1);
                showToast(`${car.model} removed from garage`, 'Info');

                setCardGarageState(carId, false);
                updateListingsTitle();

                if (isGarageMode) {
                    filteredCars = carDatabase.filter(c => garageItems.includes(c.id));
                    if (filteredCars.length === 0) {
                        exitGarageMode();
                    } else {
                        currentPage = 1;
                        renderCars();
                        renderPagination();
                    }
                }
            }
        });
    } else {
        garageItems.push(carId);
        showToast(`${car.model} added to garage!`, 'Success');
        setCardGarageState(carId, true);
        updateListingsTitle();

        if (isGarageMode) {
            filteredCars = carDatabase.filter(c => garageItems.includes(c.id));
            currentPage  = 1;
            renderCars();
            renderPagination();
        }
    }
}

/*  
 * DOCU: Updates data-in-garage on a single card and syncs its button classes.
 * @param {number}  carId    - The ID of the car card to update.
 * @param {boolean} inGarage - Whether the car is now in the garage.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If garageItems or DOM elements are undefined.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function setCardGarageState(carId, inGarage) {
    const card = document.querySelector(`.carCard[data-car-id="${carId}"]`);
    if (!card) return;

    card.setAttribute('data-in-garage', inGarage ? 'true' : 'false');

    const btn = card.querySelector('.addToGarage');
    if (btn) btn.classList.toggle('active',    inGarage);
    if (btn) btn.classList.toggle('in-garage', inGarage);
}

/*  
 * DOCU: Renders the current page of cars into the grid.   
 * @param {void} - Does not take any parameters.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If required DOM elements or global variables are undefined.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function renderCars() {
    const startIndex = (currentPage - 1) * carsPerPage;
    const carsToShow = filteredCars.slice(startIndex, startIndex + carsPerPage);

    updateListingsTitle();

    if (carsToShow.length === 0) {
        carsGrid.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:4rem;">
                <h3 style="font-size:1.5rem;margin-bottom:1rem;color:var(--cream);">No cars found</h3>
                <p style="margin-bottom:2rem;color:var(--cream);">Try adjusting your filters or search criteria</p>
                <button class="btnApplyFilters" onclick="resetFilters() ">
                    Reset All Filters
                </button>
            </div>`;
        return;
    }

    carsGrid.innerHTML = carsToShow.map(car => {
        const inGarage = garageItems.includes(car.id);
        return `
        <article class="carCard"
                 role="listitem"
                 data-car-id="${car.id}"
                 data-in-garage="${inGarage}"
                 data-price="${car.price}"
                 data-year="${car.year}"
                 data-rating="${car.rating}">
            <div class="carCardImage">
                <img src="${car.images[0]}" alt="${car.model}" loading="lazy" />
                <div class="carBadge">${car.condition}</div>
            </div>
            <div class="carCardContent">
                <div class="carCardHeader">
                    <h3 class="carCardName">${car.model}</h3>
                    <p class="carCardPrice">$${car.price.toLocaleString()}</p>
                </div>
                <div class="carRating">
                    ${renderStars(car.rating)}
                    <span class="ratingValue">${car.rating}</span>
                </div>
                <p class="carDescription">${car.description.substring(0, 100)}...</p>
                <div class="carCardSpecs">
                    <span class="specBadge"><i class="fa-solid fa-users"></i> ${car.seats} Seats</span>
                    <span class="specBadge"><i class="fa-solid fa-gauge-high"></i> ${car.topSpeed}km/h</span>
                    <span class="specBadge"><i class="fa-solid fa-cog"></i> ${car.transmission}</span>
                    <span class="specBadge"><i class="fa-solid fa-gas-pump"></i> ${car.kwh}</span>
                    <span class="specBadge"><i class="fa-solid fa-droplet"></i> ${car.fuelType}</span>
                </div>
                <div class="carCardActions">
                    <button class="btnTestDrive" type="button">Test Drive</button>
                    <a href="detail.html?id=${car.id}" class="btnViewDetails">View Details </a>
                </div>
            </div>
            <button class="addToGarage ${isGarageMode ? 'remove-mode' : (inGarage ? 'active in-garage' : '')}"
                    type="button"
                    aria-label="${inGarage ? 'Remove from garage' : 'Add to garage'}">
                ${isGarageMode ? `
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                         fill="none" stroke="currentColor" stroke-width="2"
                         stroke-linecap="round" stroke-linejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                        <path d="M4 7h16"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12"/>
                        <path d="M9 7v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/>
                        <path d="M10 12l4 4m0-4l-4 4"/>
                    </svg>` : `
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
                         width="24px" fill="currentcolor">
                        <path d="M160-120v-480l320-240 320 240v480h-80v-440L480-740
                                 240-560v440h-80Zm200-80h240v-80H360v80Zm0-160h240v-80H360v80Z
                                 m-80 240v-400h400v400H280Z"/>
                    </svg>`}
            </button>
        </article>`;
    }).join('');
}

/*  
 * DOCU: Renders pagination links for the filtered car list.  
 * Shows up to 5 page numbers, "Previous"/"Next" links, and ellipses for skipped pages.  
 * Updates the `pagination` element in the DOM.  
 * 
 * @returns {void} - Updates the DOM directly.  
 * @throws {none} - Does not throw exceptions.  
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function renderPagination() {
    const totalPages = Math.ceil(filteredCars.length / carsPerPage);

    // Hide pagination if only one page
    if (totalPages <= 1) {
        pagination.style.display = 'none';
        return;
    }
    pagination.style.display = 'flex';

    const maxVisible = 5;

    // Determine start and end page numbers
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage   = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
        startPage = Math.max(1, endPage - maxVisible + 1);
    }

    // Helper function to create page link
    const pageLink = (page, label, isCurrent = false) => `
        <a href="#"
           class="paginationLink${isCurrent ? ' active' : ''}"
           data-page="${page}"
           ${isCurrent ? 'aria-current="page"' : ''}>
           ${label}
        </a>`;

    let html = '';

    if (currentPage > 1) html += pageLink(currentPage - 1, '&lt; Previous'); 
    if (startPage > 1) {
        html += pageLink(1, '1');
        if (startPage > 2) html += '<span class="pagination-ellipsis">...</span>';
    }
 
    for (let i = startPage; i <= endPage; i++) {
        html += pageLink(i, i, i === currentPage);
    }
 
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) html += '<span class="pagination-ellipsis">...</span>';
        html += pageLink(totalPages, totalPages);
    }
    
    if (currentPage < totalPages) html += pageLink(currentPage + 1, 'Next &gt;');
 
    pagination.innerHTML = html;
}


function goToPage(page) {
    currentPage = page;
    renderCars();
    renderPagination();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/*  
 * DOCU: Updates the listings title based on garage mode and active filters.
 * @param {void} - Does not take any parameters.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If required DOM elements or global variables are undefined.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function updateListingsTitle() {
    let titleEl = document.querySelector('.listingsTitle');

    if (!titleEl) {
        titleEl = document.createElement('div');
        titleEl.className = 'listingsTitle';
        const filterToggleContainer = document.querySelector('.mobileFilterToggle').parentNode;
        filterToggleContainer.parentNode.insertBefore(titleEl, filterToggleContainer);
    }

    titleEl.innerHTML = isGarageMode ? buildGarageTitle() : buildFilterTitle();
}

function buildGarageTitle() {
    const count = filteredCars.length;
    return `
        <div class="listingsTitleLeft">
            <h2 class="listingsMainTitle">My Garage</h2>
            <p class="listingsSubtitle">${count} car${count !== 1 ? 's' : ''} in your garage</p>
        </div>
        <button class="btnBackToAll" onclick="exitGarageMode()">
            <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 0 24 24"
                 width="18px" fill="currentcolor">
                <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
            </svg>
        </button>`;
}

/*  
 * DOCU: Builds and returns the dynamic listings header based on active filters 
 * (brand, type, price, year) and current search results.
 * 
 * It generates:
 *  - A title reflecting applied filters
 *  - A subtitle showing result count
 *  - A "View Garage" button with item count (if authenticated)
 * 
 * @returns {string} - HTML string for the listings header section.
 * @throws {none} - This function does not throw exceptions.
 *  
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function buildFilterTitle() {

    const totalResults = filteredCars.length;
    const totalCars = carDatabase.length;
    const garageCount = garageItems.length;

    const isFiltered = totalResults !== totalCars;

    const getSelectedLabels = (selector) =>
        Array.from(document.querySelectorAll(selector))
            .map(cb => cb.nextElementSibling.textContent);

    const selectedBrands = getSelectedLabels('input[name="brand"]:checked');
    const selectedTypes  = getSelectedLabels('input[name="type"]:checked');

    const minPrice = minPriceEl ? parseInt(minPriceEl.value) : 0;
    const maxPrice = maxPriceEl ? parseInt(maxPriceEl.value) : 150000;

    const isPriceFiltered = minPrice > 0 || maxPrice < 150000;
    const hasYearFilter = (minYearEl?.value) || (maxYearEl?.value);

    let title = '';
    let subtitle = '';

    if (!isFiltered) {
        title = 'All Vehicles';
        subtitle = `Showing all ${totalResults} cars`;
    } else {

        const titleParts = [];

        // Add type filters
        if (selectedTypes.length > 0 && !selectedTypes.includes('All')) {
            titleParts.push(selectedTypes.join(' & '));
        }

        // Add brand filters
        if (selectedBrands.length === 1) {
            titleParts.push(selectedBrands[0]);
        } else if (selectedBrands.length <= 3) {
            titleParts.push(selectedBrands.join(', '));
        } else if (selectedBrands.length > 3) {
            titleParts.push(`${selectedBrands.length} Brands`);
        }

        // Determine final title
        if (titleParts.length > 0) {
            title = `${titleParts.join(' ')} Vehicles`;
        } else if (isPriceFiltered) {
            title = `Vehicles $${minPrice.toLocaleString()} – $${maxPrice.toLocaleString()}`;
        } else if (hasYearFilter) {
            title = 'Filtered Vehicles';
        } else {
            title = 'Available Vehicles';
        }

        subtitle = totalResults === 0 ? 'No cars found' : `${totalResults} car${totalResults !== 1 ? 's' : ''} found`;
    }
 
    return `
        <div class="listingsTitleLeft">
            <a href="javascript:void(0);" onclick="history.back();">
                <i class="fas fa-arrow-left"></i>
            </a>
            <h2 class="listingsMainTitle">${title}</h2>
            <p class="listingsSubtitle">${subtitle}</p>
        </div>

        <button class="btnViewGarage" onclick="viewGarage()">
            <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960"
                 width="18px" fill="currentcolor">
                <path d="M160-120v-480l320-240 320 240v480h-80v-440L480-740
                         240-560v440h-80Zm200-80h240v-80H360v80Zm0-160h240v-80H360v80Z
                         m-80 240v-400h400v400H280Z"/>
            </svg>
            View Garage
            ${checkAuthStatus() && garageCount > 0
                ? `<span class="garageCount">${garageCount}</span>`
                : ''}
        </button>
    `;
}


/*  
 * DOCU: Sorts filteredCars and refreshes the view. Restores original filter order on default.
 * @param {string} sortValue - The sort key from the select element.
 * @returns {void} - Does not return a value.
 * 
 * Last Updated: 2026-02-18  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function handleSort(sortValue) {
    switch (sortValue) {
        case 'price-low-high': filteredCars.sort((a, b) => a.price - b.price); break;
        case 'price-high-low': filteredCars.sort((a, b) => b.price - a.price); break;
        case 'newest':         filteredCars.sort((a, b) => b.year  - a.year);  break;
        default:
            applyFilters();
            return;
    }
    currentPage = 1;
    renderCars();
    renderPagination();
}


document.addEventListener('DOMContentLoaded', function () {
    addRandomToGarage();
    initializeBrandFilters();
    renderCars();
    renderPagination();

    filterToggle ? console.log("filtertogge true") : console.log("filterToggle off");
    filterSidebar ? console.log("filterSidebar true") : console.log("filterSidebar off");
    filterOverlay ? console.log("filterOverlay true") : console.log("filterOverlay off");

    if (filterToggle && filterSidebar && filterOverlay) {
        filterToggle.addEventListener('click', function () {
            console.log("sqwew");
            filterSidebar.classList.add('active');
            filterOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        filterOverlay.addEventListener('click', function () {
            filterSidebar.classList.remove('active');
            filterOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (pagination) {
        pagination.addEventListener('click', function(e) {
            const link = e.target.closest('.paginationLink');
            if (!link) return;
    
            e.preventDefault();
    
            const page = link.getAttribute('data-page');
            if (page) {
                goToPage(parseInt(page));
            }
        });
    }
    
    document.querySelectorAll('aside section button').forEach(title => {
        title.addEventListener('click', function () {
            title.parentElement.querySelector('.filterContent').classList.toggle('collapsed');
            title.querySelector('i').classList.toggle('rotated');
        });
    });

    if (minPriceEl && maxPriceEl) {
        minPriceEl.addEventListener('input', updatePriceSliders);
        maxPriceEl.addEventListener('input', updatePriceSliders);
        window.updatePriceSliders = updatePriceSliders;
        updatePriceSliders();
    }

    const applyButton = document.querySelector('.btnApplyFilters');
    if (applyButton) {
        applyButton.addEventListener('click', function () {
            applyFilters();
            filterSidebar?.classList.remove('active');
            filterOverlay?.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    const resetButton = document.querySelector('.resetFilters');
    if (resetButton) resetButton.addEventListener('click', resetFilters);

    const sortSelect = document.querySelector('.mobileSortSelect');
    if (sortSelect) sortSelect.addEventListener('change', e => handleSort(e.target.value));

    if (carsGrid) {
        carsGrid.addEventListener('click', e => {
            const card = e.target.closest('.carCard');
            if (!card) return;

            const carId = parseInt(card.getAttribute('data-car-id'));

            if (e.target.closest('.btnTestDrive')) {
                checkAuthStatus() ? showTestDriveModal(carId) : loadauthAlert();
                return;
            }

            if (e.target.closest('.addToGarage')) {
                checkAuthStatus() ? toggleGarage(carId) : loadauthAlert();
                return;
            }

            if (e.target.closest('.btnViewDetails')) return;

            if (carId) window.location.href = `detail.html?id=${carId}`;
        });
    }
});