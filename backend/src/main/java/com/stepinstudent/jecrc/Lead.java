package com.stepinstudent.jecrc;
import jakarta.persistence.*;import java.time.LocalDateTime;
@Entity @Table(name="admission_leads",indexes={@Index(name="idx_dbs_created",columnList="createdAt"),@Index(name="idx_dbs_mobile",columnList="mobile")})
public class Lead{
@Id @GeneratedValue(strategy=GenerationType.IDENTITY)private Long id;
@Column(nullable=false,unique=true)private String leadId;
@Column(nullable=false)private String studentName;
@Column(nullable=false,length=15)private String mobile;
private String whatsapp;
@Column(nullable=false)private String email;
@Column(nullable=false)private String programme;
private String level;private String stateName;private String city;private String admissionSession;
private String campaignSource;private String campaignMedium;private String campaignName;
private boolean contactConsent;private boolean shareConsent;
private String counsellor;private String status="NEW";
private LocalDateTime createdAt=LocalDateTime.now();private LocalDateTime updatedAt=LocalDateTime.now();
@PreUpdate void touch(){updatedAt=LocalDateTime.now();}
public Long getId(){return id;}public String getLeadId(){return leadId;}public void setLeadId(String v){leadId=v;}
public String getStudentName(){return studentName;}public void setStudentName(String v){studentName=v;}
public String getMobile(){return mobile;}public void setMobile(String v){mobile=v;}
public String getWhatsapp(){return whatsapp;}public void setWhatsapp(String v){whatsapp=v;}
public String getEmail(){return email;}public void setEmail(String v){email=v;}
public String getProgramme(){return programme;}public void setProgramme(String v){programme=v;}
public String getLevel(){return level;}public void setLevel(String v){level=v;}
public String getStateName(){return stateName;}public void setStateName(String v){stateName=v;}
public String getCity(){return city;}public void setCity(String v){city=v;}
public String getAdmissionSession(){return admissionSession;}public void setAdmissionSession(String v){admissionSession=v;}
public String getCampaignSource(){return campaignSource;}public void setCampaignSource(String v){campaignSource=v;}
public String getCampaignMedium(){return campaignMedium;}public void setCampaignMedium(String v){campaignMedium=v;}
public String getCampaignName(){return campaignName;}public void setCampaignName(String v){campaignName=v;}
public boolean isContactConsent(){return contactConsent;}public void setContactConsent(boolean v){contactConsent=v;}
public boolean isShareConsent(){return shareConsent;}public void setShareConsent(boolean v){shareConsent=v;}
public String getCounsellor(){return counsellor;}public void setCounsellor(String v){counsellor=v;}
public String getStatus(){return status;}public void setStatus(String v){status=v;}
public LocalDateTime getCreatedAt(){return createdAt;}public LocalDateTime getUpdatedAt(){return updatedAt;}
}