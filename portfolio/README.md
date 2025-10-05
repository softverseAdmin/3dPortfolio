# 3D Portfolio Website

An interactive 3D portfolio website built with Next.js, Three.js, and TypeScript. This project showcases a virtual room environment where visitors can explore different interactive elements to learn more about me and my work.

## ✨ Features

- **Interactive 3D Room**: Fully navigable 3D environment with realistic lighting
- **Interactive Objects**: Click on various objects in the room to reveal information
- **Character Animation**: Animated 3D character with different states and messages
- **Responsive Design**: Works seamlessly across desktop and mobile devices
- **Modern Tech Stack**: Built with Next.js 14, Three.js, and TypeScript
- **Optimized Performance**: Efficient 3D rendering with proper loading states

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **3D Graphics**: Three.js with React Three Fiber
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **3D Models**: FBX format models and textures
- **State Management**: React Context API

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/your-repo-name.git
   cd your-repo-name
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── modal/            # Interactive object components
│   ├── ErrorBoundary.tsx # Error handling
│   ├── PortfolioViewer.tsx # Main 3D scene
│   ├── Room.tsx          # 3D room environment
│   └── ThreeJSTooltip.tsx # UI tooltips
├── contexts/             # React contexts
│   └── LightContext.tsx  # Lighting state management
├── types/               # TypeScript definitions
└── utils/              # Utility functions
```

## 🎮 How to Interact

- **Mouse/Touch**: Navigate around the 3D room
- **Click Objects**: Interactive items include:
  - 📚 Books (About Me)
  - 💻 Monitor (Projects)
  - ☕ Coffee Cup (Contact)
  - 🪑 Chair (Experience)
  - And more!

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the Repository**: Click the fork button at the top right
2. **Create a Feature Branch**: 
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make Your Changes**: Implement your feature or fix
4. **Commit Your Changes**: 
   ```bash
   git commit -m 'Add some amazing feature'
   ```
5. **Push to the Branch**: 
   ```bash
   git push origin feature/amazing-feature
   ```
6. **Open a Pull Request**: Submit your changes for review

### Contribution Guidelines

- Follow the existing code style and conventions
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation if needed
- Ensure all interactive elements work correctly

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Rabin Khadka**

- Portfolio: [Your Website](https://yourwebsite.com)
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- [Three.js](https://threejs.org/) for the amazing 3D graphics library
- [Next.js](https://nextjs.org/) for the fantastic React framework
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) for React + Three.js integration
- All contributors who help improve this project

## 🐛 Issues & Support

If you encounter any issues or have questions:

1. Check existing [Issues](https://github.com/yourusername/your-repo-name/issues)
2. Create a new issue with detailed information
3. Include steps to reproduce any bugs

---

⭐ **Star this repository if you found it helpful!**
