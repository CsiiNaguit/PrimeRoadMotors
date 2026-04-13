<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %> 

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Latest automotive news and reviews from PrimeRoad Motors">
    <title>News & Reviews</title>
    <link rel="stylesheet" href="../css/headerFooter.css">
    <link rel="stylesheet" href="../css/News_ReviewsPage/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Krub:wght@300;400;500;700&family=Lusitana:wght@400;700&display=swap" rel="stylesheet">
</head>

<body>

    <header id="header"></header>

    <main class="newsContentWrapper">
        <h1 class="mainHeading">NEWS & <span class="accentText">REVIEWS</span></h1>

        <section class="filterActionRow">
            <nav class="categoryLabels" aria-label="Article categories">
                <span>Categories:</span>
                <a href="#latestStories">Latest Stories</a>
                <a href="#carReviews">Car Reviews</a>
                <a href="#carNews">Car News</a>
            </nav>
            <search class="searchBarContainer">
                <input type="search" placeholder="Search for articles and news" class="articleSearchBar"
                    id="articleSearch">
                <button type="button" class="searchButton" id="searchBtn">
                    <i class="fa-solid fa-magnifying-glass"></i> SEARCH
                </button>
            </search>
        </section>

        <section class="heroSection">
            <article class="heroFeature">
                <a href="https://youtu.be/WL3C_WmiNbE" target="_blank" rel="noopener" class="facadeLink">
                    <div class="contentFacade largeHeroPart">
                        <img src="https://img.youtube.com/vi/WL3C_WmiNbE/maxresdefault.jpg"
                            alt="2026 Honda CR-V vs Toyota RAV4" class="facadeImage">
                        <div class="playOverlay">
                            <i class="fa-solid fa-play"></i>
                        </div>
                        <figcaption class="titleOverlay">
                            2026 Honda CR-V vs Toyota RAV4: The Ultimate Crossover Battle
                        </figcaption>
                        <div class="hoverInfoContent">
                            <h3 class="hoverTitle">CR-V vs RAV4 Showdown</h3>
                            <p class="hoverDescription">An in-depth comparison of two of the most popular compact SUVs.
                                We put them head-to-head in performance, efficiency, features, and value to help you
                                decide which is right for you.</p>
                        </div>
                    </div>
                </a>
            </article>
        </section>

        <section class="featureGrid">
            <article class="featureItem">
                <a href="https://youtu.be/OIPo0mFv2EI" target="_blank" rel="noopener" class="facadeLink">
                    <div class="contentFacade gridThumbnail">
                        <img src="../Assets/NewsAndReviews/hondaVsToyota.jpg" alt="Honda vs Toyota" class="facadeImage">
                        <div class="hoverInfoContent">
                            <h3 class="hoverTitleSmall">The Hybrid War</h3>
                            <p class="hoverDescriptionSmall">RAV4 efficiency vs CR-V handling.</p>
                        </div>
                    </div>
                    <h3 class="featureTitle">2026 Rivalry: CR-V vs. RAV4 Prime</h3>
                    <p class="featureText">Which AWD system reigns supreme?</p>
                </a>
            </article>

            <article class="featureItem">
                <a href="https://youtu.be/ZSHA0KjkB7Q" target="_blank" rel="noopener" class="facadeLink">
                    <div class="contentFacade gridThumbnail">
                        <img src="../Assets/NewsAndReviews/jimmysuzuki.jpg" alt="Suzuki Jimny" class="facadeImage">
                        <div class="hoverInfoContent">
                            <h3 class="hoverTitleSmall">Compact Off-Road</h3>
                            <p class="hoverDescriptionSmall">5-door ladder-frame practicality.</p>
                        </div>
                    </div>
                    <h3 class="featureTitle">The New Suzuki Jimny 5-Door</h3>
                    <p class="featureText">Why Suzuki is winning the compact market.</p>
                </a>
            </article>

            <article class="featureItem">
                <a href="https://youtu.be/qZzqdygb-5I" target="_blank" rel="noopener" class="facadeLink">
                    <div class="contentFacade gridThumbnail">
                        <img src="../Assets/NewsAndReviews/toyota.jpg" alt="Toyota RAV4" class="facadeImage">
                        <div class="hoverInfoContent">
                            <h3 class="hoverTitleSmall">6th Gen Reveal</h3>
                            <p class="hoverDescriptionSmall">41.3 MPG benchmarks from road tests.</p>
                        </div>
                    </div>
                    <h3 class="featureTitle">2026 Toyota RAV4: Full Redesign</h3>
                    <p class="featureText">Versatility for every adventure.</p>
                </a>
            </article>
        </section>

        <section class="bottomLayoutSection" id="latestStories">
            <div class="latestStoriesList">
                <h2 class="sectionLabel">LATEST STORIES</h2>

                <article class="storyCard">
                    <div class="storyImageFrame">
                        <img src="../Assets/NewsAndReviews/news1.jpg" alt="Honda CR-V News" class="storyImg">
                    </div>
                    <div class="storyMeta">
                        <h3 class="storyMainTitle">2026 Honda CR-V Arrives with Updated AWD and Hybrid Tech</h3>
                        <p class="storyTimestamp"><time datetime="2026-02-14">Posted on February 14, 2026</time></p>
                        <p class="storySummary">Honda has officially introduced the 2026 CR-V featuring improved
                            all-wheel-drive capability and an upgraded hybrid powertrain. The new model offers better
                            fuel efficiency, enhanced driving stability, and updated safety technology under the Honda
                            Sensing suite.</p>
                        <a href="readmore.html?article=honda-crv" class="readMoreLink">Read more</a>
                    </div>
                </article>

                <article class="storyCard">
                    <div class="storyImageFrame">
                        <img src="../Assets/NewsAndReviews/news2.jpg" alt="Toyota News" class="storyImg">
                    </div>
                    <div class="storyMeta">
                        <h3 class="storyMainTitle">Toyota Expands Hybrid Lineup with New Corolla Cross Variant</h3>
                        <p class="storyTimestamp"><time datetime="2026-02-13">Posted on February 13, 2026</time></p>
                        <p class="storySummary">Toyota unveiled a new hybrid variant of the Corolla Cross, combining
                            practicality with improved fuel economy. The updated powertrain delivers smoother
                            acceleration while maintaining Toyota's reputation for reliability and efficiency.</p>
                        <a href="readmore.html?article=toyota-corolla" class="readMoreLink">Read more</a>
                    </div>
                </article>

                <article class="storyCard">
                    <div class="storyImageFrame">
                        <img src="../Assets/NewsAndReviews/news3.jpg" alt="Mitsubishi News" class="storyImg">
                    </div>
                    <div class="storyMeta">
                        <h3 class="storyMainTitle">Mitsubishi Launches Next-Gen Triton with Bold Redesign</h3>
                        <p class="storyTimestamp"><time datetime="2026-02-12">Posted on February 12, 2026</time></p>
                        <p class="storySummary">Mitsubishi has revealed the next-generation Triton pickup, showcasing a
                            tougher exterior design and improved off-road capability. The new platform increases
                            durability while offering better ride comfort for everyday use.</p>
                        <a href="readmore.html?article=mitsubishi-triton" class="readMoreLink">Read more</a>
                    </div>
                </article>

                <article class="storyCard">
                    <div class="storyImageFrame">
                        <img src="../Assets/NewsAndReviews/news4.jpg" alt="Suzuki News" class="storyImg">
                    </div>
                    <div class="storyMeta">
                        <h3 class="storyMainTitle">Suzuki Introduces All-New Swift with Sportier Look</h3>
                        <p class="storyTimestamp"><time datetime="2026-02-11">Posted on February 11, 2026</time></p>
                        <p class="storySummary">Suzuki has launched the latest generation Swift with a sharper, more
                            modern design. The hatchback now comes with improved fuel efficiency and enhanced safety
                            features to meet global standards.</p>
                        <a href="readmore.html?article=suzuki-swift" class="readMoreLink">Read more</a>
                    </div>
                </article>

                <article class="storyCard">
                    <figure class="storyImageFrame">
                        <img src="../Assets/NewsAndReviews/news5.jpg" alt="Nissan News" class="storyImg">
                    </figure>
                    <div class="storyMeta">
                        <h3 class="storyMainTitle">Nissan Unveils Updated Navara with Advanced Safety Features</h3>
                        <p class="storyTimestamp"><time datetime="2026-02-10">Posted on February 10, 2026</time></p>
                        <p class="storySummary">Nissan has refreshed the Navara pickup with a redesigned front grille
                            and upgraded technology. The latest model now includes improved driver-assistance systems
                            and enhanced structural rigidity for better protection.</p>
                        <a href="readmore.html?article=nissan-navara" class="readMoreLink">Read more</a>
                    </div>
                </article>

                <article class="storyCard">
                    <figure class="storyImageFrame">
                        <img src="../Assets/NewsAndReviews/news6.jpg" alt="Honda Civic News" class="storyImg">
                    </figure>
                    <div class="storyMeta">
                        <h3 class="storyMainTitle">Honda Civic 2026 Gains Tech Upgrade and Improved Performance</h3>
                        <p class="storyTimestamp"><time datetime="2026-02-09">Posted on February 9, 2026</time></p>
                        <p class="storySummary">Honda's 2026 Civic receives a technology boost, including a new
                            infotainment system and enhanced connectivity features. Engineers also refined the engine
                            tuning to provide better throttle response and fuel economy.</p>
                        <a href="readmore.html?article=honda-civic" class="readMoreLink">Read more</a>
                    </div>
                </article>
            </div>
        </section>

        <section class="carReviewsSection" id="carReviews">
            <h2 class="sectionLabel">CAR REVIEWS</h2>

            <div class="reviewsContainer">
                <article class="featuredReview">
                    <figure class="featuredReviewImage">
                        <img src="../Assets/NewsAndReviews/hondacity.jpg" alt="Honda City">
                    </figure>
                    <div class="featuredReviewContent">
                        <h3 class="reviewCarName">Honda City</h3>
                        <div class="reviewRatings">
                            <div class="ratingItem">
                                <span class="ratingLabel">Expert Review</span>
                                <div class="ratingBar">
                                    <div class="ratingFill" style="width: 94%"></div>
                                </div>
                                <span class="ratingScore">4.7/5.0</span>
                            </div>
                            <div class="ratingItem">
                                <span class="ratingLabel">Owner Review</span>
                                <div class="ratingBar">
                                    <div class="ratingFill" style="width: 90%"></div>
                                </div>
                                <span class="ratingScore">4.5/5.0</span>
                            </div>
                            <div class="ratingItem">
                                <span class="ratingLabel">Aftersales Review</span>
                                <div class="ratingBar">
                                    <div class="ratingFill" style="width: 100%"></div>
                                </div>
                                <span class="ratingScore">5.0/5.0</span>
                            </div>
                        </div>
                    </div>
                </article>

                <aside class="relatedReviews">
                    <article class="relatedReviewCard" data-car="nissan-teranno">
                        <h4>Nissan Teranno</h4>
                        <p class="reviewScore">4.5/5.0 ⭐</p>
                    </article>
                    <article class="relatedReviewCard" data-car="ford-mustang">
                        <h4>Ford Mustang</h4>
                        <p class="reviewScore">4.5/5.0 ⭐</p>
                    </article>
                    <article class="relatedReviewCard" data-car="toyota-corolla">
                        <h4>Toyota Corolla</h4>
                        <p class="reviewScore">4.5/5.0 ⭐</p>
                    </article>
                    <article class="relatedReviewCard" data-car="suzuki-celerio">
                        <h4>Suzuki Celerio</h4>
                        <p class="reviewScore">4.5/5.0 ⭐</p>
                    </article>
                    <article class="relatedReviewCard" data-car="honda-city" style="display: none;">
                        <h4>Honda City</h4>
                        <p class="reviewScore">4.7/5.0 ⭐</p>
                    </article>
                </aside>
            </div>
        </section>

        <section class="carNewsSection" id="carNews">
            <h2 class="sectionLabel">CAR NEWS</h2>

            <div class="newsGrid">
                <article class="newsCard">
                    <figure class="newsCardImage">
                        <img src="../Assets/NewsAndReviews/carnews1.jpg" alt="Honda Recall News">
                    </figure>
                    <div class="newsCardContent">
                        <h3 class="newsCardTitle">Honda Recalls Selected Vehicles Over Fuel Pump Concern</h3>
                        <p class="newsCardDate"><time datetime="2026-02-12">Posted on February 12, 2026</time></p>
                        <p class="newsCardExcerpt">Honda has announced a recall affecting several models due to a
                            potential issue with the fuel pump assembly. According to the company, the defect could
                            cause the engine to stall while driving, increasing the risk of accidents.</p>
                        <a href="carnews.html?article=honda-recall" class="newsReadMoreBtn">READ MORE</a>
                    </div>
                </article>

                <article class="newsCard">
                    <figure class="newsCardImage">
                        <img src="../Assets/NewsAndReviews/carnews2.jpg" alt="Toyota SUV Sales News">
                    </figure>
                    <div class="newsCardContent">
                        <h3 class="newsCardTitle">Toyota Reports Strong SUV Sales Growth in Early 2026</h3>
                        <p class="newsCardDate"><time datetime="2026-02-12">Posted on February 12, 2026</time></p>
                        <p class="newsCardExcerpt">Toyota has reported a significant increase in SUV sales during the
                            first quarter of 2026, driven by strong demand for hybrid and crossover models. Company
                            executives noted that rising fuel prices have pushed more buyers toward fuel-efficient
                            vehicles.</p>
                        <a href="carnews.html?article=toyota-sales" class="newsReadMoreBtn">READ MORE</a>
                    </div>
                </article>
            </div>
        </section>

        <button type="button" class="scrollTopBtn" id="scrollTopBtn" title="Scroll to top">
            <i class="fa-solid fa-arrow-up"></i>
        </button>
    </main>
    <footer></footer>

    <script src="../js/News_ReviewsPage/script.js"></script>
    <script src="../js/CarPage/globalScripts.js"></script>
    <script src="../js/loadHeaderFooter.js"></script>

</body>

</html>