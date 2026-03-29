package com.bookmyflight.repository;

import com.bookmyflight.model.SpecialDeal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SpecialDealRepository extends JpaRepository<SpecialDeal, Long> {
    List<SpecialDeal> findByActiveTrueAndValidUntilAfter(LocalDateTime now);
    List<SpecialDeal> findByActiveTrueAndValidUntilBefore(LocalDateTime now);
}
