# Gallery App

A modern, responsive photo gallery application built with React and Vite, featuring pagination for navigating image collections and a beautiful grid layout.

## Features

- **Responsive Grid Layout**: Automatically adjusts grid columns based on screen size
- **Dynamic Loading**: Smooth loading transitions with placeholder animations
- **Pagination**: Easy navigation through image collections
- **Error Handling**: Graceful error handling with user feedback
- **Modern UI**: Clean and intuitive user interface with hover effects
- **Fast Performance**: Built with Vite for optimal development and production performance

## Built With

- [React](https://reactjs.org/) - UI Library
- [Vite](https://vitejs.dev/) - Build Tool
- [TailwindCSS](https://tailwindcss.com/) - Styling
- [Axios](https://axios-http.com/) - HTTP Client

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/CodeX047/gallery_app.git
   cd gallery_app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
gallery_app/
├── src/
│   ├── components/
│   │   ├── Card.jsx       # Image card component
│   │   ├── Loader.jsx     # Loading animation
│   │   └── Pagination.jsx # Page navigation
│   ├── App.jsx           # Main application logic
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
```

## Features in Detail

### **Image Grid**

- Responsive grid layout (1-4 columns)
- Smooth image loading transitions
- Hover effects for enhanced user interaction

### **Pagination**

- Easy navigation between pages
- Page number indicators
- Smooth scroll to top on page change

### **Loading States**

- Skeleton loading animations
- Progressive image loading
- Visual feedback during data fetching

## Acknowledgments

- [Lorem Picsum](https://picsum.photos/) for providing the image API
- React community for excellent documentation and resources
- Vite team for the amazing build tool
