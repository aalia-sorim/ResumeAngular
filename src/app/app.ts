import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


  name = 'Aalia Thabasum K S';
  role = 'Java Full Stack Developer';

  summary =
    'Driven and goal-oriented individual with strong organizational and problem-solving skills.';

  email = 'thabasumaalia12@gmail.com';
  phone = '9499004932';
  linkedin = 'www.linkedin.com/in/aalia1517';
  github = 'https://github.com/AALIA1506';

  education = [
    {
      degree: 'B.Tech Chemical Engineering',
      college: 'Rajalakshmi Engineering College',
      cgpa: '8.14',
      year: '2020-2024'
    },
    {
      degree: 'HSC CBSE',
      school: 'SBOA School',
      score: '91%',
      year: '2019-2020'
    },
    {
      degree: 'SSLC CBSE',
      school: 'SBOA School',
      score: '83%',
      year: '2017-2018'
    }
  ];

  skills = [
    'Core Java',
    'OOP',
    'Java Collections',
    'DSA Basics',
    'HTML',
    'CSS',
    'JavaScript',
    'Bootstrap',
    'MySQL',
    'JSP',
    'Servlets',
    'Spring Boot'
  ];
}