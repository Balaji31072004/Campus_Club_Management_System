package com.examly.springapp.service;



import com.examly.springapp.exception.ClubNotFoundException;

import com.examly.springapp.model.Club;

import com.examly.springapp.repository.ClubRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Service;



import java.util.List;



@Service

public class ClubService {



    @Autowired

    private ClubRepository clubRepository;



    public Club addClub(Club club) {

        return clubRepository.save(club);

    }



    public List<Club> getAllClubs() {

        return clubRepository.findAll();

    }



    public Club getClubById(int id) {

        return clubRepository.findById(id)

        .orElseThrow(() -> new ClubNotFoundException("Club not found with id: " + id));

    }



    public Club updateClub(int id, Club updatedClub) {

        Club club = getClubById(id);

        club.setClubName(updatedClub.getClubName());

        club.setCategory(updatedClub.getCategory());

        club.setDescription(updatedClub.getDescription());

        club.setPresidentEmail(updatedClub.getPresidentEmail());

        club.setMemberCount(updatedClub.getMemberCount());

        club.setEstablishedDate(updatedClub.getEstablishedDate());

        club.setStatus(updatedClub.getStatus());

        return clubRepository.save(club);

    }



    public void deleteClub(int id) {

        Club club = getClubById(id);

        clubRepository.delete(club);

    }

}

