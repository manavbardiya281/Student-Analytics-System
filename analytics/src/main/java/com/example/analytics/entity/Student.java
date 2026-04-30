package com.example.analytics.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String branch;
    private String year;

    private Double studyHours;
    private Double screenTime;
    private Double sleepHours;

    private Double cgpa;

    private Integer lateNightUsage; // 0 or 1
    private Integer backlog; // 0 or 1

    private Double stressLevel;

    // Calculated fields
    private Double addictionScore;
    private Double productivityScore;
    private Double riskScore;
}