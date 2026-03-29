package com.bookmyflight.controller;

import com.bookmyflight.dto.DealRequest;
import com.bookmyflight.model.SpecialDeal;
import com.bookmyflight.service.DealService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class DealController {

    private final DealService dealService;

    @GetMapping("/deals")
    public ResponseEntity<List<SpecialDeal>> getActiveDeals() {
        return ResponseEntity.ok(dealService.getActiveDeals());
    }

    @GetMapping("/deals/{id}")
    public ResponseEntity<SpecialDeal> getDealById(@PathVariable Long id) {
        return ResponseEntity.ok(dealService.getDealById(id));
    }

    @GetMapping("/admin/deals")
    public ResponseEntity<List<SpecialDeal>> getAllDeals() {
        return ResponseEntity.ok(dealService.getAllDeals());
    }

    @PostMapping("/admin/deals")
    public ResponseEntity<SpecialDeal> createDeal(@Valid @RequestBody DealRequest request) {
        SpecialDeal created = dealService.createDeal(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/admin/deals/{id}")
    public ResponseEntity<SpecialDeal> updateDeal(
            @PathVariable Long id,
            @Valid @RequestBody DealRequest request) {
        return ResponseEntity.ok(dealService.updateDeal(id, request));
    }

    @DeleteMapping("/admin/deals/{id}")
    public ResponseEntity<Void> deleteDeal(@PathVariable Long id) {
        dealService.deleteDeal(id);
        return ResponseEntity.noContent().build();
    }
}
