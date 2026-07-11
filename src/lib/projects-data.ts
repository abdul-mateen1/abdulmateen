export type Project = {
  title: string;
  description: string;
  tech: string[];
  demo?: string;
  repo?: string;
  image?: string;
};

// Edit this list to add / remove / update projects — layout auto-adapts.
export const projects: Project[] = [
  {
    title: "All in One Dyslexia Learning App (FYP)",
    description:
      "Android app for children who face disorders like Dyslexia. It helps them learn to read, write, and speak in a fun and interactive way.",
    tech: ["React Native ", "Python", "TypeScript",],
    demo: "https://example.com",
    repo: "https://github.com/your-handle/project-one",
  },
  {
    title: "Smart Phone",
    description:
      "Copying the GUI interface of a samrt phone using Java GUI libraries. Also provides basic functionalities of a smart phone like opening social apps, phonebook etc.",
    tech: ["Java", "JavaFX"],
    demo: "https://example.com",
    repo: "https://github.com/your-handle/project-two",
  },
  {
    title: "Student Portal",
    description:
      "A GUI based python project that shows the working of a portal for university students, along with login/password authentication. Shows basic features like attendence, exam marks, courses enrolled etc.",
    tech: ["Python", "Tkinter"],
    demo: "https://example.com",
    repo: "https://github.com/your-handle/project-three",
  },
];