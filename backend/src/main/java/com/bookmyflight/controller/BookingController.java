package com.bookmyflight.controller;

import com.bookmyflight.dto.BookingRequest;
import com.bookmyflight.dto.BookingResponse;
import com.bookmyflight.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping("/bookings")
    public ResponseEntity<BookingResponse> createBooking(@Valid @RequestBody BookingRequest request) {
        BookingResponse response = bookingService.createBooking(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/bookings/phone/{phoneNumber}")
    public ResponseEntity<List<BookingResponse>> getBookingsByPhone(
            @PathVariable String phoneNumber) {
        return ResponseEntity.ok(bookingService.getBookingsByPhone(phoneNumber));
    }

    @GetMapping("/admin/bookings")
    public ResponseEntity<List<BookingResponse>> getAllBookings() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }
}
