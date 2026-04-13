<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Car Details</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="../css/CarPage/detail.css">
    <link rel="stylesheet" href="../css/CarPage/base.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link rel="stylesheet" href="../css/headerFooter.css">
</head>  
<body>  
    <header></header>
    <section class="mobHero">
        <a href="javascript:void(0);" onclick="history.back();">  
            <i class="fas fa-arrow-left"></i>
        </a>
        <!-- Image is Dynamically Loaded -->
        <img src="" alt=""class="mobMain" > 
        <div class="mobDots"> 
        </div>
    </section>
 
    <main class="detailMain"> 
        <article class="carDetail"> 
            <section class="carImages">
                <img src="" class="mainImage" alt="">
                <div class="thumbRow"> </div> 
                <!-- other images is to be dynamically inserted -->
            </section>
 
            <section class="carInfo">
                <h1 class="carName">Loading...</h1>
                <p class="carPrice">$0</p> 
                <p class="carDesc"> Loading car details...</p>
                <h2 class="specsLabel">Specifications</h2>
                <ul>
                    <li>
                        <svg class="specIcon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-gas-station"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 11h1a2 2 0 0 1 2 2v3a1.5 1.5 0 0 0 3 0v-7l-3 -3" /><path d="M4 20v-14a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v14" /><path d="M3 20l12 0" /><path d="M18 7v1a1 1 0 0 0 1 1h1" /><path d="M4 11l10 0" /></svg>
                        <div>
                            <div class="specName">Fuel Type</div>
                            <div class="specVal">-</div>
                        </div>
                    </li>
                    <li> 
                        <svg class="specIcon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-bolt"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11" /></svg>
                        <div>
                            <div class="specName">Top Speed</div>
                            <div class="specVal">-</div>
                        </div>
                    </li>
                    <li> 
                        <svg class="specIcon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-battery-automotive"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -10" /><path d="M6 5v-2" /><path d="M18 3v2" /><path d="M6.5 12h3" /><path d="M14.5 12h3" /><path d="M16 10.5v3" /></svg>
                        <div>
                            <div class="specName">Battery</div>
                            <div class="specVal">-</div>
                        </div>
                    </li>
                    <li> 
                        <svg class="specIcon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-users"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /><path d="M21 21v-2a4 4 0 0 0 -3 -3.85" /></svg>
                        <div>
                            <div class="specName">Seating</div>
                            <div class="specVal">-</div>
                        </div>
                    </li>
                    <li> 
                        <svg class="specIcon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-settings"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065" /><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" /></svg>
                        <div>
                            <div class="specName">Transmission</div>
                            <div class="specVal">-</div>
                        </div>
                    </li>
                </ul>
 
                <div class="carActions">
                    <button class="btnTestDrive" type="button">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ><path d="M5 12h14M12 5l7 7-7 7"/> </svg>
                        Schedule Test Drive
                    </button>
    
                    <button class="btnAddGarage" type="button">
                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentcolor"> <path d="M160-120v-480l320-240 320 240v480h-80v-440L480-740 240-560v440h-80Zm200-80h240v-80H360v80Zm0-160h240v-80H360v80Zm-80 240v-400h400v400H280Z"/> </svg> 
                    </button>
                </div>    
            </section>
        </article>

        <div class="divider"> </div>
 
        <section class="reviewsSection">
            <h2 >Reviews</h2>
            <div class="reviewsMeta">
                <span class="rating-average"><strong>0.0</strong></span>
                <span class="rating-count">(0 reviews)</span>
            </div>

            <div class="ratingBars" >
                <div class="ratingRow" >
                    <span class="starLabel">5 star</span>
                    <div class="barTrack" >
                        <div class="barFill" style="width:0%"></div>
                    </div>
                    <span class="pct">0%</span>
                </div>
                <div class="ratingRow" >
                    <span class="starLabel">4 star</span>
                    <div class="barTrack" >
                        <div class="barFill"></div>
                    </div>
                    <span class="pct">0%</span>
                </div>
                <div class="ratingRow" >
                    <span class="starLabel">3 star</span>
                    <div class="barTrack" >
                        <div class="barFill"></div>
                    </div>
                    <span class="pct">0%</span>
                </div>
                <div class="ratingRow" >
                    <span class="starLabel">2 star</span>
                    <div class="barTrack" >
                        <div class="barFill"></div>
                    </div>
                    <span class="pct">0%</span>
                </div>
                <div class="ratingRow" >
                    <span class="starLabel">1 star</span>
                    <div class="barTrack" >
                        <div class="barFill"></div> 
                    </div>
                    <span class="pct">0%</span>
                </div>
            </div>

            <div class="reviewsControls">
                <div class="reviewSearch">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke-width="2" >
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.35-4.35"/>
                    </svg>
                    <input type="search" placeholder="Search reviews" />
                </div> 
                <label for="sort" class="visuallyHidden">Sort reviews</label>
                <div class="sortWrapper">
                    <select class="sortSelect" id="sort">
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest</option> 
                    </select>
                </div>
            </div>

            <div class="reviewList"> 
            </div>
        </section>
 
        <div class="divider"></div>
  
        <section class="recoSection">
            <h2 id="recommendations-heading">Recommendations</h2>
            <div class="recoGrid"> 
            </div>
        </section>
    </main>

    <footer></footer>
 
    <div class="mobBottomBar">
        <div>$0 </div> 
        <button class="mobBuyBtn" type="button">Test Drive</button>
    </div>
  
     
    <script src="../js/CarPage/carsData.js"></script>
    <script src="../js/loadHeaderFooter.js"></script>
    <script src="../js/CarPage/globalScripts.js"></script>
    <script src="../js/CarPage/details.js"></script> 
     
</body>
</html>