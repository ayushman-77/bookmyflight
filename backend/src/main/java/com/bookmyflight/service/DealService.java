package com.bookmyflight.service;

import com.bookmyflight.dto.DealRequest;
import com.bookmyflight.model.SpecialDeal;

import java.util.List;

public interface DealService {
    List<SpecialDeal> getActiveDeals();
    List<SpecialDeal> getAllDeals();
    SpecialDeal getDealById(Long id);
    SpecialDeal createDeal(DealRequest request);
    SpecialDeal updateDeal(Long id, DealRequest request);
    void deleteDeal(Long id);
    void decrementSeats(Long id, int seatsBooked);
    void deactivateExpiredDeals();
}
