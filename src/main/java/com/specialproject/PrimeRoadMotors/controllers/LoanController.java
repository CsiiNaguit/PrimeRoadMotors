package com.specialproject.PrimeRoadMotors.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/loans")
public class LoanController {

    @GetMapping("")
    public String mainPage() {
        return "LoansInsurancePage/LoansInsurancePage";
    }

    @GetMapping("/application")
    public String application() {
        return "LoansInsurancePage/LoanApplicationForms";
    }

    @GetMapping("/business-docs")
    public String businessDocs() {
        return "LoansInsurancePage/BusinessDocuments";
    }

    @GetMapping("/government-id")
    public String governmentId() {
        return "LoansInsurancePage/GovernmentId";
    }

    @GetMapping("/rental-docs")
    public String rentalDocs() {
        return "LoansInsurancePage/RentalDocuments";
    }
}