# Portfolio Website

A personal portfolio website built with React. It showcases my work, skills, and experience in a clean, single-page layout.

🔗 **Live site:** [deepikagautam.com.np](https://deepikagautam.com.np)

## Features

- Responsive design that works on desktop and mobile
- Sections for About, Skills, Experience, Projects, and Contact
- Smooth scrolling navigation
- Scroll-reveal animations
- Styled with Tailwind CSS

## Tech Stack

- **React** – UI library
- **Tailwind CSS** – styling
- **lucide-react** – icons
- **Create React App** – project setup and build tooling

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (version 16 or higher recommended).

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/portfolio-project.git
   ```

2. Move into the project folder:

   ```bash
   cd portfolio-project
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

### Running the App

Start the development server:

```bash
npm start
```

Then open [http://localhost:3000](http://localhost:3000) in your browser. The page reloads automatically when you make changes.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

The build files will be generated in the `build` folder.

## Project Structure

```
portfolio-project/
├── public/
├── src/
│   ├── components/   # UI components (Hero, About, Skills, etc.)
│   ├── data/         # Content data (skills, projects, experience)
│   ├── utils/        # Helper functions and custom hooks
│   ├── styles/       # CSS files
│   ├── App.jsx       # Main app component
│   └── index.js      # App entry point
└── package.json
```

## Customization

To make this portfolio your own, edit the files in `src/data/`:

- `skillsData.js` – your skills
- `projectsData.js` – your projects
- `experienceData.js` – your work experience

## License

This project is licensed under the MIT License.

## Author

Created by **Deepika Gautam**
