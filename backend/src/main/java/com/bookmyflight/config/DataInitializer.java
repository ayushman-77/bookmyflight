package com.bookmyflight.config;

import com.bookmyflight.model.SpecialDeal;
import com.bookmyflight.repository.SpecialDealRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final SpecialDealRepository dealRepository;

    @Override
    public void run(String... args) throws Exception {
        if (dealRepository.count() == 0) {
            log.info("Seeding sample special deals...");

            dealRepository.save(SpecialDeal.builder()
                    .departureCity("Kolkata")
                    .arrivalCity("Delhi")
                    .cost(3499.00)
                    .validUntil(LocalDateTime.now().plusHours(6))
                    .seatsAvailable(45)
                    .active(true)
                    .build());

            dealRepository.save(SpecialDeal.builder()
                    .departureCity("Mumbai")
                    .arrivalCity("Bangalore")
                    .cost(2799.00)
                    .validUntil(LocalDateTime.now().plusHours(12))
                    .seatsAvailable(30)
                    .active(true)
                    .build());

            dealRepository.save(SpecialDeal.builder()
                    .departureCity("Chennai")
                    .arrivalCity("Hyderabad")
                    .cost(1999.00)
                    .validUntil(LocalDateTime.now().plusDays(1))
                    .seatsAvailable(60)
                    .active(true)
                    .build());

            dealRepository.save(SpecialDeal.builder()
                    .departureCity("Delhi")
                    .arrivalCity("Goa")
                    .cost(4299.00)
                    .validUntil(LocalDateTime.now().plusHours(3))
                    .seatsAvailable(20)
                    .active(true)
                    .build());

            dealRepository.save(SpecialDeal.builder()
                    .departureCity("Pune")
                    .arrivalCity("Jaipur")
                    .cost(2199.00)
                    .validUntil(LocalDateTime.now().plusHours(48))
                    .seatsAvailable(55)
                    .active(true)
                    .build());

            log.info("Sample deals seeded successfully.");
        } else {
            log.info("Deals already exist in DB — skipping seed.");
        }
    }
}
