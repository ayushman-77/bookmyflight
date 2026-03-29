package com.bookmyflight.service;

import com.bookmyflight.dto.DealRequest;
import com.bookmyflight.model.SpecialDeal;
import com.bookmyflight.repository.SpecialDealRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class DealServiceImpl implements DealService {

    private final SpecialDealRepository dealRepository;

    @Override
    @Transactional(readOnly = true)
    public List<SpecialDeal> getActiveDeals() {
        return dealRepository.findByActiveTrueAndValidUntilAfter(LocalDateTime.now());
    }

    @Override
    @Transactional(readOnly = true)
    public List<SpecialDeal> getAllDeals() {
        return dealRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public SpecialDeal getDealById(Long id) {
        return dealRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Deal not found with id: " + id));
    }

    @Override
    @Transactional
    public SpecialDeal createDeal(DealRequest request) {
        SpecialDeal deal = SpecialDeal.builder()
                .departureCity(request.getDepartureCity())
                .arrivalCity(request.getArrivalCity())
                .cost(request.getCost())
                .validUntil(request.getValidUntil())
                .seatsAvailable(request.getSeatsAvailable())
                .active(true)
                .build();
        SpecialDeal saved = dealRepository.save(deal);
        log.info("New deal created: {} -> {} for ₹{} ({} seats)",
                saved.getDepartureCity(), saved.getArrivalCity(),
                saved.getCost(), saved.getSeatsAvailable());
        return saved;
    }

    @Override
    @Transactional
    public SpecialDeal updateDeal(Long id, DealRequest request) {
        SpecialDeal deal = getDealById(id);
        deal.setDepartureCity(request.getDepartureCity());
        deal.setArrivalCity(request.getArrivalCity());
        deal.setCost(request.getCost());
        deal.setValidUntil(request.getValidUntil());
        deal.setSeatsAvailable(request.getSeatsAvailable());
        deal.setActive(true);
        log.info("Deal {} updated ({} seats available)", id, request.getSeatsAvailable());
        return dealRepository.save(deal);
    }

    @Override
    @Transactional
    public void deleteDeal(Long id) {
        SpecialDeal deal = getDealById(id);
        deal.setActive(false);
        dealRepository.save(deal);
        log.info("Deal {} soft-deleted (set inactive)", id);
    }

    @Override
    @Transactional
    public void decrementSeats(Long id, int seatsBooked) {
        SpecialDeal deal = getDealById(id);
        int remaining = deal.getSeatsAvailable() - seatsBooked;
        if (remaining < 0) {
            throw new RuntimeException("Not enough seats available. Only " + deal.getSeatsAvailable() + " seat(s) left.");
        }
        deal.setSeatsAvailable(remaining);
        if (remaining == 0) {
            deal.setActive(false);
            log.info("Deal {} is now fully booked — marked inactive.", id);
        }
        dealRepository.save(deal);
        log.info("Deal {}: {} seat(s) booked, {} remaining.", id, seatsBooked, remaining);
    }

    @Override
    @Transactional
    public void deactivateExpiredDeals() {
        List<SpecialDeal> expired = dealRepository.findByActiveTrueAndValidUntilBefore(LocalDateTime.now());
        if (!expired.isEmpty()) {
            expired.forEach(deal -> deal.setActive(false));
            dealRepository.saveAll(expired);
            log.info("Deactivated {} expired deal(s)", expired.size());
        }
    }
}
