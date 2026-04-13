<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Prime Road Motors</title>
    <meta description="description" content="Login screen to your Prime Road Motors account">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Krub:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,200;1,300;1,400;1,500;1,600;1,700&family=Lusitana:wght@400;700&display=swap"
        rel="stylesheet">
    <link rel="stylesheet" href="../css/Auth/style.css">
</head>

<body>
    <main class="modalBackdrop active">
        <section id="loginPage">
            <button id="closeModal" class="closeModal">✕</button>
            <h2>Welcome Back!</h2>

            <form id="loginForm">
                <div class="emailForm">
                    <label for="email">Email address</label>
                    <input type="email" id="email" name="email" placeholder="Enter email address">
                    <span class="error-message" id="emailError"></span>
                </div>

                <div class="passForm">
                    <label for="password">Password</label>
                    <div class="password-wrapper">
                        <input type="password" id="password" name="password" placeholder="Password">
                        <i class="fa-solid fa-eye-slash toggle-password" data-target="password"></i>
                    </div>
                    <span class="error-message" id="passwordError"></span>
                </div>

                <div class="options">
                    <label>
                        <input type="checkbox" name="remember" id="remember">
                        Remember me
                    </label>
                    <a href="#">Forgot your password?</a>
                </div>

                <button type="submit" id="login">Login</button>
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
                <p>Don't have an account? <a id="signupBtn2">Sign up</a></p>
            </div>
        </section>
    </main>

    <script src="../js/Auth/script.js"></script>
</body>

</html>