package com.specialproject.PrimeRoadMotors.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/news")
public class NewsController {

    @GetMapping("")
    public String news() {
        return "NewsReviewsPage/CarNews";
    }

    @GetMapping("/reviews")
    public String reviews() {
        return "NewsReviewsPage/NewsReviewsPage";
    }

    @GetMapping("/read")
    public String readMore() {
        return "NewsReviewsPage/ReadMore";
    }
}