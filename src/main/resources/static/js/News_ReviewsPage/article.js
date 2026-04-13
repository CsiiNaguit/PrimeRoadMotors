/*  
 * DOCU: Stores all article data including title, date, image, summary, and HTML content.  
 * @param {Object} articles - Collection of article objects indexed by article ID  
 * @returns {Object} - Article dataset used for dynamic rendering  
 *  
 * Last Updated: 2026-02-19  
 * Author: Princess Joy Kimayong  
 * Last Updated By: Russel Jay Bayos  
 */
const articles = {
    'honda-crv': {
        title: '2026 Honda CR-V Arrives with Updated AWD and Hybrid Tech',
        date: 'February 14, 2026',
        image: '../Assets/NewsAndReviews/news1.jpg',
        summary: 'Honda has officially introduced the 2026 CR-V featuring improved all-wheel-drive capability and an upgraded hybrid powertrain.',
        content: `
            <p>Honda has officially introduced the 2026 CR-V with significant upgrades in performance, technology, and efficiency. The latest model features an improved all-wheel-drive system that enhances traction and stability in various road conditions, including wet and uneven surfaces. Its refined hybrid powertrain delivers smoother acceleration and better fuel economy compared to the previous generation. Engineers have also optimized the engine calibration to reduce noise and vibration during long drives. These improvements aim to provide a more comfortable and confident driving experience for families and daily commuters.</p>

            <p>Safety remains a major focus in the 2026 CR-V, as Honda equips it with an upgraded Honda Sensing suite. The system includes enhanced collision mitigation braking, adaptive cruise control with improved responsiveness, and lane-keeping assist for better highway stability. Blind-spot monitoring and rear cross-traffic alert are now more precise and reliable. The vehicle’s body structure has also been reinforced to improve crash protection. With these advancements, Honda continues to prioritize both driver assistance and passenger safety.</p>

            <p>Inside the cabin, the CR-V offers a more premium and refined interior design. A larger high-resolution touchscreen display supports wireless Apple CarPlay and Android Auto for seamless smartphone connectivity. Improved seat cushioning and upgraded materials enhance overall comfort during long trips. Additional USB-C charging ports and a premium sound system add convenience for passengers. With its combination of technology, efficiency, and comfort, the 2026 CR-V remains a strong contender in the compact SUV segment.</p>

        `
    },
    'toyota-corolla': {
        title: 'Toyota Expands Hybrid Lineup with New Corolla Cross Variant',
        date: 'February 13, 2026',
        image: '../Assets/NewsAndReviews/news2.jpg',
        summary: 'Toyota unveiled a new hybrid variant of the Corolla Cross, combining practicality with improved fuel economy.',
        content: `
            <p>Toyota has expanded its hybrid offerings with the introduction of a new Corolla Cross Hybrid variant. The updated hybrid system provides smoother transitions between electric and gasoline power, improving overall driving refinement. Fuel efficiency has been enhanced, making it ideal for daily commuting and long-distance travel. Toyota also optimized the battery performance to ensure consistent power delivery in different driving conditions. This new model reflects Toyota’s long-term commitment to sustainable mobility solutions.</p>

            <p>The exterior design features subtle updates, including a redesigned grille, sharper LED headlights, and newly styled alloy wheels. These enhancements give the Corolla Cross a more modern and dynamic appearance. Despite its compact dimensions, the vehicle offers generous cargo space and flexible seating arrangements. Its elevated ride height provides better road visibility for drivers. Toyota maintains its focus on practicality while enhancing overall style.</p>

            <p>Inside the cabin, drivers will find a redesigned dashboard layout with improved ergonomics and materials. A larger infotainment screen offers clearer graphics and faster response times. Toyota Safety Sense comes standard, featuring pre-collision warning, lane departure alert, and adaptive cruise control. The cabin is designed to reduce road noise for a quieter ride. With these updates, the Corolla Cross Hybrid strengthens Toyota’s position in the growing electrified SUV market.</p>
        `
    },
    'mitsubishi-triton': {
        title: 'Mitsubishi Launches Next-Gen Triton with Bold Redesign',
        date: 'February 12, 2026',
        image: '../Assets/NewsAndReviews/news3.jpg',
        summary: 'Mitsubishi has revealed the next-generation Triton pickup, showcasing a tougher exterior design and improved off-road capability.',
        content: `
            <p>Mitsubishi has unveiled the next-generation Triton with a bold and aggressive new design. Built on a reinforced chassis, the pickup offers improved durability and structural strength. The redesigned front fascia, muscular body lines, and LED lighting give it a commanding road presence. Engineers have also enhanced ground clearance to improve off-road capability. These updates position the Triton as a strong competitor in the pickup truck segment.</p>

            <p>Under the hood, the new Triton features upgraded diesel engine options that deliver stronger torque and better fuel efficiency. The suspension system has been refined to provide improved comfort on highways and rough terrain. Enhanced towing capacity makes it suitable for heavy-duty tasks and recreational use. Mitsubishi focused on balancing power with efficiency for practical daily use. These mechanical upgrades ensure reliable performance in various driving environments.</p>

            <p>The interior now features higher-quality materials and a larger touchscreen infotainment system. Improved seat comfort and better sound insulation enhance the overall driving experience. Advanced safety systems, including driver-assistance technologies, provide additional security for passengers. Modern connectivity features allow seamless smartphone integration. With these improvements, the Triton combines toughness with comfort and advanced technology.</p>
        `
    },
    'suzuki-swift': {
        title: 'Suzuki Introduces All-New Swift with Sportier Look',
        date: 'February 11, 2026',
        image: '../Assets/NewsAndReviews/news4.jpg',
        summary: 'Suzuki has launched the latest generation Swift with a sharper, more modern design.',
        content: `
            <p>Suzuki has launched the all-new Swift with a refreshed and sportier exterior design. The updated model features sharper LED headlights, a redesigned grille, and improved aerodynamics. These changes enhance both its visual appeal and fuel efficiency. The compact dimensions make it perfect for city driving and tight parking spaces. Suzuki continues to focus on affordability while improving overall styling.</p>

            <p>Performance upgrades include a more efficient engine lineup and refined transmission options. The Swift delivers smoother acceleration and improved fuel economy for daily commuting. Suspension tuning has been improved to provide better ride comfort and handling stability. The lightweight structure contributes to agile maneuverability. These enhancements make the Swift enjoyable to drive in urban environments.</p>

            <p>Inside, the cabin features a modern dashboard layout and a digital instrument display. The upgraded infotainment system supports smartphone connectivity and clearer graphics. Improved seating materials provide greater comfort for both driver and passengers. Safety features have been enhanced to meet current global standards. The new Swift remains a stylish and practical hatchback for young drivers and professionals.</p>
        `
    },
    'nissan-navara': {
        title: 'Nissan Unveils Updated Navara with Advanced Safety Features',
        date: 'February 10, 2026',
        image: '../Assets/NewsAndReviews/news5.jpg',
        summary: 'Nissan has refreshed the Navara pickup with a redesigned front grille and upgraded technology.',
        content: `
            <p>Nissan has introduced an updated version of the Navara pickup with improved styling and durability. The redesigned grille and LED lighting give the truck a more aggressive appearance. Structural reinforcements enhance overall strength and long-term reliability. The updated design reflects Nissan’s commitment to combining ruggedness with modern appeal. These improvements strengthen its presence in competitive pickup markets.</p>

            <p>Mechanical upgrades include a refined diesel engine that offers better fuel efficiency and smoother power delivery. The suspension system has been adjusted to provide greater ride comfort on highways and uneven terrain. Enhanced towing capacity allows the Navara to handle heavy loads with confidence. Engineers focused on balancing strength with daily driving comfort. This versatility makes it suitable for both work and lifestyle use.</p>

            <p>Inside the cabin, the Navara features upgraded materials and improved seating comfort. The updated infotainment system provides better connectivity and user-friendly controls. Advanced safety technologies such as intelligent emergency braking and lane intervention are now more responsive. A surround-view monitoring system adds convenience during parking and tight maneuvers. With these upgrades, Nissan ensures the Navara remains competitive in the global pickup segment.</p>
        `
    },
    'honda-civic': {
        title: 'Honda Civic 2026 Gains Tech Upgrade and Improved Performance',
        date: 'February 9, 2026',
        image: '../Assets/NewsAndReviews/news6.jpg',
        summary: "Honda's 2026 Civic receives a technology boost, including a new infotainment system and enhanced connectivity features.",
        content: `
            <p>The 2026 Honda Civic receives notable improvements in performance and efficiency. Engineers refined the engine tuning to deliver smoother acceleration and better throttle response. Fuel economy has been optimized to meet modern efficiency standards. Suspension adjustments provide improved ride comfort without sacrificing sporty handling. These upgrades reinforce the Civic’s reputation for reliability and driving enjoyment.</p>

            <p>The exterior design maintains its sleek and modern look with subtle refinements to lighting and aerodynamics. Updated LED headlights and redesigned wheels enhance its visual appeal. The Civic continues to offer a balanced profile suitable for both students and professionals. Honda focuses on blending practicality with contemporary styling. The sedan remains one of the most recognizable models in its class.</p>

            <p>Inside, the Civic features a larger infotainment display with faster software response and wireless connectivity. Premium materials and improved seating comfort elevate the cabin experience. Advanced driver-assistance systems enhance safety during daily commutes. Additional charging ports and convenience features add practicality for passengers. With these enhancements, the 2026 Civic continues to compete strongly in the compact car market.</p>
        `
    }
};

/*  
 * DOCU: Initializes article loading and sidebar updates once the DOM is fully loaded.  
 * @param {Event} DOMContentLoaded - Fired when initial HTML document has been completely loaded  
 * @returns {void}  
 *  
 * Last Updated: 2026-02-19  
 * Author: Princess Joy Kimayong  
 * Last Updated By: Russel Jay Bayos  
 */
document.addEventListener('DOMContentLoaded', () => {
    loadArticle();
    updateSidebarLinks();
});


/*  
 * DOCU: Retrieves the article ID from the URL query parameter.  
 * @returns {string} - The article ID from the URL or default value 'honda-crv'  
 *  
 * Last Updated: 2026-02-19  
 * Author: Princess Joy Kimayong   
 * Last Updated By: Russel Jay Bayos  
 */
function getArticleId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('article') || 'honda-crv';
}


/*  
 * DOCU: Loads and renders the selected article content dynamically into the page.  
 * @returns {void}  
 * @throws {TypeError} - If selected article does not exist in dataset  
 *  
 * Last Updated: 2026-02-19  
 * Author: Princess Joy Kimayong   
 * Last Updated By: Russel Jay Bayos  
 */
function loadArticle() {
    const articleId = getArticleId();
    const article = articles[articleId];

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
 * DOCU: Updates the sidebar with up to five related articles excluding the current one.  
 * @returns {void}  
 * @throws {TypeError} - If sidebar container does not exist  
 *  
 * Last Updated: 2026-02-19  
 * Author: Princess Joy Kimayong   
 * Last Updated By: Russel Jay Bayos  
 */
function updateSidebarLinks() {
    const currentArticleId = getArticleId();
    const sidebar = document.querySelector('.sidebarWidget');

    if (!sidebar) return;

    sidebar.innerHTML = '<h2 class="widgetTitle">READ MORE POSTS</h2>';

    let count = 0;
    for (const [id, article] of Object.entries(articles)) {
        if (id !== currentArticleId && count < 5) {
            const sidebarArticle = document.createElement('div');
            sidebarArticle.className = 'sidebarArticle';
            sidebarArticle.innerHTML = `
                <div class="sidebarArticleThumb">
                    <img src="${article.image}" alt="${article.title}">
                </div>
                <h4>${article.title}</h4>
                <p>${article.summary}</p>
                <a href="readmore.html?article=${id}" class="sidebarReadMore">Read more</a>
            `;
            sidebar.appendChild(sidebarArticle);
            count++;
        }
    }
}

