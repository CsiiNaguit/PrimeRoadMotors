<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %> 
    
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Stories</title>
    <link rel="stylesheet" href="../css/News_ReviewsPage/style.css">
    <link rel="stylesheet" href="../css/News_ReviewsPage/readmore.css">
    <link rel="stylesheet" href="../css/sidebar.css">
    <link rel="stylesheet" href="../css/headerFooter.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com/" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Krub:wght@300;400;500;700&family=Lusitana:wght@400;700&display=swap" rel="stylesheet">
</head>

<body class="pageBackground">

    <header id="header"></header>

    <main class="articleWrapper">
        <div class="articleContainer">
            <article class="articleContent">
                <div class="articleHeader">
                    <p class="articleDate">Posted on February 11, 2026</p>
                    <h1 class="articleTitle">2026 Honda CR-V Debuts with AWD, New Variants, and a ₱2.258-M Introductory
                        Starting Price</h1>
                </div>

                <div class="articleFeaturedImage">
                    <img src="../Assets/NewsAndReviews/news1.jpg" alt="2026 Honda CR-V">
                </div>

                <div class="articleBody">
                    <p>The 2026 Honda CR-V officially makes its debut, bringing exciting upgrades that strengthen its
                        position as one of the most reliable and practical SUVs in the market. The latest model now
                        features an enhanced All-Wheel Drive (AWD) system designed to improve traction, stability, and
                        overall driving performance, making it suitable for both city roads and challenging terrains.
                    </p>

                    <p>Honda also introduces new CR-V variants, giving customers more options that match different
                        driving needs and lifestyle preferences. These new variants include improved interior
                        technology, upgraded safety features, and refined exterior styling that offers a more modern and
                        sophisticated appearance.</p>

                    <p>Starting at an introductory price of ₱2.258 million, the 2026 Honda CR-V aims to deliver strong
                        value by combining performance, comfort, and advanced technology. With its improved efficiency,
                        spacious cabin, and reliable engineering, the newest CR-V continues Honda's tradition of
                        producing vehicles that prioritize driver confidence and passenger convenience.</p>
                </div>

                <div class="articleFooter">

                    <a href="newsReviewsPage.html" class="backToNews">← Back to News & Reviews</a>
                </div>
            </article>

            <aside class="articleSidebar">
                <div class="sidebarWidget">
                    <h2 class="widgetTitle">READ MORE POSTS</h2>

                    <div class="sidebarArticle">
                        <div class="sidebarArticleThumb">
                            <img src="../Assets/NewsAndReviews/news2.jpg" alt="Toyota Corolla Cross">
                        </div>
                        <h4>Toyota Expands Hybrid Lineup with New Corolla Cross Variant</h4>
                        <p>New hybrid variant combines practicality with improved fuel economy and reliability</p>
                        <a href="../News_ReviewsPage/readmore.html" class="sidebarReadMore">Read more</a>
                    </div>

                    <div class="sidebarArticle">
                        <div class="sidebarArticleThumb">
                            <img src="../Assets/NewsAndReviews/news3.jpg" alt="Mitsubishi Triton">
                            alt="Mitsubishi Triton">
                        </div>
                        <h4>Mitsubishi Launches Next-Gen Triton with Bold Redesign</h4>
                        <p>Next-generation pickup features tougher exterior and improved off-road capability</p>
                        <a href="../News_ReviewsPage/readmore.html" class="sidebarReadMore">Read more</a>
                    </div>

                    <div class="sidebarArticle">
                        <div class="sidebarArticleThumb">
                            <img src="../Assets/NewsAndReviews/news4.jpg" alt="Suzuki Swift">
                        </div>
                        <h4>Suzuki Introduces All-New Swift with Sportier Look</h4>
                        <p>Latest generation Swift offers sharper design and improved fuel efficiency</p>
                        <a href="readmore.html" class="sidebarReadMore">Read more</a>
                    </div>

                    <div class="sidebarArticle">
                        <div class="sidebarArticleThumb">
                            <img src="../Assets/NewsAndReviews/news5.jpg" alt="Nissan Navara">
                        </div>
                        <h4>Nissan Unveils Updated Navara with Advanced Safety Features</h4>
                        <p>Refreshed Navara includes improved driver-assistance systems and technology</p>
                        <a href="../News_ReviewsPage/readmore.html" class="sidebarReadMore">Read more</a>
                    </div>

                    <div class="sidebarArticle">
                        <div class="sidebarArticleThumb">
                            <img src="../Assets/NewsAndReviews/news6.jpg" alt="Honda Civic">
                        </div>
                        <h4>Honda Civic 2026 Gains Tech Upgrade and Improved Performance</h4>
                        <p>2026 Civic receives technology boost with new infotainment and connectivity</p>
                        <a href="../News_ReviewsPage/readmore.html" class="sidebarReadMore">Read more</a>
                    </div>

                    <div class="sidebarArticle">
                        <div class="sidebarArticleThumb">
                            <img src="../Assets/NewsAndReviews/news1.jpg" alt="Honda CR-V">
                        </div>
                        <h4>2026 Honda CR-V Arrives with Updated AWD and Hybrid Tech</h4>
                        <p>Improved all-wheel-drive capability and upgraded hybrid powertrain debut</p>
                        <a href="../News_ReviewsPage/readmore.html" class="sidebarReadMore">Read more</a>
                    </div>
                </div>
            </aside>
        </div>

        <section>
            <button type="button" class="scrollTopBtn" id="scrollTopBtn" title="Scroll to top">
                <i class="fa-solid fa-arrow-up"></i>
            </button>
        </section>
    </main>

    <footer></footer>

    <script src="../js/News_ReviewsPage/script.js"></script>
    <script src="../js/News_ReviewsPage/article.js"></script>
    <script src="../js/CarPage/globalScripts.js"></script>
    <script src="../js/loadHeaderFooter.js"></script>

</body>

</html>