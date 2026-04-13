const scrollTopBtn = document.getElementById('scrollTopBtn');
const header = document.getElementById('header');
const searchBtn = document.getElementById('searchBtn');
const articleSearch = document.getElementById('articleSearch');
const storyCards = document.querySelectorAll('.storyCard');
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const carReviews = {
    'honda-city': {
        name: 'Honda City',
        image: 'hondacity.jpg',
        overallScore: '4.7/5.0',
        ratings: {
            expert: { score: '4.7/5.0', percentage: 94 },
            owner: { score: '4.5/5.0', percentage: 90 },
            aftersales: { score: '5.0/5.0', percentage: 100 }
        }
    },
    'nissan-teranno': {
        name: 'Nissan Teranno',
        image: '../Assets/NewsAndReviews/nissanteranno.jpg',
        overallScore: '4.5/5.0',
        ratings: {
            expert: { score: '4.5/5.0', percentage: 90 },
            owner: { score: '4.3/5.0', percentage: 86 },
            aftersales: { score: '4.5/5.0', percentage: 90 }
        }
    },
    'ford-mustang': {
        name: 'Ford Mustang',
        image: '../Assets/NewsAndReviews/fordmustang.jpg',
        overallScore: '4.5/5.0',
        ratings: {
            expert: { score: '4.8/5.0', percentage: 96 },
            owner: { score: '4.5/5.0', percentage: 90 },
            aftersales: { score: '4.2/5.0', percentage: 84 }
        }
    },
    'toyota-corolla': {
        name: 'Toyota Corolla',
        image: '../Assets/NewsAndReviews/toyotacorolla.jpg',
        overallScore: '4.5/5.0',
        ratings: {
            expert: { score: '4.6/5.0', percentage: 92 },
            owner: { score: '4.7/5.0', percentage: 94 },
            aftersales: { score: '4.8/5.0', percentage: 96 }
        }
    },
    'suzuki-celerio': {
        name: 'Suzuki Celerio',
        image: '../Assets/NewsAndReviews/suzukicelerio.jpg',
        overallScore: '4.5/5.0',
        ratings: {
            expert: { score: '4.3/5.0', percentage: 86 },
            owner: { score: '4.5/5.0', percentage: 90 },
            aftersales: { score: '4.4/5.0', percentage: 88 }
        }
    }
};

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }

    if (window.pageYOffset > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

if (searchBtn && articleSearch) {
    searchBtn.addEventListener('click', () => {
        const searchTerm = articleSearch.value.trim().toLowerCase();
        performSearch(searchTerm);

        if (searchTerm) {
            const latestStoriesSection = document.getElementById('latestStories');
            if (latestStoriesSection) {
                latestStoriesSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });

    articleSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });

    articleSearch.addEventListener('input', () => {
        if (articleSearch.value.trim() === '') {
            performSearch('');
        }
    });
}

/*
 * DOCU: Filters story cards and news cards based on a search term, toggling their visibility
 * @param {string} searchTerm - The lowercase trimmed search keyword to match against titles, summaries, and article IDs
 *
 * Last Updated: 2026-02-18
 * Author: Princess
 * Last Updated By: Rexie
 */
function performSearch(searchTerm) {
    const storyCards = document.querySelectorAll('.storyCard');
    const newsCards = document.querySelectorAll('.newsCard');

    storyCards.forEach(card => {
        const title = card.querySelector('.storyMainTitle');
        const summary = card.querySelector('.storySummary');
        const readMoreLink = card.querySelector('.readMoreLink');

        const titleText = title ? title.getAttribute('data-search-text') || title.textContent.toLowerCase() : '';
        const summaryText = summary ? summary.getAttribute('data-search-text') || summary.textContent.toLowerCase() : '';
        const articleId = readMoreLink ? readMoreLink.getAttribute('href') : '';

        if (!title.getAttribute('data-search-text')) {
            title.setAttribute('data-search-text', title.textContent.toLowerCase());
        }
        if (summary && !summary.getAttribute('data-search-text')) {
            summary.setAttribute('data-search-text', summary.textContent.toLowerCase());
        }

        if (searchTerm === '') {
            card.setAttribute('data-hidden', 'false');
            card.style.display = '';
            card.style.opacity = '1';
        } else {
            const isMatch = titleText.includes(searchTerm) || summaryText.includes(searchTerm) || articleId.includes(searchTerm);

            if (isMatch) {
                card.setAttribute('data-hidden', 'false');
                card.style.display = '';
                card.style.opacity = '1';
            } else {
                card.setAttribute('data-hidden', 'true');
                card.style.display = 'none';
                card.style.opacity = '0';
            }
        }
    });

    newsCards.forEach(card => {
        const title = card.querySelector('.newsCardTitle');
        const excerpt = card.querySelector('.newsCardExcerpt');
        const readMoreBtn = card.querySelector('.newsReadMoreBtn');

        const titleText = title ? title.getAttribute('data-search-text') || title.textContent.toLowerCase() : '';
        const excerptText = excerpt ? excerpt.getAttribute('data-search-text') || excerpt.textContent.toLowerCase() : '';
        const articleId = readMoreBtn ? readMoreBtn.getAttribute('href') : '';

        if (title && !title.getAttribute('data-search-text')) {
            title.setAttribute('data-search-text', title.textContent.toLowerCase());
        }
        if (excerpt && !excerpt.getAttribute('data-search-text')) {
            excerpt.setAttribute('data-search-text', excerpt.textContent.toLowerCase());
        }

        if (searchTerm === '') {
            card.setAttribute('data-hidden', 'false');
            card.style.display = '';
            card.style.opacity = '1';
        } else {
            const isMatch = titleText.includes(searchTerm) || excerptText.includes(searchTerm) || articleId.includes(searchTerm);

            if (isMatch) {
                card.setAttribute('data-hidden', 'false');
                card.style.display = '';
                card.style.opacity = '1';
            } else {
                card.setAttribute('data-hidden', 'true');
                card.style.display = 'none';
                card.style.opacity = '0';
            }
        }
    });

    updateNoResultsMessage(searchTerm);
}

/*
 * DOCU: Shows or hides "no results" messages for the latest stories and car news sections based on visible cards
 * @param {string} searchTerm - The current search keyword; empty string resets visibility
 *
 * Last Updated: 2026-02-18
 * Author: Princess
 * Last Updated By: Rexie
 */
function updateNoResultsMessage(searchTerm) {
    const latestStoriesList = document.querySelector('.latestStoriesList');
    const newsGrid = document.querySelector('.newsGrid');

    let storiesNoResult = document.getElementById('storiesNoResult');
    let newsNoResult = document.getElementById('newsNoResult');

    if (!storiesNoResult && latestStoriesList) {
        storiesNoResult = document.createElement('p');
        storiesNoResult.setAttribute('id', 'storiesNoResult');
        storiesNoResult.setAttribute('data-visible', 'false');
        storiesNoResult.style.cssText = 'display:none; color:#888; padding:1rem 0; font-style:italic;';
        storiesNoResult.textContent = 'No stories match your search.';
        latestStoriesList.appendChild(storiesNoResult);
    }

    if (!newsNoResult && newsGrid) {
        newsNoResult = document.createElement('p');
        newsNoResult.setAttribute('id', 'newsNoResult');
        newsNoResult.setAttribute('data-visible', 'false');
        newsNoResult.style.cssText = 'display:none; color:#888; padding:1rem 0; font-style:italic;';
        newsNoResult.textContent = 'No news match your search.';
        newsGrid.appendChild(newsNoResult);
    }

    if (searchTerm === '') {
        if (storiesNoResult) {
            storiesNoResult.setAttribute('data-visible', 'false');
            storiesNoResult.style.display = 'none';
        }
        if (newsNoResult) {
            newsNoResult.setAttribute('data-visible', 'false');
            newsNoResult.style.display = 'none';
        }
        return;
    }

    const visibleStories = document.querySelectorAll('.storyCard[data-hidden="false"]');
    const visibleNews = document.querySelectorAll('.newsCard[data-hidden="false"]');

    if (storiesNoResult) {
        if (visibleStories.length === 0) {
            storiesNoResult.setAttribute('data-visible', 'true');
            storiesNoResult.style.display = 'block';
        } else {
            storiesNoResult.setAttribute('data-visible', 'false');
            storiesNoResult.style.display = 'none';
        }
    }

    if (newsNoResult) {
        if (visibleNews.length === 0) {
            newsNoResult.setAttribute('data-visible', 'true');
            newsNoResult.style.display = 'block';
        } else {
            newsNoResult.setAttribute('data-visible', 'false');
            newsNoResult.style.display = 'none';
        }
    }
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';

            setTimeout(() => {
                entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

storyCards.forEach(card => observer.observe(card));

let currentFeaturedCar = 'honda-city';

/*
 * DOCU: Updates the featured review section with a new car's image, name, and rating bars
 * @param {string} newCarId - The key of the car in the carReviews object to display as featured
 *
 * Last Updated: 2026-02-18
 * Author: Princess
 * Last Updated By: Rexie
 */
function updateFeaturedReview(newCarId) {
    const newCar = carReviews[newCarId];
    if (!newCar || newCarId === currentFeaturedCar) return;

    const featuredReview = document.querySelector('.featuredReview');

    document.querySelector('.reviewCarName').textContent = newCar.name;

    const img = document.querySelector('.featuredReviewImage img');
    img.src = newCar.image;
    img.alt = newCar.name;

    const ratingItems = document.querySelectorAll('.ratingItem');

    animateRatingBar(ratingItems[0].querySelector('.ratingFill'), newCar.ratings.expert.percentage);
    ratingItems[0].querySelector('.ratingScore').textContent = newCar.ratings.expert.score;

    animateRatingBar(ratingItems[1].querySelector('.ratingFill'), newCar.ratings.owner.percentage);
    ratingItems[1].querySelector('.ratingScore').textContent = newCar.ratings.owner.score;

    animateRatingBar(ratingItems[2].querySelector('.ratingFill'), newCar.ratings.aftersales.percentage);
    ratingItems[2].querySelector('.ratingScore').textContent = newCar.ratings.aftersales.score;

    updateRelatedReviews(currentFeaturedCar, newCarId);
    currentFeaturedCar = newCarId;
}

/*
 * DOCU: Animates a rating bar from 0% to the target width with a transition effect
 * @param {HTMLElement} element - The rating fill element whose width will be animated
 * @param {number} targetPercentage - The target width percentage (0-100)
 *
 * Last Updated: 2026-02-18
 * Author: Princess
 * Last Updated By: Rexie
 */
function animateRatingBar(element, targetPercentage) {
    if (!element) return;

    element.style.width = '0%';

    setTimeout(() => {
        element.style.transition = 'width 0.6s ease-out';
        element.style.width = targetPercentage + '%';
    }, 50);
}

/*
 * DOCU: Updates the active state of related review cards by removing active from all and adding it to the newly selected car
 * @param {string} oldCarId - The key of the previously featured car
 * @param {string} newCarId - The key of the newly selected car to mark as active
 *
 * Last Updated: 2026-02-18
 * Author: Princess
 * Last Updated By: Rexie
 */
function updateRelatedReviews(oldCarId, newCarId) {
    const allCards = document.querySelectorAll('.relatedReviewCard');

    allCards.forEach(card => {
        card.classList.remove('active');

        if (card.getAttribute('data-car') === newCarId) {
            card.classList.add('active');
        }
    });
}

/*
 * DOCU: Initializes click and keyboard event listeners on related review cards and pre-caches search data attributes on story and news cards
 *
 * Last Updated: 2026-02-18
 * Author: Princess
 * Last Updated By: Rexie
 */
document.addEventListener('DOMContentLoaded', () => {
    const relatedCards = document.querySelectorAll('.relatedReviewCard');

    relatedCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.style.userSelect = 'none';

        card.addEventListener('click', () => {
            const carId = card.getAttribute('data-car');

            if (carId && carId !== currentFeaturedCar) {
                card.classList.add('active');

                updateFeaturedReview(carId);

                console.log(`Switched to ${carReviews[carId].name}`);
            }
        });

        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `View ${card.querySelector('h4').textContent} review`);

        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });

    const storyCards = document.querySelectorAll('.storyCard');
    storyCards.forEach(card => {
        const title = card.querySelector('.storyMainTitle');
        const summary = card.querySelector('.storySummary');
        const readMoreLink = card.querySelector('.readMoreLink');

        if (title) {
            title.setAttribute('data-search-text', title.textContent.toLowerCase());
        }
        if (summary) {
            summary.setAttribute('data-search-text', summary.textContent.toLowerCase());
        }
        if (readMoreLink) {
            card.setAttribute('data-article-id', readMoreLink.getAttribute('href'));
        }
        card.setAttribute('data-hidden', 'false');
    });

    const newsCards = document.querySelectorAll('.newsCard');
    newsCards.forEach(card => {
        const title = card.querySelector('.newsCardTitle');
        const excerpt = card.querySelector('.newsCardExcerpt');
        const readMoreBtn = card.querySelector('.newsReadMoreBtn');

        if (title) {
            title.setAttribute('data-search-text', title.textContent.toLowerCase());
        }
        if (excerpt) {
            excerpt.setAttribute('data-search-text', excerpt.textContent.toLowerCase());
        }
        if (readMoreBtn) {
            card.setAttribute('data-article-id', readMoreBtn.getAttribute('href'));
        }
        card.setAttribute('data-hidden', 'false');
    });

});