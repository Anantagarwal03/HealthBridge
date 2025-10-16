package com.healthbridge.config;

import com.healthbridge.model.User;
import com.healthbridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            // Admin
            createUser("Admin User", "admin@healthbridge.com", "ROLE_ADMIN", null);
            
            // Doctors
            createUser("Dr. Sarah Johnson", "sarah@healthbridge.com", "ROLE_DOCTOR", "Cardiology");
            createUser("Dr. Michael Chen", "michael@healthbridge.com", "ROLE_DOCTOR", "Neurology");
            createUser("Dr. Emily Davis", "emily@healthbridge.com", "ROLE_DOCTOR", "Pediatrics");
            
            // Patients
            createUser("John Doe", "john@email.com", "ROLE_USER", null);
            createUser("Jane Smith", "jane@email.com", "ROLE_USER", null);
            
            System.out.println("✅ Demo users created successfully!");
        }
    }

    private void createUser(String name, String email, String role, String specialization) {
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode("password"));
        user.setRole(role);
        user.setSpecialization(specialization);
        userRepository.save(user);
    }
}