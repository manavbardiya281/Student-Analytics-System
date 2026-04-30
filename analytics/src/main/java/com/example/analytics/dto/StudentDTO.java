package com.example.analytics.dto;

import lombok.Data;

@Data
public class StudentDTO {
    private String name;
    private Double studyHours;
    private Double screenTime;
    private Double sleepHours;
    private Double stressLevel;
}