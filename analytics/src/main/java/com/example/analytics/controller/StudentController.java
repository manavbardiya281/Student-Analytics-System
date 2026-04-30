package com.example.analytics.controller;

import com.example.analytics.entity.Student;
import com.example.analytics.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class StudentController {

    private final StudentService service;

    // ✅ Save Data
    @PostMapping
    public Student save(@RequestBody Student student) {
        return service.saveStudent(student);
    }

    // 📊 Get All Data
    @GetMapping
    public List<Student> getAll() {
        return service.getAllStudents();
    }

    // ⚠️ High Risk
    @GetMapping("/high-risk")
    public List<Student> getHighRisk() {
        return service.getHighRiskStudents();
    }
}