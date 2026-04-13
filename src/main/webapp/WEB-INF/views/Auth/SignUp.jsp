<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign Up - Prime Road Motors</title>
    <meta description="description" content="Create a new Prime Road Motors account">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com/" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Krub:wght@300;400;500;700&family=Lusitana:wght@400;700&display=swap"
        rel="stylesheet">
    <link rel="stylesheet" href="../css/Auth/style.css">
</head>

<body>
    <main class="modalBackdrop active">

        <section id="signupPage">
            <button id="closeModal" class="closeModal">✕</button>
            <span class="start">Start for free</span>
            <h1>Create new account</h1>

            <form id="signupForm" >
                <div class="nameFields">
                    <div class="fieldGroup">
                        <label for="fName">First Name</label>
                        <input type="text" id="fName" name="firstName" placeholder="First name">
                        <span class="error-message" id="fNameError"></span>
                    </div>
                    <div class="fieldGroup">
                        <label for="lName">Last Name</label>
                        <input type="text" id="lName" name="lastName" placeholder="Last name">
                        <span class="error-message" id="lNameError"></span>
                    </div>
                </div>

                <label for="signupEmail">Email address</label>
                <input type="email" id="signupEmail" name="email" placeholder="Enter email address">
                <span class="error-message" id="signupEmailError"></span>

                <label for="signupPassword">Password</label>
                <div class="password-wrapper">
                    <input type="password" id="signupPassword" name="password" placeholder="Password">
                    <i class="fa-solid fa-eye-slash toggle-password" data-target="signupPassword"></i>
                </div>
                <span class="error-message" id="signupPasswordError"></span>

                <label for="confirmPassword">Confirm Password</label>
                <div class="password-wrapper">
                    <input type="password" id="confirmPassword" name="confirmPassword" placeholder="Confirm Password">
                    <i class="fa-solid fa-eye-slash toggle-password" data-target="confirmPassword"></i>
                </div>
                <span class="error-message" id="confirmPasswordError"></span>


                <div class="terms">
                    <label>
                        <input type="checkbox" id="terms" name="terms" s>
                        I agree to the <a href="#">Terms & Conditions</a>
                    </label>
                </div>
                <span class="error-message" id="termsError"></span>
                
                <button type="submit" id="createAccount">Create Account</button>
            </form>

            <div class="divider">
                <div></div>
                <p>or</p>
                <div></div>
            </div>
            <div class="loginAPI">
                <button type="button" id="googleLogin" class="social-btn google">
                    <i class="fa-brands fa-google"></i>
                    Login with Google
                </button>
                <button type="button" id="facebookLogin" class="social-btn facebook">
                    <i class="fa-brands fa-facebook-f"></i>
                    Login with Facebook
                </button>
                <p>Already have an account? <a id="signinBtn2">Login</a></p>
            </div>
        </section>
    </main>

    <script src="../js/Auth/script.js"></script>
</body>

</html>