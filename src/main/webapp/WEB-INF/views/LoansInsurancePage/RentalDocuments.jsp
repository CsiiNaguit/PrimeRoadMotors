<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %> 
    
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Rental Documents</title>
    <link rel="stylesheet" href="../css/headerFooter.css">
    <link rel="stylesheet" href="../css/LoansInsurancePage/rentalDocuments.css">
    <link rel="preconnect" href="https://fonts.googleapis.com/" />
    <link rel="preconnect" href="https://fonts.gstatic.com/" crossorigin />
    <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap"
        rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>

<body>
    <header></header>

    <section class="rentalInfo">
        <a href="loansInsurancePage.html" class="backBtn">
            <i class="fa-solid fa-chevron-left"></i>
        </a>
        <h1>Rental Documents</h1>
        <p>Please prepare the necessary rental documents to proceed with your loan application.</p>
        <div class="rentalSection">
            <div class="documentUpload">
                <h2>Fill Out Your Details and Upload Rental Documents</h2>
                <form id="rentalDocForm" onsubmit="return showSubmissionNotification(event)">
                    <div class="formSection">
                        <label for="rentalProperty">Rental Property Name:</label>
                        <input type="text" id="rentalProperty" name="rentalProperty" required
                            placeholder="Enter the name of the rental property">

                        <label for="tenantName">Tenant Name:</label>
                        <input type="text" id="tenantName" name="tenantName" required
                            placeholder="Enter the tenant’s name">

                        <label for="rentalEmail">Rental Email Address:</label>
                        <input type="email" id="rentalEmail" name="rentalEmail" required
                            placeholder="Enter the rental email address">

                        <label for="contactNumber">Contact Number:</label>
                        <input type="tel" id="contactNumber" name="contactNumber" required pattern="09[0-9]{9}"
                            placeholder="09XXXXXXXXX">
                    </div>

                    <div class="fileSection">
                        <label for="rentalDocUpload">Choose files to upload (Rental Documents):</label>
                        <input type="file" id="rentalDocUpload" name="rentalDocs" accept="image/*,application/pdf"
                            required>

                        <div class="fileInfo">
                            <p>Accepted formats: JPG, PNG, PDF</p>
                        </div>
                    </div>

                    <div class="formTerms">
                        <input type="checkbox" id="yesToRent" name="yesToRent" required>
                        <label for="yesToRent">Yes, I want to rent</label>
                    </div>

                    <button type="submit" id="submitForm">Submit Rental Documents</button>
                </form>
            </div>
        </div>

        <div id="successMessage" style="display:none;">
            <h3>Congrats! Your Rental Documents have been successfully submitted.</h3>
        </div>

        <h2>Select Your Car</h2>
        <table class="carTable" id="carTable" style="display: none;">
            <thead>
                <tr>
                    <th>Car</th>
                    <th>Details</th>
                    <th>Price</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <tr id="car1">
                    <td><img src="Assets/assets/Ford/Ford Expedition.jpg" alt="Ford Expedition" width="100"></td>
                    <td>Ford Expedition - Choose this car for your rental.</td>
                    <td>₱15,000/month</td>
                    <td><button class="rentButton" onclick="confirmCarSelection(this)" disabled>Yes, Rent this
                            Car</button></td>
                </tr>

                <tr id="car2">
                    <td><img src="Assets/assets/Honda/Honda Accord.jpg" alt="Honda Accord" width="100"></td>
                    <td>Honda Accord - Choose this car for your rental.</td>
                    <td>₱14,000/month</td>
                    <td><button class="rentButton" onclick="confirmCarSelection(this)" disabled>Yes, Rent this
                            Car</button></td>
                </tr>

                <tr id="car3">
                    <td><img src="Assets/assets/Mitsubishi/Mitsubishi Delica.jpg" alt="Mitsubishi Delica" width="100">
                    </td>
                    <td>Mitsubishi Delica - Choose this car for your rental.</td>
                    <td>₱13,500/month</td>
                    <td><button class="rentButton" onclick="confirmCarSelection(this)" disabled>Yes, Rent this
                            Car</button></td>
                </tr>

                <tr id="car4">
                    <td><img src="Assets/assets/Nissan/Nissan X-Trail.jpg" alt="Nissan X-Trail" width="100"></td>
                    <td>Nissan X-Trail - Choose this car for your rental.</td>
                    <td>₱12,500/month</td>
                    <td><button class="rentButton" onclick="confirmCarSelection(this)" disabled>Yes, Rent this
                            Car</button></td>
                </tr>

                <tr id="car5">
                    <td><img src="Assets/assets/Suzuki/Suzuki Alto.jpg" alt="Suzuki Swift" width="100"></td>
                    <td>Suzuki Swift - Choose this car for your rental.</td>
                    <td>₱11,000/month</td>
                    <td><button class="rentButton" onclick="confirmCarSelection(this)" disabled>Yes, Rent this
                            Car</button></td>
                </tr>

                <tr id="car6">
                    <td><img src="Assets/assets/TOYOTA/Toyota Corolla.jpg" alt="Toyota Camry" width="100"></td>
                    <td>Toyota Camry - Choose this car for your rental.</td>
                    <td>₱16,000/month</td>
                    <td><button class="rentButton" onclick="confirmCarSelection(this)" disabled>Yes, Rent this
                            Car</button></td>
                </tr>
            </tbody>
        </table>
    </section>

    <footer> </footer>

    <script src="../js/LoansInsurancePage/rentalDocuments.js"></script>
    <script src="../js/loadHeaderFooter.js"></script>
    <script src="../js/CarPage/globalScripts.js"></script>

</body>

</html>