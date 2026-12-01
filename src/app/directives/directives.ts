import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  // @if
  showProjects = true;

  // @for
  projects = [
    { name: 'Neo-Mirai CV Portfolio', tech: 'Angular 22' },
    { name: 'Pusa Rescue (stray-cat rescue browser game)', tech: 'Three.js and JavaScript' },
    { name: 'HAU-SOC-GRADER (unofficial grade and GWA calculator)', tech: 'HTML, CSS and JavaScript' },
    { name: 'Starlight+ Website', tech: 'HTML and CSS' }
  ];

  // @switch
  selectedLevel = 'All';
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

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }
    return this.proficiencies.filter(item => item.level === this.selectedLevel);
  }
}
