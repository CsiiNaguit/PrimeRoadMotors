 
let activeStatusFilter = 'all';
let currentEditingBooking = null;

const LOCATION_MAP = {
    'downtown': 'Downtown Showroom',
    'northside': 'Northside Location',
    'westend':   'West End Dealership'
};

checkAuthStatus() ? null : window.location.href = "../LandingPage/index.html";

 

/**
 * DOCU: Formats a date string into a readable short or long format.
 * @param {string} dateString
 * @param {string} format - 'short' or 'long'
 * @returns {string}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function formatDate(dateString, format = 'short') {
    const options = format === 'short'
        ? { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }
        : { weekday: 'long',  month: 'long',  day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}


/**
 * DOCU: Converts a 24-hour time string to 12-hour AM/PM format.
 * @param {string} timeString
 * @returns {string}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function formatTime(timeString) {
    if (!timeString || timeString === 'N/A') return 'N/A';
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    return `${hour > 12 ? hour - 12 : hour}:${minutes || '00'} ${hour >= 12 ? 'PM' : 'AM'}`;
}


/*  
 * DOCU: Retrieves the full location name based on a location code.
 * @param {string} locationCode - The location identifier.
 * @returns {string} - The mapped location name or fallback value.
 * @throws {ReferenceError} - If LOCATION_MAP is undefined.
 *
 * Last Updated: 2026-02-14  
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function getLocationName(locationCode) {
    return LOCATION_MAP[locationCode] || locationCode || 'N/A';
}


/**
 * DOCU: Reads booking data directly from a card element's data-* attributes.
 * @param {HTMLElement} card
 * @returns {object}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function readBookingFromCard(card) {
    return {
        bookingId:card.getAttribute('data-booking-id'),
        carModel: card.getAttribute('data-car-model'),
        carPrice: card.getAttribute('data-car-price'),
        carImage: card.getAttribute('data-car-image'),
        carId: card.getAttribute('data-car-id'),
        status:card.getAttribute('data-status'),
        preferredDate: card.getAttribute('data-date'),
        preferredTime: card.getAttribute('data-time'),
        location:  card.getAttribute('data-location'),
        firstName: card.getAttribute('data-first-name'),
        lastName:  card.getAttribute('data-last-name'),
        email: card.getAttribute('data-email'),
        phone:  card.getAttribute('data-phone'),
        message:  card.getAttribute('data-message') || '',
        bookingDate:   card.getAttribute('data-booking-date')
    };
}

 

/**
 * DOCU: Applies status and search filters to all cards, showing or hiding them.
 * @param {string} query
 * @returns {void}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function applyFilters(query = '') {
    const cards = document.querySelectorAll('.bookingCard');
    const lowerQuery = query.toLowerCase().trim();
    let visibleCount = 0;

    for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
 
        const status = card.getAttribute('data-status');
        const carModel = (card.getAttribute('data-car-model') || '').toLowerCase();
        const location = (card.getAttribute('data-location') || '').toLowerCase();
        const firstName = (card.getAttribute('data-first-name') || '').toLowerCase();
        const lastName  = (card.getAttribute('data-last-name') || '').toLowerCase();

        // Check filters
        const matchesStatus = activeStatusFilter === 'all' || status === activeStatusFilter;
        const matchesSearch = !lowerQuery ||
            carModel.includes(lowerQuery) ||
            location.includes(lowerQuery) ||
            (firstName + ' ' + lastName).includes(lowerQuery);
 
        const visible = matchesStatus && matchesSearch;
        card.style.display = visible ? '' : 'none';
        if (visible) visibleCount++;
    }
 
    const grid = document.getElementById('bookingsGrid');
    const emptyState = document.getElementById('bookingsEmpty');
    if (grid) grid.style.display = visibleCount > 0 ? 'grid' : 'none';
    if (emptyState) emptyState.style.display = visibleCount > 0 ? 'none' : 'block';
}


/**
 * DOCU: Filters bookings by status and updates the active tab styling.
 * @param {string} status
 * @returns {void}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function filterByStatus(status) {
    activeStatusFilter = status;
 
    document.querySelectorAll('.statusFilterBtn').forEach(function(btn) {
        btn.classList.toggle('active', btn.getAttribute('data-status') === status);
    });
 
    const searchInput = document.getElementById('bookingsSearch');
    const query = searchInput ? searchInput.value : '';
    applyFilters(query);
}


/**
 * DOCU: Sorts booking cards in the grid by the given criteria.
 * @param {string} sortBy - 'newest' | 'oldest' | 'date-asc' | 'date-desc'
 * @returns {void}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function sortBookings(sortBy) {
    const grid  = document.getElementById('bookingsGrid');
    const cards = [...grid.querySelectorAll('.bookingCard')];

    const sortFns = {
        'newest':  (a, b) => new Date(b.getAttribute('data-booking-date'))  - new Date(a.getAttribute('data-booking-date')),
        'oldest':(a, b) => new Date(a.getAttribute('data-booking-date'))  - new Date(b.getAttribute('data-booking-date')),
        'date-asc':  (a, b) => new Date(a.getAttribute('data-date')) - new Date(b.getAttribute('data-date')),
        'date-desc': (a, b) => new Date(b.getAttribute('data-date'))- new Date(a.getAttribute('data-date'))
    };

    if (!sortFns[sortBy]) return;
    cards.sort(sortFns[sortBy]).forEach(card => grid.appendChild(card));
}

 

/**
 * DOCU: Updates the bookings count header text based on card data attributes.
 * @returns {void}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function updateStats() {
    const statsEl = document.getElementById('bookingsCount');
    if (!statsEl) return;

    const cards = [...document.querySelectorAll('.bookingCard')];
    const total = cards.length;

    if (total === 0) { statsEl.textContent = 'No bookings yet'; return; }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcoming = cards.filter(function(card) {
        return new Date(card.getAttribute('data-date')) >= today;
    }).length;

    statsEl.textContent = `${total} booking${total !== 1 ? 's' : ''} scheduled (${upcoming} upcoming)`;
}


/**
 * DOCU: Updates the count badge on each status filter button from card data attributes.
 * @returns {void}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function updateStatusFilterCounts() {
    const counts = { all: 0, confirmed: 0, pending: 0, cancelled: 0 };

    document.querySelectorAll('.bookingCard').forEach(function(card) {
        const status = card.getAttribute('data-status') || 'pending';
        counts.all++;
        if (counts[status] !== undefined) {
            counts[status]++;
        }
    });

    document.getElementById('countAll').textContent = counts.all;
    document.getElementById('countConfirmed').textContent = counts.confirmed;
    document.getElementById('countPending').textContent = counts.pending;
    document.getElementById('countCancelled').textContent = counts.cancelled;
}

 

/**
 * DOCU: Cancels a booking by updating its card's data-status and badge in the DOM.
 * @param {string} bookingId
 * @returns {void}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function cancelBooking(bookingId) {
    const card = document.querySelector(`.bookingCard[data-booking-id="${bookingId}"]`);
    if (!card) return;

    const status   = card.getAttribute('data-status');
    const carModel = card.getAttribute('data-car-model');

    if (status === 'cancelled') {
        showToast('This booking is already cancelled', 'Info');
        return;
    }

    showConfirmationModal({
        title: 'Cancel Test Drive',
        message: `Are you sure you want to cancel your test drive for the ${carModel}? This action cannot be undone.`,
        confirmText: 'Yes, Cancel',
        cancelText:  'No, Keep It',
        type:'danger',
        onConfirm: () => {
            // Update data attribute
            card.setAttribute('data-status', 'cancelled');

            // Update badge
            const badge = card.querySelector('.bookingStatusBadge');
            if (badge) {
                badge.className = 'bookingStatusBadge status-cancelled';
                badge.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                    Cancelled`;
            }

            // Swap action buttons: replace Reschedule+Cancel with Reschedule+Delete
            const actions = card.querySelector('.bookingPageActions');
            if (actions) {
                const carId = card.getAttribute('data-car-id');
                actions.innerHTML = `
                    <button class="btnPageReschedule" data-booking-id="${bookingId}" data-car-id="${carId}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                        Reschedule
                    </button>
                    <button class="btnPageDelete" data-booking-id="${bookingId}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0h10"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                        Delete
                    </button>`;
            }

            showToast(`Test drive for ${carModel} cancelled`, 'Info');
            updateStats();
            updateStatusFilterCounts();
            applyFilters(document.getElementById('bookingsSearch')?.value || '');
        }
    });
}


/**
 * DOCU: Permanently removes a cancelled booking card from the DOM.
 * @param {string} bookingId
 * @returns {void}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function deleteBooking(bookingId) {
    const card = document.querySelector(`.bookingCard[data-booking-id="${bookingId}"]`);
    if (!card) return;

    const status   = card.getAttribute('data-status');
    const carModel = card.getAttribute('data-car-model');

    if (status !== 'cancelled') {
        showToast('Only cancelled bookings can be deleted', 'Warning');
        return;
    }

    showConfirmationModal({
        title:'Delete Booking',
        message:`Are you sure you want to permanently delete the test drive for the ${carModel}? This action cannot be undone.`,
        confirmText: 'Yes, Delete',
        cancelText: 'No, Keep It',
        type:'danger',
        onConfirm: () => {
            card.remove();
            showToast(`Booking for ${carModel} permanently deleted`, 'Info');
            updateStats();
            updateStatusFilterCounts();
            applyFilters(document.getElementById('bookingsSearch')?.value || '');
        }
    });
}


/**
 * DOCU: Handles form submission for updating/rescheduling a booking.
 *       Writes new values back to the card's data-* attributes and updates the DOM.
 * @param {Event} event
 * @returns {void}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function handleBookingUpdate(event) {
    event.preventDefault();
    if (!currentEditingBooking) return;

    const getValue = id => document.getElementById(id)?.value.trim() || '';
    const card = document.querySelector(`.bookingCard[data-booking-id="${currentEditingBooking}"]`);
    if (!card) return;

    const newDate = getValue('preferredDate');
    const newTime = getValue('preferredTime');
    const newLocation = getValue('location');

    // Write updated values back to data attributes
    card.setAttribute('data-date', newDate);
    card.setAttribute('data-time', newTime);
    card.setAttribute('data-location', newLocation);
    card.setAttribute('data-first-name', getValue('firstName'));
    card.setAttribute('data-last-name',  getValue('lastName'));
    card.setAttribute('data-email',  getValue('email'));
    card.setAttribute('data-phone', getValue('phone'));
    card.setAttribute('data-message', getValue('message'));
    card.setAttribute('data-status', 'pending');

    // Update visible detail labels in the card
    const labels = card.querySelectorAll('.bookingPageDetailLabel');
    if (labels[0]) labels[0].textContent = formatDate(newDate);
    if (labels[1]) labels[1].textContent = formatTime(newTime);
    if (labels[2]) labels[2].textContent = getLocationName(newLocation);

    // Update badge to pending
    const badge = card.querySelector('.bookingStatusBadge');
    if (badge) {
        badge.className = 'bookingStatusBadge status-pending';
        badge.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            Pending`;
    }

    // Disable reschedule button while pending
    const rescheduleBtn = card.querySelector('.btnPageReschedule');
    if (rescheduleBtn) rescheduleBtn.disabled = true;

    currentEditingBooking = null;
    closeTestDriveModal();
    showToast(`Booking updated for ${card.getAttribute('data-car-model')}!`, 'Success');
    updateStats();
    updateStatusFilterCounts();
    applyFilters(document.getElementById('bookingsSearch')?.value || '');
    resetTestDriveForm();
}


/**
 * DOCU: Populates and opens the booking details modal from a card's data-* attributes.
 * @param {string} bookingId
 * @returns {void}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function viewBookingDetails(bookingId) {
    const card = document.querySelector(`.bookingCard[data-booking-id="${bookingId}"]`);
    if (!card) return;

    const booking = readBookingFromCard(card);

    document.getElementById('modalCarImage').src = booking.carImage;
    document.getElementById('modalCarImage').alt   = booking.carModel;
    document.getElementById('modalCarModel').textContent = booking.carModel;
    document.getElementById('modalCarPrice').textContent = booking.carPrice ? `$${Number(booking.carPrice).toLocaleString()}` : 'Price N/A';
    document.getElementById('modalDate').textContent  = formatDate(booking.preferredDate, 'long');
    document.getElementById('modalTime').textContent  = formatTime(booking.preferredTime);
    document.getElementById('modalLocation').textContent = getLocationName(booking.location);
    document.getElementById('modalName').textContent  = `${booking.firstName} ${booking.lastName}`;
    document.getElementById('modalEmail').textContent  = booking.email;
    document.getElementById('modalPhone').textContent  = booking.phone;

    const notesSection = document.getElementById('modalNotesSection');
    notesSection.style.display = booking.message?.trim() ? 'flex' : 'none';
    document.getElementById('modalNotes').textContent = booking.message || '';

    document.getElementById('modalBookingId').innerHTML =
        `Booking ID: ${booking.bookingId}<br>Booked on: ${new Date(booking.bookingDate).toLocaleString()}`;

    document.getElementById('bookingDetailsModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}


/**
 * DOCU: Closes the booking details modal and restores page scrolling.
 * @returns {void}
 *
 * Last Updated: 2026-02-23
 * Author: Cyrus Carbungco
 * Last Updated By: Cyrus Carbungco
 */
function closeBookingDetailsModal() {
    document.getElementById('bookingDetailsModal').classList.remove('active');
    document.body.style.overflow = '';
}

 
document.addEventListener('DOMContentLoaded', function () {
    updateStats();
    updateStatusFilterCounts();
 
    // Search input
    const bookingsSearch = document.getElementById('bookingsSearch');
    if (bookingsSearch) {
        bookingsSearch.addEventListener('input', function(e) {
            applyFilters(e.target.value);
        });
}

    // Sort select
    const bookingsSort = document.getElementById('bookingsSort');
    if (bookingsSort) {
        bookingsSort.addEventListener('change', function(e) {
            sortBookings(e.target.value);
        });
    }

    // Status filter tabs
    document.querySelectorAll('.statusFilterBtn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            filterByStatus(btn.getAttribute('data-status'));
        });
    });

    // Event delegation — card buttons & card click
    document.addEventListener('click', function (e) {
        const reschedule = e.target.closest('.btnPageReschedule');
        const cancel  = e.target.closest('.btnPageCancel');
        const del  = e.target.closest('.btnPageDelete');
        const card = e.target.closest('.bookingCard');

        if (reschedule) {
            e.stopPropagation();
            currentEditingBooking = reschedule.getAttribute('data-booking-id');
            const bookingCard = document.querySelector(`.bookingCard[data-booking-id="${currentEditingBooking}"]`);
            showTestDriveModal(Number(reschedule.getAttribute('data-car-id')), readBookingFromCard(bookingCard));
        } else if (cancel) {
            e.stopPropagation();
            cancelBooking(cancel.getAttribute('data-booking-id'));
        } else if (del) {
            e.stopPropagation();
            deleteBooking(del.getAttribute('data-booking-id'));
        } else if (card && !e.target.closest('button')) {
            viewBookingDetails(card.getAttribute('data-booking-id'));
        }
    });
 
    document.querySelectorAll('#closeModalBtn, #closeModalBtn2, .modalClose').forEach(function(btn) {
        btn.addEventListener('click', closeBookingDetailsModal);
    });

    // Handle Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeBookingDetailsModal();
        }
    });
});