package com.bookmyflight.service;

import com.bookmyflight.dto.BookingRequest;
import com.bookmyflight.dto.BookingResponse;
import com.bookmyflight.model.Booking;
import com.bookmyflight.model.SpecialDeal;
import com.bookmyflight.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final DealService dealService;

    @Override
    @Transactional
    public BookingResponse createBooking(BookingRequest request) {
        SpecialDeal deal = dealService.getDealById(request.getDealId());

        if (!deal.isActive()) {
            throw new RuntimeException("This deal is no longer available.");
        }
        if (deal.getValidUntil().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("This deal has expired and is no longer available.");
        }
        if (deal.getSeatsAvailable() < request.getSeats()) {
            throw new RuntimeException("Not enough seats available. Only "
                    + deal.getSeatsAvailable() + " seat(s) left for this deal.");
        }

        // Decrement seats atomically before saving booking
        dealService.decrementSeats(deal.getId(), request.getSeats());

        Booking booking = Booking.builder()
                .deal(deal)
                .passengerName(request.getPassengerName())
                .phoneNumber(request.getPhoneNumber())
                .seats(request.getSeats())
                .build();

        Booking saved = bookingRepository.save(booking);
        log.info("Booking created: {} seats for {} on deal {} -> {}",
                saved.getSeats(), saved.getPhoneNumber(),
                deal.getDepartureCity(), deal.getArrivalCity());

        return toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BookingResponse> getBookingsByPhone(String phoneNumber) {
        return bookingRepository.findByPhoneNumber(phoneNumber)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<BookingResponse> getAllBookings() {
        return bookingRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    private BookingResponse toResponse(Booking booking) {
        SpecialDeal deal = booking.getDeal();
        double totalCost = deal.getCost() * booking.getSeats();

        return BookingResponse.builder()
                .bookingId(booking.getId())
                .passengerName(booking.getPassengerName())
                .phoneNumber(booking.getPhoneNumber())
                .seats(booking.getSeats())
                .bookingDate(booking.getBookingDate())
                .dealId(deal.getId())
                .departureCity(deal.getDepartureCity())
                .arrivalCity(deal.getArrivalCity())
                .costPerSeat(deal.getCost())
                .totalCost(totalCost)
                .dealValidUntil(deal.getValidUntil())
                .build();
    }
}
