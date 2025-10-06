package com.examly.springapp.configuration;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.Arrays;

@Configuration
public class CorsConfiguration {

    @Bean
    public CorsFilter corsFilter() {
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        org.springframework.web.cors.CorsConfiguration config = new org.springframework.web.cors.CorsConfiguration();
        
        // Set allow credentials
        config.setAllowCredentials(true);
        
        // Set allowed origins
        config.setAllowedOrigins(Arrays.asList(
            "https://8081-caebdbaafaabacaabdbfafcadaacbcadfeccd.premiumproject.examly.io",
            "http://localhost:3000"
        ));
        
        // Set allowed headers
        config.setAllowedHeaders(Arrays.asList("*"));
        
        // Set allowed methods
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        
        // Set max age
        config.setMaxAge(3600L);
        
        // Register CORS configuration for all paths
        source.registerCorsConfiguration("/**", config);
        
        return new CorsFilter(source);
    }
}