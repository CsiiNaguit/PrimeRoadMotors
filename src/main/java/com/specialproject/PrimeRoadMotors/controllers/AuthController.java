package com.specialproject.PrimeRoadMotors.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class AuthController {

    @GetMapping("/login")
    public String login() {
        return "Auth/Login";
    }

    @GetMapping("/signup")
    public String signup() {
        return "Auth/SignUp";
    }

    @GetMapping("/auth-alert")
    public String authAlert() {
        return "Auth/authAlert";
    }

    @GetMapping("/test")
    public String test() {
        return "Auth/test";
    }
}