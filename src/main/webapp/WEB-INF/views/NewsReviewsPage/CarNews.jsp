<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %> 

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>News</title>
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
        <section class="articleContainer">
            <article class="articleContent">
                <div class="articleHeader">
                    <p class="articleDate">Posted on February 12, 2026</p>
                    <h1 class="articleTitle">Article Title</h1>
                </div>

                <div class="articleFeaturedImage">
                    <img src="../Assets/NewsAndReviews/carnews1.jpg" alt="Car News">
                </div>

                <div class="articleBody">
                </div>

                <div class="articleFooter">
                    <a href="newsReviewsPage.html" class="backToNews">← Back to News & Reviews</a>
                </div>
            </article>

            <aside class="articleSidebar">
                <div class="sidebarWidget">
                    <h2 class="widgetTitle">READ MORE NEWS</h2>
                </div>
            </aside>
        </section>
        <section>
            <button type="button" class="scrollTopBtn" id="scrollTopBtn" title="Scroll to top">
                <i class="fa-solid fa-arrow-up"></i>
            </button>
        </section>
    </main>
    <footer></footer>
    <script src="../js/News_ReviewsPage/script.js"></script>
    <script src="../js/News_ReviewsPage/carnews.js"></script>
    <script src="../js/CarPage/globalScripts.js"></script>
    <script src="../js/loadHeaderFooter.js"></script>
</body>

</html>