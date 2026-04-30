package com.example.analytics.service;

import com.example.analytics.entity.Student;
import com.example.analytics.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepository repository;

    // Save student with calculated scores
    public Student saveStudent(Student student) {

        // 🔥 Calculate Scores
        double addiction = (0.5 * student.getScreenTime()) +
                (0.3 * student.getLateNightUsage()) +
                (0.2 * student.getStressLevel());

        double productivity = (0.4 * student.getStudyHours()) +
                (0.3 * student.getSleepHours()) -
                (0.3 * student.getScreenTime());

        double risk = (0.4 * addiction) +
                (0.3 * student.getStressLevel()) -
                (0.3 * productivity);

        student.setAddictionScore(addiction);
        student.setProductivityScore(productivity);
        student.setRiskScore(risk);

        return repository.save(student);
    }

    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    // 🔴 High Risk Students
    public List<Student> getHighRiskStudents() {
        return repository.findAll()
                .stream()
                .filter(s -> s.getRiskScore() > 5)
                .toList();
    }
}