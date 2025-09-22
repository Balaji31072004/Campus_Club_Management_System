package com.examly.springapp.repository;



import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.stereotype.Repository;

import com.examly.springapp.model.Club;



@Repository

public interface ClubRepository extends JpaRepository<Club, Integer> {

}