package com.biblioteca.api;


import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "com.biblioteca")
public class ApiBibliotecaApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApiBibliotecaApplication.class, args);
    }
}