const mainImage = document.querySelector('.carImages .mainImage');
const ratingBars = document.querySelectorAll('.ratingRow');
const recoGrid = document.querySelector('.recoGrid');
const garageBtn = document.querySelector('.btnAddGarage');
const ratingAverage = document.querySelector('.rating-average strong');
const ratingCount = document.querySelector('.rating-count');
const mobDots = document.querySelector('.mobDots');
const thumbRow = document.querySelector('.thumbRow');
const mobMain = document.querySelector('.mobMain');
const reviewList = document.querySelector('.reviewList'); 
const carSpecs = document.querySelector('.detailMain ul'); 
const specItems = carSpecs.querySelectorAll('li');
const priceElements = document.querySelectorAll('.carPrice, .mobBottomBar div'); 
const carName = document.querySelector('.carName');
const carDesc = document.querySelector('.carDesc'); 

document.addEventListener('DOMContentLoaded', function () {
    loadCarData(); 
     
       if (garageBtn) {
           garageBtn.addEventListener('click', toggleGarageDetail);
       }
});

/*  
 * DOCU: Retrieves the car ID from the URL query parameters.
 * @param {void} - Does not take any parameters.
 * @returns {number} - The car ID parsed from the URL.
 * @throws {TypeError} - If URL parameters cannot be read.
 *  
 * Last Updated: 2026-02-14  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function getCarIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id'));
}

 

/*  
 * DOCU: Loads car data for the current page and updates all sections.
 * @param {void} - Does not take any parameters.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If carDatabase or required DOM elements are undefined.
 *  
 * Last Updated: 2026-02-14  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function loadCarData() { 
    const carId = getCarIdFromURL();
    
    if (!carId) {
        console.log("No car ID found in URL. Redirecting to listings page.");
        window.location.href = 'carPage.html';
        return;
    }

    const car = carDatabase.find(c => c.id === carId);
    
    if (!car) {
        console.log("Car not found for ID:", carId, "Redirecting to listings page.");
        window.location.href = 'carPage.html';
        return;
    } 
    document.title = `${car.model} — MotorElite`;  
    carName.textContent = car.model;
    carDesc.textContent = car.description;


    for (let i = 0; i < priceElements.length; i++) {
        priceElements[i].textContent = '$' + car.price.toLocaleString();
    }

 
    updateCarImages(car); 
    updateSpecifications(car); 
    updateReviews(car);
    updateRecommendations(car); 
    window.currentCar = car; 
}

 
/*  
 * DOCU: Updates the main and thumbnail car images.
 * @param {object} car - The car object containing images and model info.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If car.images or DOM elements are undefined.
 *  
 * Last Updated: 2026-02-15  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function updateCarImages(car) { 
    let lastImageIndex = 0;
    
    if (mainImage) {
        mainImage.src = car.images[0];
        mainImage.alt = car.model;
    }
    
    if (thumbRow) {
      // Clear previous thumbnails
        thumbRow.innerHTML = '';

        // Loop through car images
        for (let i = 0; i < car.images.length; i++) {
            const imgEl = document.createElement('img');
            imgEl.setAttribute('src', car.images[i]);
            imgEl.setAttribute('alt', `${car.model} - view ${i + 1}`);
            imgEl.setAttribute('data-index', i);
            imgEl.classList.add('thumb');
            if (i === 0) imgEl.classList.add('active');

            // Append to the thumbnail row
            thumbRow.appendChild(imgEl);
        }

        
        thumbRow.querySelectorAll('.thumb').forEach(thumb => {
            thumb.addEventListener('click', function () {
                const index = parseInt(this.getAttribute('data-index')); 
                const direction = index > lastImageIndex ? 'left' : 'right';
                 
                if (mainImage) {
                    mainImage.classList.add(`slide-${direction}`);
                    
                    setTimeout(() => {
                        mainImage.src = car.images[index];
                        mainImage.classList.remove(`slide-${direction}`);
                    }, 200); 
                }
                 
                if (mobMain) {
                    mobMain.classList.add(`slide-${direction}`);
                    
                    setTimeout(() => {
                        mobMain.src = car.images[index];
                        mobMain.classList.remove(`slide-${direction}`);
                    }, 200);
                }
                 
                thumbRow.querySelectorAll('.thumb').forEach(function(t) {
                    t.classList.remove('active');
                });
                
                this.classList.add('active');
                updateMobileMain(index); 
                lastImageIndex = index;
            });
        });
    }
     
    if (mobMain) {
        mobMain.src = car.images[0];
        mobMain.alt = car.model;
        mobMain.style.backgroundSize = 'contain'; 
    }
    
    // Initialize mobile dots with animation
    if (mobDots) {
     // Clear previous dots
        mobDots.innerHTML = '';

        // Loop through images and create dots
        for (let i = 0; i < car.images.length; i++) {
            const dot = document.createElement('div');
            dot.classList.add('mobDot');
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('data-index', i);

            mobDots.appendChild(dot);
        }

        
        mobDots.querySelectorAll('.mobDot').forEach(function(dot) {
            dot.addEventListener('click', function () {
                const index = parseInt(dot.getAttribute('data-index')); 
                const direction = index > lastImageIndex ? 'left' : 'right';
        
                // Animate mobile main image
                if (mobMain) {
                    mobMain.classList.add('slide-' + direction);
        
                    setTimeout(function() {
                        mobMain.src = car.images[index];
                        mobMain.classList.remove('slide-' + direction);
                    }, 200);
                } 
                if (mainImage) {
                    mainImage.classList.add('slide-' + direction);
        
                    setTimeout(function() {
                        mainImage.src = car.images[index];
                        mainImage.classList.remove('slide-' + direction);
                    }, 200);
                } 
                updateMobileMain(index); 
                if (thumbRow) {
                    thumbRow.querySelectorAll('.thumb').forEach(function(t) {
                        t.classList.remove('active');
                    });
                    const thumbs = thumbRow.querySelectorAll('.thumb');
                    if (thumbs[index]) {
                        thumbs[index].classList.add('active');
                    }
                }
         
                lastImageIndex = index;
            });
        });
        
    }
}

/*  
 * DOCU: Updates the main mobile image based on selected thumbnail.
 * @param {number} index - The index of the image to display.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If window.currentCar or DOM elements are undefined.
 *  
 * Last Updated: 2026-02-15  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function updateMobileMain(index) { 
    const car = window.currentCar;
    
    
    if (mobMain) { 
        mobMain.src = car.images[index];
        mobMain.alt = car.model;
        mobMain.style.backgroundSize = 'contain'; 
    }
    
    document.querySelectorAll('.mobDot').forEach(function(dot, i) {
        dot.classList.toggle('active', i === index);
    });
    
}

 
/*  
 * DOCU: Updates car specifications for desktop and mobile views.
 * @param {object} car - The car object containing specifications.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If spec DOM elements are undefined.
 *  
 * Last Updated: 2026-02-14  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function updateSpecifications(car) {
    const specs = [
        { name: 'Fuel Type', value: car.fuelType },
        { name: 'Top Speed', value: `${car.topSpeed} km/h` },
        { name: 'Battery', value: car.kwh },
        { name: 'Seating', value: `${car.seats} Seats` },
        { name: 'Transmission', value: car.transmission }
    ];
 
    if (carSpecs) {
        specs.forEach(function(spec, index) {
            if (specItems[index]) {
                const specName = specItems[index].querySelector('.specName');
                const specVal = specItems[index].querySelector('.specVal');
                if (specName) specName.textContent = spec.name;
                if (specVal) specVal.textContent = spec.value;
            }
        });
    }
     
}

 
/*  
 * DOCU: Populates the car reviews section .
 * @param {object} car - The car object containing reviews.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If reviewList or car.reviews are undefined.
 *  
 * Last Updated: 2026-02-14  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function updateReviews(car) {
    if (!reviewList) return;

    // No reviews
    if (!car.reviews || car.reviews.length === 0) {
        reviewList.innerHTML = `
            <p style="padding: 2rem; text-align: center; color: #666;">
                No reviews yet. Be the first to review this car!
            </p>
        `;
        return;
    }

    // Clear existing reviews
    reviewList.innerHTML = '';

    // Loop through reviews
    for (let i = 0; i < car.reviews.length; i++) {
        const review = car.reviews[i];
        const now = new Date();

        reviewList.innerHTML += `
            <article class="reviewItem">
                <div class="reviewHeader">
                    <div class="reviewer">
                        <div class="reviewerAvatar">${review.username.charAt(0).toUpperCase()}</div>
                        <div>
                            <p class="reviewerName">${review.username}</p>
                            <div class="reviewerStars">
                                ${renderStars(review.rating)}
                            </div>
                        </div>
                    </div>
                    <time datetime="${now.toISOString()}" class="reviewDate">
                        ${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </time>
                </div>
                <p class="reviewBody">${review.comment}</p>
            </article>
        `;
    }

    updateReviewStats(car);
}

/*  
 * DOCU: Updates review statistics.
 * @param {object} car - The car object containing reviews.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If rating DOM elements or car.reviews are undefined.
 *  
 * Last Updated: 2026-02-14  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function updateReviewStats(car) {
    if (!car.reviews || car.reviews.length === 0) return;

    // Calculate average rating
    const avgRating = car.rating;
    const reviewCount = car.reviews.length; 
    if (ratingAverage) ratingAverage.textContent = avgRating.toFixed(1);
    if (ratingCount) ratingCount.textContent = `(${reviewCount} review${reviewCount !== 1 ? 's' : ''})`;

    // Calculate rating distribution 
    const distribution = [0, 0, 0, 0, 0];  
    
    for (var i = 0; i < car.reviews.length; i++) {
        const review = car.reviews[i];
        const starIndex = Math.floor(review.rating) - 1;
        if (starIndex >= 0 && starIndex < 5) {
            distribution[starIndex]++;
        }
    }
    

    // Update rating bars
    distribution.reverse().forEach(function(count, index) {
        if (ratingBars[index]) {
            const percentage = reviewCount > 0 ? Math.round((count / reviewCount) * 100) : 0;
            const barFill = ratingBars[index].querySelector('.barFill');
            const pct = ratingBars[index].querySelector('.pct');
            
            if (barFill) {
                barFill.style.width = percentage + '%';
            }
            if (pct) pct.textContent = percentage + '%';
        }
    });
    
}

 
/*  
 * DOCU: Displays recommended cars.
 * @param {object} car - The car object for which recommendations are generated.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If recoGrid or carDatabase are undefined.
 *  
 * Last Updated: 2026-02-14  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function updateRecommendations(car) {
    if (!recoGrid) return;

    // Get cars from same brand, excluding current car
    let recommendations = carDatabase
        .filter(c => c.brand === car.brand && c.id !== car.id)
        .slice(0, 4);

    // If not enough cars from same brand, add random cars
    if (recommendations.length < 4) {
        const remaining = carDatabase
            .filter(c => c.id !== car.id && !recommendations.includes(c))
            .slice(0, 4 - recommendations.length);
        recommendations = [...recommendations, ...remaining];
    }

    // Build HTML string using a for loop
    let html = '';
    for (let i = 0; i < recommendations.length; i++) {
        const reco = recommendations[i];
        html += `
        <article class="recoCard" data-car-id="${reco.id}">
            <img src="${reco.images[0]}" 
                 class="ph"  
                 alt="${reco.model}">
            <div class="recoCardBody">
                <h3 class="recoName">${reco.model}</h3>
                <p class="recoPrice">$${reco.price.toLocaleString()}</p>
            </div>
        </article>
        `;
    }

    recoGrid.innerHTML = html;

    // Add click listener
    recoGrid.addEventListener('click', function(e) {
        const recoCard = e.target.closest('.recoCard');  
        if (recoCard) {
            const carId = recoCard.getAttribute('data-car-id');
            if (carId) {
                window.location.href = 'detail.html?id=' + carId;
            }
        }
    });
    
}


 /*  
 * DOCU: Toggles the “Add to Garage” button for the detail page and shows a toast message.
 * @param {void} - Does not take any parameters.
 * @returns {void} - Does not return a value.
 * @throws {TypeError} - If garageBtn or window.currentCar is undefined.
 *  
 * Last Updated: 2026-02-14  
 * Author: Cyrus Carbungco  
 * Last Updated By: Cyrus Carbungco  
 */
function toggleGarageDetail() { 
    if (!checkAuthStatus()) {
        loadauthAlert();
        return;
    }

    const car = window.currentCar;
    if (!car) return;
    
    if (!garageBtn) return;
    
    if (garageBtn.classList.contains('active')) {
        // Remove from garage - button is active
        garageBtn.classList.remove('active');
        showToast(`${car.model} removed from garage`, 'Info');
    } else {
        // Add to garage - button is not active
        garageBtn.classList.add('active');
        showToast(`${car.model} added to garage!`, 'Success');
    }
}








