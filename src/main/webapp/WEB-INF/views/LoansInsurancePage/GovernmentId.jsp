<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>    

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Government ID Upload</title>
    <link rel="stylesheet" href="../css/headerFooter.css">
    <link rel="stylesheet" href="../css/LoansInsurancePage/governmentId.css">
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>

<body>
    <header></header>

    <main>
        <section>
            <h1>Upload Your Government ID</h1>

            <form id="govIdForm">
                <a href="loansInsurancePage.html" class="backBtn"><i class="fa-solid fa-chevron-left"></i></a>
                <h2>Fill Out Your Details and Upload Your Government ID</h2>

                <fieldset>
                    <label for="fullName">Full Name:</label>
                    <input type="text" id="fullName" name="fullName" placeholder="Enter your full name" required>

                    <label for="emailAddress">Email Address:</label>
                    <input type="email" id="emailAddress" name="emailAddress" placeholder="Enter your email address"
                        required>

                    <label for="phoneNumber">Phone Number:</label>
                    <input type="tel" id="phoneNumber" name="phoneNumber" pattern="09[0-9]{9}" placeholder="09XXXXXXXXX"
                        required>
                </fieldset>

                <fieldset>
                    <label for="govIdUpload">Choose a file to upload (Government ID):</label>
                    <input type="file" id="govIdUpload" name="govIdUpload" accept="image/*,application/pdf" required>
                    <div class="fileInfo">
                        <p>Accepted formats: JPG, PNG, PDF</p>
                    </div>
                </fieldset>

                <button type="submit">Submit Government ID</button>
            </form>

            <output id="successNotification">
                Congratulations, your paper was submitted successfully!
            </output>
        </section>

        <aside>
            <img src="Assets/primeroadmotor.jpg" alt="Transparent Car Image">
        </aside>
    </main>

    <footer></footer>

    <script src="../js/loadHeaderFooter.js"></script>
    <script src="../js/LoansInsurancePage/script.js"></script>
    <script src="../js/CarPage/globalScripts.js"></script>

</body>

</html>