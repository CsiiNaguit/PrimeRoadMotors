<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %> 
    
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>

<body>

    <header>
        <a href="../LandingPage/index.html" class="navLogo">
            <img src="https://res.cloudinary.com/dk41ykxsq/image/upload/v1771408646/primeroad_hfwsho.png"
                alt="Prime Road Motors Logo">
        </a>

        <button class="hamburger">
            <span></span>
            <span></span>
            <span></span>
        </button>

        <nav class="navLinks">
            <ul>
                <li><a href="../LandingPage/index.html">Home</a></li>
                <li><a class="highlight" href="../CarPage/carPage.html">View Cars</a></li>
                <li><a href="../News_ReviewsPage/newsReviewsPage.html">News & Reviews</a></li>
                <li><a href="../LoansInsurancePage/loansInsurancePage.html">Loans & Insurance</a></li>
                <li><a href="../ContactUs/contactUs.html">Contact Us</a></li>
            </ul>
        </nav>

        <div class="navActions">   
            <form class="navSearchWrap"  onsubmit="return false;">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input type="search" placeholder="Search..."  id="carSearch"/>
            </form> 

            <a id="testDriveHeader" class="navAvatar" title="Test Drive Page">
                <i class="fa-regular fa-calendar"></i>
            </a>

            <div class="profileWrapper">
                <button class="navAvatar profileBtn" type="button" title="User Account">
                    <i class="fa-regular fa-user"></i>
                </button>

                <div class="profileDropdown"></div>
            </div>
        </div>
    </header>

    <nav class="sideNav">
        <button class="sideNavClose">
            <i class="fa-solid fa-xmark"></i>
        </button>

        <ul>
            <li><a href="../LandingPage/index.html">Home</a></li>
            <li><a class="highlight" href="../CarPage/carPage.html">View Cars</a></li>
            <li><a href="../News_ReviewsPage/newsReviewsPage.html">News & Reviews</a></li>
            <li><a href="../LoansInsurancePage/loansInsurancePage.html">Loans & Insurance</a></li>
            <li><a href="../ContactUs/contactUs.html">Contact Us</a></li>
        </ul>
    </nav>

    <div class="overlay"></div>
</body>

</html>