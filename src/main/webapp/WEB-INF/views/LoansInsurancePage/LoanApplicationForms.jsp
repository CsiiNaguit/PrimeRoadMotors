<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>    

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Loan Application Form</title>
    <link rel="stylesheet" href="../css/LoansInsurancePage/loanApplicationForm.css">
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
            <a href="loansInsurancePage.html" class="backBtn"><i class="fa-solid fa-chevron-left"></i></a>
            <h1>Loan Application Form</h1>

            <form id="loanApplicationForm">
                <h2>Fill Out Your Details and Submit the Application</h2>

                <fieldset>
                    <label for="fullName">Full Name:</label>
                    <input type="text" id="fullName" name="fullName" placeholder="Enter your full name" required>

                    <label for="dateOfBirth">Date of Birth:</label>
                    <input type="date" id="dateOfBirth" name="dateOfBirth" required>

                    <label for="emailAddress">Email Address:</label>
                    <input type="email" id="emailAddress" name="emailAddress" placeholder="Enter your email address"
                        required>

                    <label for="phoneNumber">Phone Number:</label>
                    <input type="tel" id="phoneNumber" name="phoneNumber" pattern="09[0-9]{9}" placeholder="09XXXXXXXXX"
                        required>

                    <label for="homeAddress">Home Address:</label>
                    <input type="text" id="homeAddress" name="homeAddress" placeholder="Enter your home address"
                        required>
                </fieldset>

                <fieldset>
                    <label for="employmentStatus">Employment Status:</label>
                    <select id="employmentStatus" name="employmentStatus" required>
                        <option value="employed">Employed</option>
                        <option value="selfEmployed">Self-Employed</option>
                        <option value="unemployed">Unemployed</option>
                    </select>

                    <label for="income">Monthly Income:</label>
                    <input type="text" id="income" name="income" placeholder="Enter your monthly income" required>

                    <label for="employerName">Employer Name (if employed):</label>
                    <input type="text" id="employerName" name="employerName" placeholder="Enter your employer's name">

                    <label for="fileUpload">Choose files to upload (Government ID, Income Proof, etc.):</label>
                    <input type="file" id="fileUpload" name="fileUpload" accept="image/*,application/pdf" required>
                    <div class="fileInfo">
                        <p>Accepted formats: JPG, PNG, PDF</p>
                    </div>
                </fieldset>

                <button type="submit">Submit Loan Application</button>
            </form>

            <output id="successNotification">
                Congratulations, your loan application was submitted successfully!
            </output>
        </section>
    </main>

    <footer></footer>

    <script src="../js/LoansInsurancePage/script.js"></script>
    <script src="../js/loadHeaderFooter.js"></script>
    <script src="../js/CarPage/globalScripts.js"></script>
</body>

</html>