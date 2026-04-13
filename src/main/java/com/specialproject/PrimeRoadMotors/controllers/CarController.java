package com.specialproject.PrimeRoadMotors.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/cars")
public class CarController {

    @GetMapping("")
    public String carPage() {
        return "CarPage/CarPage";
    }

    @GetMapping("/bookings")
    public String bookings() {
        return "CarPage/Bookings";
    }

    @GetMapping("/detail")
    public String detail() {
        return "CarPage/Detail";
    }
}