package com.healthbridge.controller;

import com.healthbridge.model.Appointment;
import com.healthbridge.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/appointments")
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    @PreAuthorize("hasRole('USER')")
    @PostMapping("/bookBySpecialization")
    public ResponseEntity<Appointment> bookAppointment(@RequestBody Map<String, String> body, Authentication auth) {
        String specialization = body.get("specialization");
        String dateTimeStr = body.get("dateTime"); // e.g. 2025-10-07T15:00:00
        LocalDateTime dateTime = LocalDateTime.parse(dateTimeStr);

        Appointment appt = appointmentService.bookAppointmentBySpecialization(auth.getName(), specialization, dateTime);
        return ResponseEntity.ok(appt);
    }

    @PreAuthorize("hasRole('USER')")
    @GetMapping("/my")
    public ResponseEntity<List<Appointment>> getUserAppointments(Authentication auth) {
        return ResponseEntity.ok(appointmentService.getUserAppointments(auth.getName()));
    }

    @PreAuthorize("hasRole('DOCTOR')")
    @GetMapping("/doctor")
    public ResponseEntity<List<Appointment>> getDoctorAppointments(Authentication auth) {
        return ResponseEntity.ok(appointmentService.getDoctorAppointments(auth.getName()));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/all")
    public ResponseEntity<List<Appointment>> getAllAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }
}
