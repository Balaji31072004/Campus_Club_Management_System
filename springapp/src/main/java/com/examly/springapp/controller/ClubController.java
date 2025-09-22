package com.examly.springapp.controller;



import com.examly.springapp.model.Club;

import com.examly.springapp.service.ClubService;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;



import java.util.List;



@RestController

@RequestMapping("/api/clubs")

public class ClubController {



    @Autowired

    private ClubService clubService;



    @PostMapping("/addClub")

    public ResponseEntity<Club> addClub(@RequestBody Club club) {

        return ResponseEntity.ok(clubService.addClub(club));

    }



    @GetMapping("/allClubs")

    public ResponseEntity<List<Club>> getAllClubs() {

        return ResponseEntity.ok(clubService.getAllClubs());

    }



    @GetMapping("/{id}")

    public ResponseEntity<?> getClubById(@PathVariable int id) {

        return ResponseEntity.ok(clubService.getClubById(id));

    }



    @PutMapping("/{id}")

    public ResponseEntity<Club> updateClub(@PathVariable int id, @RequestBody Club club) {

        return ResponseEntity.ok(clubService.updateClub(id, club));

        }



        @DeleteMapping("/{id}")

        public ResponseEntity<String> deleteClub(@PathVariable int id) {

            clubService.deleteClub(id);

            return ResponseEntity.ok("Club deleted successfully");

        }

    }

    