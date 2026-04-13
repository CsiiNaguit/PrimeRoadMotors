<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>
<body>
    <div class="authAlertBackdrop">
        <div class="authAlertBox">
            <figure>
                <i class="fas fa-lock"></i>
            </figure>

            <h3>Authentication Required</h3>
            <p>You need to login or create an account before proceeding.</p>

            <div class="authAlertActions">
                <button class="btnAlertLogin">Login</button>
                <button class="btnAlertSignup">Sign Up</button>
            </div>

            <button class="authAlertClose">✕</button>
        </div>
    </div>

    <!-- New Success Section -->
    <div class="authSuccessBackdrop">
        <div class="authSuccessBox">
            <figure>
                <i class="fas fa-check-circle"></i>
            </figure>
            <h3>Login Successful!</h3>
            <p>Welcome back! You are now logged in.</p>
        </div>
    </div>

    <!-- Success Alert Container (can be empty initially) -->
    <div class="signupSuccessBackdrop" style="display: none;">
        <div class="signupSuccessBox">
            <figure>
                <i class="fas fa-check-circle"></i>
            </figure>
            <h3>Sign-Up Successful!</h3>
            <p>Your account has been created successfully
                And you have been login.</p>
        </div>
    </div>


    <div class="contactSentBackdrop">
        <div class="contactSentBox">
            <figure>
                <i class="fas fa-envelope-open-text"></i>
            </figure>
            <h3>Message Sent!</h3>
            <p>Thank you for contacting us. We will get back to you shortly.</p>
            <button class="contactSentClose">Got It</button>
        </div>
    </div>
</body>
</html>