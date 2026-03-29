package com.bookmyflight.scheduler;

import com.bookmyflight.service.DealService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DealExpiryScheduler {

    private final DealService dealService;

    @Scheduled(fixedRate = 60000)
    public void checkAndDeactivateExpiredDeals() {
        log.debug("Scheduler: checking for expired deals...");
        dealService.deactivateExpiredDeals();
    }
}
