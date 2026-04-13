<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>CarPage</title>
    <link rel="stylesheet" href="../css/CarPage/carPage.css">
    <link rel="stylesheet" href="../css/CarPage/detail.css">
    <link rel="stylesheet" href="../css/CarPage/base.css"> 
    <link rel="stylesheet" href="../css/headerFooter.css">
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>
<body>
    <header> </header> 
    <main class="carsPageMain">
        <aside>
            <h2>Filter by</h2>
            <section>
                <button type="button" >
                    Price Range
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="filterContent">
                    <div class="priceRangeDisplay">
                        <span class="priceLabel">$<span id="minPriceValue">0</span></span>
                        <span class="priceSeparator">-</span>
                        <span class="priceLabel">$<span id="maxPriceValue">150000</span></span>
                    </div>
                    <div class="priceSliders">
                        <input type="range" id="minPrice" min="0" max="150000" value="0" step="5000" class="priceSlider" />
                        <input type="range" id="maxPrice" min="0" max="150000" value="150000" step="5000" class="priceSlider" />
                    </div>
                </div>
            </section>

            <section>
                <button type="button" >
                    Car Brand
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="filterContent filterGrid">
                    <!-- Brands will be populated by JavaScript -->
                </div>
            </section>
            
            <section>
                <button type="button" >
                    Car Type
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="filterContent filterGrid">
                    <label>
                        <input type="checkbox" name="type" value="new" />
                        <span>New</span>
                    </label>
                    <label>
                        <input type="checkbox" name="type" value="used" />
                        <span>Used</span>
                    </label> 
                </div>
            </section>
 
            <section>
                <button type="button" >
                    Years
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="filterContent yearInputs">
                    <div>
                        <label for="minYear">Min</label>
                        <input type="number" id="minYear" placeholder="2000" min="2000" max="2025" />
                    </div>
                    <span class="yearSeparator">To</span>
                    <div>
                        <label for="maxYear">Max</label>
                        <input type="number" id="maxYear" placeholder="2025" min="2000" max="2025" />
                    </div>
                </div>
            </section>

            <div class="filterFooter"> 
                <button class="btnApplyFilters" type="button">
                    Apply Filter
                </button> 
                <button class="resetFilters" type="button">
                    Reset All <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
        </aside>

        
        <section class="carsContent">
            <div class="mobileFilterBar">
                <button class="mobileFilterToggle" type="button">
                    <i class="fa-solid fa-sliders"></i>
                    Filters
                </button> 
                <select class="mobileFilterToggle mobileSortSelect">
                    <option value="default">Sort By</option>
                    <option value="price-low-high">Price: Low to High</option>
                    <option value="price-high-low">Price: High to Low</option>
                    <option value="newest">Newest First</option>
                </select> 
            </div> 
            <div class="carsGrid" role="list">
                <!-- Cars will be populated by JavaScript -->
            </div> 
            <!-- Pagination -->
            <nav class="pagination" >
                <!-- Pagination will be populated by JavaScript -->
            </nav>
        </section>
    </main>


    <div class="mobileFilterOverlay"></div>
    <footer></footer> 

    <script src="../js/CarPage/carsData.js"></script>
    <script src="../js/CarPage/carPage.js"></script> 
    <script src="../js/loadHeaderFooter.js"></script>
    <script src="../js/CarPage/globalScripts.js"></script> 
 
</body>
</html>