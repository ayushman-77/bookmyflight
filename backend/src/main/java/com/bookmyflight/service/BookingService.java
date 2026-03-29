package com.bookmyflight.service;

import com.bookmyflight.dto.BookingRequest;
import com.bookmyflight.dto.BookingResponse;

import java.util.List;

public interface BookingService {
    BookingResponse createBooking(BookingRequest request);
    List<BookingResponse> getBookingsByPhone(String phoneNumber);
    List<BookingResponse> getAllBookings();
}
