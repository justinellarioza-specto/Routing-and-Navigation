import { Component } from '@angular/core';
import { Header } from '../header/header';
import { ProfileCard } from '../profile-card/profile-card';
import { Skills } from '../skills/skills';
import { Footer } from '../footer/footer';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-home',
  imports: [Header, ProfileCard, Skills, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  // The Home page owns all CV data and passes it down to the children.
  fullName = 'Justine Lee Larioza';
  location = 'Angeles City, Pampanga';
  email = 'jnlarioza.loop@gmail.com';
  phone = '0998 883 2334';

  profile = 'As a third-year Bachelor of Science in Information Technology student specializing in Web Development at Holy Angel University, my primary professional goal is to master full-stack software architecture, responsive UI/UX design systems, and modern single-page application development. I am deeply passionate about engineering high-performance, accessible web platforms that bridge rigorous technical backend execution with immersive, beautifully crafted visual interfaces. Beyond coursework, I love exploring cutting-edge web tooling, participating in community tech extension programs, and experimenting with creative digital media.';

  highlights = [
    { label: 'Education', value: 'BS Information Technology, Holy Angel University' },
    { label: 'Specialization', value: 'Web Development' },
    { label: 'Year Level', value: '3rd Year' },
    { label: 'Focus Areas', value: 'Front-End Development, UI/UX Design, Angular' },
    { label: 'Certifications', value: 'Cisco Networking Academy: JavaScript Essentials 1, CCNA: Introduction to Networks, Endpoint Security, Cyber Threat Management' },
    { label: 'Seeking', value: 'Internship / OJT in Web Development' }
  ];

  skills = [
    'HTML and CSS',
    'JavaScript',
    'TypeScript',
    'Angular 22',
    'Swift & SwiftUI',
    'Three.js 3D Graphics',
    'Python Programming',
    'Git & GitHub Version Control',
    'Node.js & Express API Design',
    'UI/UX Design Systems'
  ];

  proficiencies: Proficiency[] = [
    { tool: 'HTML5 & CSS3', category: 'Frontend Development', level: 'Advanced' },
    { tool: 'JavaScript', category: 'Frontend Development', level: 'Intermediate' },
    { tool: 'TypeScript', category: 'Frontend Development', level: 'Intermediate' },
    { tool: 'Angular 22', category: 'Frontend Development', level: 'Intermediate' },
    { tool: 'Responsive Layouts', category: 'Frontend Development', level: 'Advanced' },
    { tool: 'Node.js', category: 'Backend & Programming', level: 'Intermediate' },
    { tool: 'Express APIs', category: 'Backend & Programming', level: 'Beginner' },
    { tool: 'Python', category: 'Backend & Programming', level: 'Intermediate' },
    { tool: 'Swift & SwiftUI', category: 'Backend & Programming', level: 'Beginner' },
    { tool: 'Git & GitHub', category: 'Tools & Design', level: 'Intermediate' },
    { tool: 'VS Code', category: 'Tools & Design', level: 'Advanced' },
    { tool: 'Three.js', category: 'Tools & Design', level: 'Beginner' },
    { tool: 'UI/UX Design Systems', category: 'Tools & Design', level: 'Intermediate' }
  ];

  message = 'Click any skill above to select it.';

  // Runs when the Skills component emits a skillSelected event.
  onSkillSelected(skill: string) {
    this.message = `You selected: ${skill}`;
  }
}
