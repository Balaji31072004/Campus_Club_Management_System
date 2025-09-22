package com.examly.springapp.model;



import jakarta.persistence.Entity;

import jakarta.persistence.GeneratedValue;

import jakarta.persistence.GenerationType;

import jakarta.persistence.Id;



@Entity

public class Club {


    @Id

    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private int id;



    private String clubName;

    private String category;

    private String description;

    private String presidentEmail;

    private int memberCount;

    private String establishedDate;

    private String status;




    public Club() {}

    public Club(int id, String clubName, String category, String description, String presidentEmail, int memberCount,String establishedDate, String status) {

        this.id = id;

        this.clubName = clubName;

        this.category = category;

        this.description = description;

        this.presidentEmail = presidentEmail;

        this.memberCount = memberCount;

        this.establishedDate = establishedDate;

        this.status = status;

    }

    public int getId() { return id; }

    public void setId(int id) { this.id = id; }



    public String getClubName() { return clubName; }

    public void setClubName(String clubName) { this.clubName = clubName; }



    public String getCategory() { return category; }

    public void setCategory(String category) { this.category = category; }



    public String getDescription() { return description; }

    public void setDescription(String description) { this.description = description; }



    public String getPresidentEmail() { return presidentEmail; }

    public void setPresidentEmail(String presidentEmail) { this.presidentEmail = presidentEmail; }



    public int getMemberCount() { return memberCount; }

    public void setMemberCount(int memberCount) { this.memberCount = memberCount; }



    public String getEstablishedDate() { return establishedDate; }

    public void setEstablishedDate(String establishedDate) { this.establishedDate = establishedDate; }



    public String getStatus() { return status; }

    public void setStatus(String status) { this.status = status; }

}


   