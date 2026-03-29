package com.bookmyflight.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class BookingRequest {

    @NotNull(message = "Deal ID is required")
    private Long dealId;

    @NotBlank(message = "Passenger name is required")
    private String passengerName;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[+]?[0-9]{7,15}$", message = "Please enter a valid phone number")
    private String phoneNumber;

    @Min(value = 1, message = "At least 1 seat must be booked")
    @Max(value = 9, message = "Maximum 9 seats per booking")
    private int seats;
}
