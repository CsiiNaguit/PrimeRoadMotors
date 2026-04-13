/*  
 * DOCU: Stores all car news article data including title, date, image, and HTML content.  
 * @param {Object} carNewsArticles - Collection of car news articles indexed by article ID  
 * @returns {Object} - Car news dataset used for dynamic rendering  
 *  
 * Last Updated: 2026-02-19  
 * Author: Princess Joy Kimayong 
 * Last Updated By: Russel Jay Bayos  
 */
const carNewsArticles = {
    'honda-recall': {
        title: 'Honda Recalls Selected Vehicles Over Fuel Pump Concern',
        date: 'February 12, 2026',
        image: '../Assets/NewsAndReviews/carnews1.jpg',
        content: `
            <p>Honda has announced a recall affecting several models due to a potential issue with the fuel pump assembly. According to the company, the defect could cause the engine to stall while driving, increasing the risk of accidents. The recall covers selected units produced within a specific manufacturing period. Honda clarified that not all vehicles are affected, and owners can verify their vehicle identification number through authorized dealerships. The company stated that no major injuries have been reported in connection with the issue.</p>

            <p>Dealerships have been instructed to inspect and replace the faulty fuel pump components free of charge. Honda emphasized that customer safety remains its top priority and encouraged owners to schedule service appointments as soon as possible. Notifications are being sent to affected customers through mail and digital channels. The repair process is expected to take only a few hours, depending on dealership workload. Owners are advised not to ignore warning signs such as engine hesitation or difficulty starting.</p>

            <p>This recall comes as automakers worldwide face stricter quality control standards and increased safety monitoring. Industry analysts note that recalls, while costly, are essential for maintaining brand trust and long-term reliability. Honda reassured customers that it is reviewing production procedures to prevent similar issues in the future. The company continues to monitor the situation closely and provide updates when necessary. Despite the recall, Honda maintains strong sales performance in key global markets.</p>
        `
    },
    'toyota-sales': {
        title: 'Toyota Reports Strong SUV Sales Growth in Early 2026',
        date: 'February 12, 2026',
        image: '../Assets/NewsAndReviews/carnews2.jpg',
        content: `
            <p>Toyota has reported a significant increase in SUV sales during the first quarter of 2026, driven by strong demand for hybrid and crossover models. Company executives noted that rising fuel prices and growing environmental awareness have pushed more buyers toward fuel-efficient vehicles. Popular models in the SUV lineup recorded double-digit sales growth compared to the previous year. The brand's reputation for durability and resale value also contributed to the surge. Analysts say Toyota continues to benefit from its early investment in hybrid technology.</p>

            <p>The company highlighted that compact and midsize SUVs remain the top-selling segments in several Asian markets. Customers are increasingly looking for vehicles that combine practicality, safety, and modern technology. Toyota's updated safety features and improved infotainment systems have helped attract younger buyers. Dealers also reported higher showroom traffic and increased online inquiries. These factors indicate sustained momentum for the brand in the coming months.</p>

            <p>Despite global supply chain challenges, Toyota managed to maintain steady production output. The company credited improved logistics planning and diversified sourcing strategies for minimizing disruptions. Executives remain optimistic about continued growth throughout the year. Industry experts believe Toyota's balanced approach to electrification and conventional engines gives it a competitive advantage. With strong SUV demand, the automaker appears well-positioned for another successful year.</p>
        `
    }
};


/*  
 * DOCU: Initializes car news article loading and sidebar updates after DOM is fully loaded.  
 * @param {Event} DOMContentLoaded - Fired when HTML document is completely loaded  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Princess Joy Kimayong 
 * Last Updated By: Russel Jay Bayos  
 */
document.addEventListener('DOMContentLoaded', () => {
    loadCarNewsArticle();
    updateNewsCarSidebar();
});


/*  
 * DOCU: Retrieves the car news article ID from the URL query parameter.  
 * @returns {string} - The article ID from the URL or default value 'honda-recall'  
 *  
 * Last Updated: 2026-02-19  
 * Author: Princess Joy Kimayong 
 * Last Updated By: Russel Jay Bayos  
 */
function getArticleId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('article') || 'honda-recall';
}


/*  
 * DOCU: Loads and renders the selected car news article dynamically into the page.  
 * @returns {void}  
 * @throws {TypeError} - If selected article does not exist in dataset  
 *  
 * Last Updated: 2026-02-19  
 * Author: Princess Joy Kimayong 
 * Last Updated By: Russel Jay Bayos  
 */
function loadCarNewsArticle() {
    const articleId = getArticleId();
    const article = carNewsArticles[articleId];

    if (article) {
        document.title = `${article.title} | PrimeRoad`;
        document.querySelector('.articleDate').textContent = `Posted on ${article.date}`;
        document.querySelector('.articleTitle').textContent = article.title;
        document.querySelector('.articleFeaturedImage img').src = article.image;
        document.querySelector('.articleFeaturedImage img').alt = article.title;
        document.querySelector('.articleBody').innerHTML = article.content;
    }
}


/*  
 * DOCU: Updates the sidebar with other available car news articles excluding the current one.  
 * @returns {void}  
 * @throws {TypeError} - If sidebar container does not exist  
 *  
 * Last Updated: 2026-02-19  
 * Author: Joey Galolo  
 * Last Updated By: Russel Jay Bayos  
 */
function updateNewsCarSidebar() {
    const currentArticleId = getArticleId();
    const sidebar = document.querySelector('.sidebarWidget');

    if (!sidebar) return;

    sidebar.innerHTML = '<h2 class="widgetTitle">READ MORE NEWS</h2>';

    for (const [id, article] of Object.entries(carNewsArticles)) {
        if (id !== currentArticleId) {
            const sidebarArticle = document.createElement('div');
            sidebarArticle.className = 'sidebarArticle';
            sidebarArticle.innerHTML = `
                <div class="sidebarArticleThumb">
                    <img src="${article.image}" alt="${article.title}">
                </div>
                <h4>${article.title}</h4>
                <p>Posted on ${article.date}</p>
                <a href="carnews.html?article=${id}" class="sidebarReadMore">Read more</a>
            `;
            sidebar.appendChild(sidebarArticle);
        }
    }
}
