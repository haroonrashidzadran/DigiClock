# DigiClock

A modern, professional digital clock built with React and Vite featuring glassmorphism design and real-time updates.

## Features

- **Real-time Clock**: Updates every second with precise timing
- **Dual Format Support**: Toggle between 24-hour and 12-hour formats
- **Professional Design**: Glassmorphism UI with gradient backgrounds
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **Smooth Animations**: Blinking separators and hover effects
- **Date Display**: Shows full date with weekday, month, day, and year

## Demo

![DigiClock Preview](https://via.placeholder.com/800x400/667eea/ffffff?text=DigiClock+Preview)

## Technologies Used

- React 18
- Vite
- CSS3 (Glassmorphism, Animations)
- JavaScript ES6+

## Installation

1. Clone the repository:
```bash
git clone https://github.com/haroonrashidzadran/DigiClock.git
cd DigiClock
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

- The clock displays the current time and updates automatically
- Click the format toggle button to switch between 24H and 12H formats
- The date is displayed below the time in a readable format
- Hover over time segments for interactive effects

## Project Structure

```
DigiClock/
├── src/
│   ├── App.jsx          # Main clock component
│   ├── App.css          # Styling and animations
│   └── main.jsx         # React entry point
├── public/
├── package.json
└── README.md
```

## Key Components

### Clock Logic
- Uses `useState` for time state and format preference
- `useEffect` with `setInterval` for real-time updates
- Time formatting functions for 12/24 hour display

### Design Features
- Glassmorphism effect with backdrop blur
- Gradient background with purple/blue theme
- Animated blinking colon separators
- Hover effects on time segments
- Responsive design for all screen sizes

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Haroon Rashid Zadran**
- GitHub: [@haroonrashidzadran](https://github.com/haroonrashidzadran)

## Acknowledgments

- Built with React and Vite
- Inspired by modern UI/UX design principles
- Glassmorphism design trend