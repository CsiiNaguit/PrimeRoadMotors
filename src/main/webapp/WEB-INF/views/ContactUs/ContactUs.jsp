<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Contact us page of PrimeRoad Motors" />
    <title>Contact Us</title>
    <link rel="stylesheet" href="../css/ContactUs/style.css">
    <link rel="stylesheet" href="../css/sidebar.css">
    <link rel="stylesheet" href="../css/headerFooter.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com/" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Krub:wght@300;400;500;700&family=Lusitana:wght@400;700&display=swap"
        rel="stylesheet">
</head>

<body>
    <header></header>

    <main class="contactPage">
        <section class="infoSection">
            <h1 class="mainHeading">CONTACT <span class="accentText">US</span></h1>
            <p class="introText">Email, call, or complete the form to learn how PrimeRoad Motors can solve your
                automotive problem.</p>

            <address class="contactInfo">
                <p class="accentText">info@primeroadmotors.ph</p>
                <p>123-456-789</p>
            </address>

            <div class="featureRow">
                <article class="featureItem">
                    <h3 class="itemTitle">Support</h3>
                    <p>Our support team is available around the clock to address any concerns.</p>
                </article>
                <article class="featureItem">
                    <h3 class="itemTitle">Feedback</h3>
                    <p>We value your input in shaping the future of Prime Road.</p>
                </article>
                <article class="featureItem">
                    <h3 class="itemTitle">Media</h3>
                    <p>For press inquiries, please contact us at our email.</p>
                </article>
            </div>
        </section>

        <form class="mainForm" id="mainForm">
            <h2 class="formHeading">GET IN <span class="accentText">TOUCH</span></h2>
            <p class="formSub">You can reach us anytime</p>

            <input type="text" placeholder="First name" class="inputField" required>
            <input type="text" placeholder="Last name" class="inputField" required>
            <input type="email" placeholder="Your email" class="inputField" required>

            <div class="phoneRow">
                <select class="dialCode" title="Country dial code">
                    <option value="+63">+63</option>
                </select>
                <input type="tel" placeholder="Phone Number" class="phoneInput" pattern="[0-9]{10}" required>
            </div>

            <textarea placeholder="How can we help?" class="textArea" required></textarea>

            <button type="submit" class="submitBtn">SUBMIT</button>
        </form>
    </main>

    <a href="#faqSection" class="scrollHint">
        <i class="fa-solid fa-chevron-down"></i>
    </a>

    <section class="faqTitle" id="faqSection">
        <img class="backgroundImage" src="../Assets/CustomerServicePage/faqs-bg.jpg" alt="FAQ Background Image">
        <h1>FAQs</h1>
        <span>Frequently Asked Questions for service-related Matters</span>
    </section>

    <section class="faqContainer">
        <ul class="faqList"></ul>
        <div class="faqContent"></div>
    </section>

    <footer></footer>

    <script src="../js/ContactUs/script.js"></script>
    <script src="../js/CarPage/globalScripts.js"></script>
    <script src="../js/loadHeaderFooter.js"></script>
</body>

</html>