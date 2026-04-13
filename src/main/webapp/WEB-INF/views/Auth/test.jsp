<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Dynamic Login Loader</title>
</head>
<body>

<script>
fetch('./Login.html')
    .then(response => response.text())
    .then(data => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(data, 'text/html');

        // Extract the main login page section
        const loginPage = doc.querySelector('#modalBackdrop');
        if (loginPage) {
            // Remove existing content in body
            document.body.innerHTML = '';
            // Append the login page section
            document.body.appendChild(loginPage);
        } else {
            console.error('Login page container not found in fetched HTML.');
        }
 
        const scripts = doc.querySelectorAll('script');
        scripts.forEach(script => {
            const newScript = document.createElement('script');
            if (script.src) {
                newScript.src = script.src;
            } else {
                newScript.textContent = script.textContent;
            }
            document.body.appendChild(newScript);
        });

        // Load CSS from fetched page
        const styles = doc.querySelectorAll('link[rel="stylesheet"]');
        styles.forEach(style => {
            const newLink = document.createElement('link');
            newLink.rel = 'stylesheet';
            newLink.href = style.href;
            document.head.appendChild(newLink);
        });

 
    })
    .catch(error => console.error('Error loading login page:', error));
</script>

</body>
</html>
