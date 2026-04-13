<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>    

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Business Documents Upload</title>
    <link rel="stylesheet" href="../css/LoansInsurancePage/businessDocuments.css">
    <link rel="stylesheet" href="../css/headerFooter.css">
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap"
        rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>

<body>
    <header></header>

    <main>
        <section>
            <a href="loansInsurancePage.html">
                <i class="fas fa-arrow-left"></i>
            </a>
            <h1>Business Documents Upload</h1>
            <form id="businessDocForm" action="#" method="post" enctype="multipart/form-data">
                <h2 class="formTitle">Fill Out Your Details and Upload Your Business Documents</h2>

                <div class="formSection">
                    <label for="businessName">Business Name:</label>
                    <input type="text" id="businessName" name="businessName" placeholder="Enter your business name"
                        required>

                    <label for="ownerName">Owner Name:</label>
                    <input type="text" id="ownerName" name="ownerName" placeholder="Enter the owner's name" required>

                    <label for="businessEmail">Business Email Address:</label>
                    <input type="email" id="businessEmail" name="businessEmail"
                        placeholder="Enter your business email address" required>

                    <label for="businessContact">Business Contact Number:</label>
                    <input type="tel" id="businessContact" name="businessContact"
                        placeholder="Enter your business contact number" required>
                </div>

                <div class="formSection">
                    <label for="businessDocUpload">Choose a file to upload (Business Documents):</label>
                    <input type="file" id="businessDocUpload" name="businessDocUpload" accept="image/*,application/pdf"
                        required>
                    <div class="fileInfo">
                        <p>Accepted formats: JPG, PNG, PDF</p>
                    </div>
                </div>

                <button type="submit">Submit Business Documents</button>
            </form>

            <div id="successNotification" class="notification">
                Congratulations, your paper was submitted successfully!
            </div>
        </section>
    </main>

    <footer></footer>

    <script src="../js/loadHeaderFooter.js"></script>
    <script src="../js/CarPage/globalScripts.js"></script>

</body>

</html>