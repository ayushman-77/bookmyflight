package com.bookmyflight.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class DealRequest {

    @NotBlank(message = "Departure city is required")
    private String departureCity;

    @NotBlank(message = "Arrival city is required")
    private String arrivalCity;

    @NotNull(message = "Cost is required")
    @Positive(message = "Cost must be a positive number")
    private Double cost;

    @NotNull(message = "Valid until date/time is required")
    @Future(message = "Valid until must be a future date/time")
    private LocalDateTime validUntil;

    @NotNull(message = "Seats available is required")
    @Min(value = 1, message = "Must have at least 1 seat available")
    @Max(value = 500, message = "Cannot exceed 500 seats")
    private Integer seatsAvailable;
}
