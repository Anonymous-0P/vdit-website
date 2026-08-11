import React from "react";
import StudentResourceTemplate from "./StudentResourceTemplate";

export const resourcePage = {
  id: "civil-resources",
  department: "Civil Engineering",
  short: "Civil",
  description: "Student Resources for the Department of Civil Engineering.",
  resourceSet: "aiml",
 sections: [
    {
      title: "Syllabus",
      items: [
       // {
       //   label: "4th Semester Syllabus",
       //   href: "https://drive.google.com/file/d/1vXnBkyI7HDx60ePSDVVcmHSyNyDDH5Ff/view?usp=drive_link",
       // },
        {
          label: "7th Semester Syllabus",
          href: "/student_resources/CIVIL/IA SYLLABUS/Consolidated IA.pdf",
        },
      ],
    },
    { title: "Timetable", items: [
        // {
        //   label: "1st Semester TimeTable",
        //   href: "#",
        // },
        // {
        //   label: "2nd Semester TimeTable",
        //   href: "#",
        // },
        // {
        //   label: "3rd Semester TimeTable",
        //   href: "#",
        // },
        //{
         // label: "4th Semester TimeTable",
        //  href: "/student_resources/CIVIL/TimeTable/4TH-TIME-TABLE.pdf",
        //},
        // {
        //   label: "5th Semester TimeTable",
        //   href: "#",
        // },
        {
          label: "7th Semester TimeTable",
          href: "/student_resources/CIVIL/TimeTable/TT - 7 - 2026-27.pdf",
        },
    ] },
    { title: "Academic Calendar", items: [
      //{
      //    label: "2nd & 4th Sem COE",
      //    href: "/student_resources/CIVIL/COE/ACADEMIC-CALENDAR-2ND-AND-4TH.pdf",
      //  },
        {
          label: "7 Sem COE",
          href: "/student_resources/CIVIL/COE/COE 2026-27.pdf",
        },
    ] },
    {
      title: "Lab Manuals",
      items: [
        {
          label: "4th Semester Lab Manual",
          href: "https://drive.google.com/file/d/1d1xNTKsF6a_dr-jhDFJwTMCW6QxjHP4Y/view?usp=drive_link",
        },
        {
          label: "6th Semester Lab Manual",
          href: "https://drive.google.com/file/d/1EZg58QVZCJGo21gaujZqAslRspEeePcJ/view?usp=drive_link",
        },
      ]
    },   
    {
        title: "Question Papers & Solutions",
        items: [
          {
            label: "Question Paper and Solution",
            href: "https://drive.google.com/drive/folders/13WhErOh6Di1FXmmVmfOKnmxQrb7kvyVS?usp=drive_link",
          },
        ],
      },
    // {
    //   title: "Add-On Subjects",
    //   items: [
    //     {
    //       label: "Add-On Course Syllabus",
    //       href: "/resources/student-resources/aiml/addon-course/4th-sem-add-on-1-syllabus.pdf",
    //     },
    //   ],
    // },
    // {
    //   title: "Published Papers & Patents",
    //   items: [
    //     {
    //       label: " INTEGRATED LEGAL CASE ANALYSIS AND DOCUMENT GENERATION SYSTEM USING RETRIEVAL-AUGMENTED AI MODELS ",
    //       href: "/resources/student-resources/aiml/published-papers-patents/viewjournal-396.pdf",
    //     },
    //     {
    //       label: " NETWORK TRAFFIC ANALYSIS FOR SECURITY ANOMALY ",
    //       href: "/resources/student-resources/aiml/published-papers-patents/viewjournal-799.pdf",
    //     },
    //     {
    //       label: " CROWD SENSE: A REAL-TIME SYSTEM FOR CROWD ANALYTICS",
    //       href: "/resources/student-resources/aiml/published-papers-patents/viewjournal-883.pdf",
    //     },
    //     {
    //       label: " AI-DRIVEN MOBILE FORENSICS",
    //       href: "/resources/student-resources/aiml/published-papers-patents/viewjournal-1145.pdf",
    //     },
    //     {
    //       label: " AI-BASED TEXT TO 3D MODEL GENERATOR",
    //       href: "/resources/student-resources/aiml/published-papers-patents/viewjournal-1793-793.pdf",
    //     },
    //   ],
    // },
    {
      title: "Mentor List",
      items: [
        //{
        //  label: "4th Semester 2025-26",
        //  href: "/student_resources/CIVIL/MentorMentee/4th-sem-mentee-25-26.pdf",
       // },
       // {
        //  label: "6th Semester 2025-26",
        //  href: "/student_resources/CIVIL/MentorMentee/6th-sem-Mentee-25-26.pdf",
       // },
        {
          label: "7th Semester 2025-26",
          href: "/student_resources/CIVIL/MentorMentee/MENTOR MENTEE LIST.pdf",
        },
      ],
    },
    {
      title: "Add On",
      items: [
        {
          label: "Predictive Analytics using Python and Excel (Duration: 30 Hrs, NCrF Level: 6.0, Platform: SWAYAM Plus and Amypo Technologies)",
          href: "https://swayamplus.education.gov.in/courses/predictive-analytics-using-python-and-excel",
        },
      ],
    },
  ],
};

const CivilResources = () => <StudentResourceTemplate resourcePage={resourcePage} />;

export default CivilResources;
