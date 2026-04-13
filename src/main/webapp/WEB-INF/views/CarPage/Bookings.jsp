<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Test Drives</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="../css/CarPage/bookings.css">
    <link rel="stylesheet" href="../css/CarPage/detail.css">
    <link rel="stylesheet" href="../css/CarPage/base.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link rel="stylesheet" href="../css/headerFooter.css">
</head>
<body>
    <header></header>

    <main class="bookingsPage"> 
        <div class="bookingsHeader"> 
            <h1>My Test Drives</h1>
            <p id="bookingsCount">Loading...</p> 
        </div>
 
        <div class="bookingsContent"> 
            <div class="bookingsControls">
                <div class="bookingsSearch">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path> </svg>
                    <input type="text" id="bookingsSearch" placeholder="Search by car name or location...">
                </div>

                <select id="bookingsSort">
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="date-asc">Date: Soonest</option>
                    <option value="date-desc">Date: Latest</option>
                </select>
            </div>
 
            <div class="bookingsStatusFilter">
                <button class="statusFilterBtn all active" data-status="all">
                    All
                    <span id="countAll">3</span>
                </button>
                <button class="statusFilterBtn" data-status="confirmed">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Confirmed
                    <span id="countConfirmed">3</span>
                </button>
                <button class="statusFilterBtn" data-status="pending">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    Pending
                    <span id="countPending">0</span>
                </button>
                <button class="statusFilterBtn" data-status="cancelled">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    Cancelled
                    <span id="countCancelled">0</span>
                </button>
            </div>
 
            <div class="bookingsGrid" id="bookingsGrid" style="display: grid;">
                <div class="bookingCard"  data-booking-id="1771802462458"   data-status="confirmed"  data-car-model="Suzuki Jimny"
                        data-car-price="28000"  data-car-image="../Assets/CarPage/suzuki/suzuki-jimmy (1).png"  data-car-id="23"
                        data-date="2026-03-16" data-time="12:30"  data-location="westend" data-first-name="John"  data-last-name="Doe"
                        data-email="johndoe@email.com"  data-phone="+639123456789" data-message=""   data-booking-date="2026-02-23T00:00:00.000Z">
                <div class="bookingCardImage">
                    <img src="../Assets/CarPage/suzuki/suzuki-jimmy (1).png" alt="Suzuki Jimny" loading="lazy">
                    <div class="bookingStatusBadge status-confirmed">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <polyline points="20 6 9 17 4 12"></polyline>   </svg>
                        Confirmed
                    </div>
                </div>
                <div class="bookingCardContent">
                    <div class="bookingCardHeader">
                        <h3 class="bookingCarName">Suzuki Jimny</h3>
                        <p class="bookingCarPrice">$28,000</p>
                    </div>
                    
                    <div class="bookingPageDetails">
                        <div class="bookingPageDetail">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>   <line x1="16" y1="2" x2="16" y2="6"></line>    <line x1="8" y1="2" x2="8" y2="6"></line>    <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            <span class="bookingPageDetailLabel">Mon, Mar 16, 2026</span>
                        </div>
                        
                        <div class="bookingPageDetail">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>  <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            <span class="bookingPageDetailLabel">12:30 PM</span>
                        </div>
                        
                        <div class="bookingPageDetail">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>  <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            <span class="bookingPageDetailLabel">West End Dealership</span>
                        </div>
                    </div>
                    <div class="bookingPageActions"> 
                        <button class="btnPageReschedule" data-booking-id="1771802462458" data-car-id="23">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>  <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            Reschedule
                        </button>
                        <button class="btnPageCancel" data-booking-id="1771802462458">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>   <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        
            <div class="bookingCard" data-booking-id="1771802462459"  data-status="confirmed"   data-car-model="Suzuki Jimny"
                    data-car-price="28000"  data-car-image="../Assets/CarPage/suzuki/suzuki-jimmy (1).png"  data-car-id="23"
                    data-date="2026-03-07"  data-time="10:00"  data-location="northside"   data-first-name="John"
                    data-last-name="Doe" data-email="johndoe@email.com"  data-phone="+639123456789"  data-message=""   data-booking-date="2026-02-23T00:00:00.000Z">
                <div class="bookingCardImage">
                    <img src="../Assets/CarPage/suzuki/suzuki-jimmy (1).png" alt="Suzuki Jimny" loading="lazy">
                    <div class="bookingStatusBadge status-confirmed">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        Confirmed
                    </div>
                </div>
                <div class="bookingCardContent">
                    <div class="bookingCardHeader">
                        <h3 class="bookingCarName">Suzuki Jimny</h3>
                        <p class="bookingCarPrice">$28,000</p>
                    </div>
                    
                    <div class="bookingPageDetails">
                        <div class="bookingPageDetail">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>  <line x1="16" y1="2" x2="16" y2="6"></line>  <line x1="8" y1="2" x2="8" y2="6"></line>   <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            <span class="bookingPageDetailLabel">Sat, Mar 7, 2026</span>
                        </div>
                        
                        <div class="bookingPageDetail">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>  <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            <span class="bookingPageDetailLabel">10:00 AM</span>
                        </div>
                        
                        <div class="bookingPageDetail">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>  <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            <span class="bookingPageDetailLabel">Northside Location</span>
                        </div>
                    </div>
                    <div class="bookingPageActions"> 
                        <button class="btnPageReschedule" data-booking-id="1771802462459" data-car-id="23">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect> <line x1="16" y1="2" x2="16" y2="6"></line>   <line x1="8" y1="2" x2="8" y2="6"></line>  <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            Reschedule
                        </button>
                        <button class="btnPageCancel" data-booking-id="1771802462459">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>  <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        
            <div class="bookingCard"    data-booking-id="1771802462460"    data-status="pending"  data-car-model="Toyota Innova" 
                    data-car-price="35000"    data-car-image="../Assets/CarPage/toyota/toyota-innova (1).png"   data-car-id="30"
                    data-date="2026-02-26"   data-time="10:00"   data-location="northside"   data-first-name="John"  data-last-name="Doe"
                    data-email="johndoe@email.com"    data-phone="+639123456789"   data-message=""   data-booking-date="2026-02-23T00:00:00.000Z">
                <div class="bookingCardImage">
                    <img src="../Assets/CarPage/toyota/toyota-innova (1).png" alt="Toyota Innova" loading="lazy">
                    <div class="bookingStatusBadge status-pending">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                        </svg>
                        Pending
                    </div>
                </div>
                <div class="bookingCardContent">
                    <div class="bookingCardHeader">
                        <h3 class="bookingCarName">Toyota Innova</h3>
                        <p class="bookingCarPrice">$35,000</p>
                    </div>
                    
                    <div class="bookingPageDetails">
                        <div class="bookingPageDetail">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>  <line x1="16" y1="2" x2="16" y2="6"></line> <line x1="8" y1="2" x2="8" y2="6"></line>   <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            <span class="bookingPageDetailLabel">Thu, Feb 26, 2026</span>
                        </div>
                        
                        <div class="bookingPageDetail">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>  <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            <span class="bookingPageDetailLabel">10:00 AM</span>
                        </div>
                        
                        <div class="bookingPageDetail">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>  <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            <span class="bookingPageDetailLabel">Northside Location</span>
                        </div>
                    </div>
                    <div class="bookingPageActions"> 
                        <button class="btnPageReschedule" data-booking-id="1771802462460" data-car-id="30">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect> <line x1="16" y1="2" x2="16" y2="6"></line>  <line x1="8" y1="2" x2="8" y2="6"></line>  <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            Reschedule
                        </button>
                        <button class="btnPageCancel" data-booking-id="1771802462460">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>  <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
 
            <div class="bookingsEmpty" id="bookingsEmpty" style="display: none;">
                <div class="bookingsEmptyIcon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                </div>
                <h2>No Test Drives Yet</h2>
                <p>Start exploring our collection and book your first test drive</p>
                <a href="carPage.html" class="btnBrowseCars">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <path d="M5 12h14M12 5l7 7-7 7"></path></svg>
                    Browse Cars
                </a>
            </div>
        </div>



    </main>

    <div class="bookingDetailsModalOverlay" id="bookingDetailsModal" >
        <div class="bookingDetailsModal">
            <button class="modalClose" type="button" id="closeModalBtn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
            <div class="bookingDetailsHeader">
                <svg class="bookingDetailsIcon" xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 0 24 24" width="48px" fill="currentColor"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/> </svg>
                <h2 >Booking Details</h2>
            </div>
            <div class="bookingDetailsContent" id="bookingDetailsContent">
                <div class="bookingDetailCar"> 
                    <img src="" alt="" id="modalCarImage" />
                    <div class="bookingDetailCarInfo">
                        <h3 id="modalCarModel"></h3>
                        <p id="modalCarPrice"></p>
                    </div>
                </div>
                 
                <section>
                    <h4 >Appointment Details</h4>
                    <div class="bookingDetailGrid">
                        <div class="bookingDetailItem"> 
                            <svg class="bookingDetailItemIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/> <line x1="8" y1="2" x2="8" y2="6"/> <line x1="3" y1="10" x2="21" y2="10"/> 
                            </svg> 
                            <div class="bookingDetailItemContent">
                                <p class="bookingDetailItemLabel">Date</p>
                                <p class="bookingDetailItemValue" id="modalDate"></p>
                            </div>
                        </div>
                        
                        <div class="bookingDetailItem"> 
                            <svg class="bookingDetailItemIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/> </svg> 
                            <div class="bookingDetailItemContent">
                                <p class="bookingDetailItemLabel">Time</p>
                                <p class="bookingDetailItemValue" id="modalTime"></p>
                            </div>
                        </div>
                        
                        <div class="bookingDetailItem"> 
                            <svg class="bookingDetailItemIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                <circle cx="12" cy="10" r="3"/>
                            </svg> 
                            <div class="bookingDetailItemContent">
                                <p class="bookingDetailItemLabel">Location</p>
                                <p class="bookingDetailItemValue" id="modalLocation"></p>
                            </div>
                        </div>
                    </div>
                </section>
                 
                <section >
                    <h4 >Contact Information</h4>
                    <div class="bookingDetailGrid">
                        <div class="bookingDetailItem"> 
                            <svg class="bookingDetailItemIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                <circle cx="12" cy="7" r="4"/>
                            </svg> 
                            <div class="bookingDetailItemContent">
                                <p class="bookingDetailItemLabel">Name</p>
                                <p class="bookingDetailItemValue" id="modalName"></p>
                            </div>
                        </div>
                        
                        <div class="bookingDetailItem"> 
                            <svg class="bookingDetailItemIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                <polyline points="22,6 12,13 2,6"/>
                            </svg> 
                            <div class="bookingDetailItemContent">
                                <p class="bookingDetailItemLabel">Email</p>
                                <p class="bookingDetailItemValue" id="modalEmail"></p>
                            </div>
                        </div>
                        
                        <div class="bookingDetailItem">
                             <svg class="bookingDetailItemIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                            </svg> 
                            <div class="bookingDetailItemContent">
                                <p class="bookingDetailItemLabel">Phone</p>
                                <p class="bookingDetailItemValue" id="modalPhone"></p>
                            </div>
                        </div>
                    </div>
                </section>
                 
                <section  id="modalNotesSection" style="display: none;">
                    <h4 >Additional Notes</h4>
                    <div class="bookingDetailNotes" id="modalNotes"></div>
                </section>
                
                <div class="bookingDetailId" id="modalBookingId"></div>

                <button class="btnCloseModal" type="button" id="closeModalBtn2">Close</button>
            </div>
             
        </div>
    </div>

    <footer></footer>

   
    <script src="../js/CarPage/carsData.js"></script> 
    <script src="../js/CarPage/globalScripts.js"></script> 
    <script src="../js/loadHeaderFooter.js"></script>
    <script src="../js/CarPage/bookings.js"></script>
</body>
</html>