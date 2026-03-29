package com.bookmyflight.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookingResponse {

    private Long bookingId;
    private String passengerName;
    private String phoneNumber;
    private int seats;
    private LocalDateTime bookingDate;

    private Long dealId;
    private String departureCity;
    private String arrivalCity;
    private Double costPerSeat;
    private Double totalCost;
    private LocalDateTime dealValidUntil;
}
