<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>    

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Car Company</title>
    <link rel="stylesheet" href="/css/headerFooter.css">
    <link rel="stylesheet" href="/css/LandingPage/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Krub:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,200;1,300;1,400;1,500;1,600;1,700&family=Lusitana:wght@400;700&family=Merriweather:ital,opsz,wght@0,18..144,300..900;1,18..144,300..900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Roboto+Mono:ital,wght@  1  2  3  4  5  6  7   display=swap" rel="stylesheet">
</head>

<body>
    <header></header>
    <main>
        <section id="hero">
            <article class="heroContent">
                <h1>Driven by Trust, Powered by Quality.</h1>
                <p>
                    Trusted by families and professionals nationwide. Thousands of satisfied drivers choose PrimeRoad for reliability, performance, and exceptional service.
                </p>
                <p>
                    Start your journey now at <strong>PrimeRoad Motors.</strong>
                </p>
                <a href="./CarPage/carPage.html">Find your ride now.</a>
            </article>
        </section>

        <section id="vehicles">
            <div id="brands">
                <h2>Notable Car Brands</h2>
                <div class="brandRow">
                    <a href="#">
                        <img src="../Assets/LandingPage/brandLogos/Ford-removebg-preview.png" alt="Ford Logo">
                    </a >
                    <a href="#">
                        <img src="../Assets/LandingPage/brandLogos/Honda-removebg-preview.png" alt="Honda Logo">
                    </a>
                    <a href="#">
                        <img src="../Assets/LandingPage/brandLogos/Toyota-removebg-preview.png" alt="Toyota Logo">
                    </a>
                    <a href="#">
                        <img src="../Assets/LandingPage/brandLogos/Nissan-removebg-preview.png" alt="Nissan Logo">
                    </a>
                    <a href="#">
                        <img src="../Assets/LandingPage/brandLogos/Mitsubishi-removebg-preview.png" alt="Mitsubishi Logo">
                    </a>
                    <a href="#">
                        <img src="../Assets/LandingPage/brandLogos/suzuki-removebg-preview.png" alt="Suzuki Logo">
                    </a>
                </div>

            </div>
            <div>
                <h2>Explore Vehicles</h2>
                <p class="subText">Browse our wide selection of reliable vehicles.</p>
            </div>
            <div class="vehicleGrid">
                <article>
                    <figure>
                        <img src="../Assets/LandingPage/Ford/Ford Ranger.jpg" alt="Ford Ranger Image">
                    </figure>
                    <div>
                        <h3>Ford Ranger</h3>
                        <p>2022 Model</p>
                        <a href="../CarPage/detail.html?id=4">View Details</a>
                    </div>
                </article>

                <article>
                    <figure>
                        <img src="../Assets/LandingPage/Honda/honda-crv.png" alt="Honda CR-V Image">
                    </figure>
                    <div>
                        <h3>Honda CR-V</h3>
                        <p>2024 Model</p>
                        <a href="../CarPage/detail.html?id=10">View Details</a>
                    </div>
                </article>

                <article>
                    <figure>
                        <img src="../Assets/LandingPage/TOYOTA/Toyota Hilux.jpg" alt="Toyota Hilux Image">
                    </figure>
                    <div>
                        <h3>Toyota Hilux</h3>
                        <p>2022 Model</p>
                        <a href="../CarPage/detail.html?id=29">View Details</a>
                    </div>
                </article>

                <article>
                    <figure>
                        <img src="../Assets/LandingPage/Mitsubishi/Mitsubishi Triton.jpg" alt="Mitsubishi Triton Image">
                    </figure>
                    <div>
                        <h3>Mitsubishi Triton</h3>
                        <p>2022 Model</p>
                        <a href="../CarPage/detail.html?id=14">View Details</a>
                    </div>
                </article>
            </div>
        </section>

        <section class="news">
            <div>
                <h2>News & Reviews</h2>
                <p>Read some latest news and trends about cars</p>
            </div>
            <div class="newsGrid">

                <article>
                    <figure>
                        <img src="../Assets/LandingPage/News/Toyota-News.webp" alt="Toyota News Image">
                    </figure>
                    <div>
                        <a href="https://www.motortrend.com/news/2027-toyota-highlander-first-look-review" class="newsLink" target="_blank">
                            2027 Toyota Highlander First Look: The Middle Child Acts Out.
                        </a>
                        <p>February 11, 2026</p>
                        <a href="https://www.motortrend.com/news/2027-toyota-highlander-first-look-review" class="newsLink" target="_blank">
                            Read More
                        </a>
                    </div>
                </article>

                <article>
                    <figure>
                        <img src="../Assets/LandingPage/News/Honda-news.jpg" alt="Honda News Image">
                    </figure>
                    <div>
                        <a href="https://autocar.com.ph/honda-hr-v-mugen-tracksuit-swagger-than-track-speed/" class="newsLink" target="_blank">
                            Honda HR‑V Mugen: More tracksuit swagger than track speed
                        </a>
                        <p>February 11, 2026</p>
                        <a href="https://autocar.com.ph/honda-hr-v-mugen-tracksuit-swagger-than-track-speed/" class="newsLink" target="_blank">
                            Read More
                        </a>
                    </div>
                </article>

                <article>
                    <figure>
                        <img src="../Assets/LandingPage/News/Civic.jpg" alt="Honda Civic Image">
                    </figure>
                    <div>
                        <a href="https://autocar.com.ph/honda-hr-v-mugen-tracksuit-swagger-than-track-speed/" class="newsLink" target="_blank">
                            The Civic Type R will finally reach its peak, thanks to HRC
                        </a>
                        <p>February 11, 2026</p>
                        <a href="https://autocar.com.ph/the-civic-type-r-will-finally-reach-its-peak-thanks-to-hrc/" class="newsLink" target="_blank">
                            Read More
                        </a>
                    </div>
                </article>

                <article>
                    <figure>
                        <img src="../Assets/LandingPage/News/Highlander-BEV.webp" alt="Toyota Highlander BEV Image">
                    </figure>
                    <div>
                        <a href="https://www.zigwheels.ph/car-news/toyota-to-launch-highlander-bev-in-north-america" class="newsLink" target="_blank">
                            Toyota to launch Highlander BEV in North America
                        </a>
                        <p>February 11, 2026</p>
                        <a href="https://www.zigwheels.ph/car-news/toyota-to-launch-highlander-bev-in-north-america" class="newsLink" target="_blank">
                            Read More
                        </a>
                    </div>
                </article>
            </div>

            <div class="ratings">
                <h2>Overall Ratings</h2>
                <strong>4.5</strong>
                <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                </div>
                <p>Overall rating from clients across the country</p>
                <a href="../News_ReviewsPage/newsReviewsPage.html">View More Reviews</a>
            </div>
        </section>

        <section class="support">
            <h2>Customer Service and FAQ's</h2>

            <div class="faqRow">
                <figure>
                    <img src="../Assets/LandingPage/CustomerService/booking.png" alt="Booking Support Image">
                    <p>Testdrive Booking</p>
                </figure>

                <figure>
                    <img src="../Assets/LandingPage/CustomerService/payment-method.png" alt="Payment Method Image">
                    <p>Payment Method</p>
                </figure>

                <figure>
                    <img src="../Assets/LandingPage/CustomerService/gear.png" alt="Gear Support Image">
                    <p>Gear Support</p>
                </figure>

                <figure>
                    <img src="../Assets/LandingPage/CustomerService/financial-insurance.png" alt="Financial Insurance Support Image">
                    <p>Loans and Insurance</p>
                </figure>
            </div>

            <a href="../CustomerServicePage/customerServicePage.html">View FAQs</a>
        </section>

        <section class="loans">
            <article>
                <h2>Trusted by Over 100,000 Happy Car Buyers Nationwide!</h2>
                <p>Loan and insurance options available.</p>
            </article>

            <figure>
                <img src="../Assets/LandingPage/9-removebg-preview.png" alt="Cars Image">
            </figure>
        </section>

        <section class="contact">
            <figure>
                <img src="../Assets/LandingPage/contact.jpg" alt="Contact Us Image">
            </figure>

            <article>
                <h2>Contact Us</h2>
                <strong>Your Questions, Our Priority.</strong>
                <p>Reach out to our team for expert guidance, quick responses, and reliable assistance.</p>
                <a href="../ContactUs/contactUs.html">Reach Out Now</a>
            </article>
        </section>
    </main>

    <footer></footer>
    
    <script src="../js/CarPage/globalScripts.js"></script>
    <script src="../js/loadHeaderFooter.js"></script>
</body>
</html>
    