# Youssef Ben Mesbah - Portfolio Website

A modern, responsive single-page portfolio website for UI/UX designer Youssef Ben Mesbah.

## Features

- Responsive design (mobile, tablet, desktop)
- Smooth scroll navigation
- Animated statistics counter
- Scroll reveal animations
- Parallax effects
- Interactive buttons with ripple effect
- Mobile-friendly navigation menu
- Moroccan-inspired decorative patterns
- Scroll to top button

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, CSS Variables, Animations)
- Vanilla JavaScript
- Google Fonts (Poppins, Dancing Script)
- Font Awesome Icons

## Deployment to GitHub Pages

1. Create a new repository on GitHub named `yourusername.github.io` (for user site) or any name (for project site)

2. Initialize git and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Portfolio website"
   git branch -M main
   git remote add origin https://github.com/yourusername/repository-name.git
   git push -u origin main
   ```

3. Enable GitHub Pages:
   - Go to your repository on GitHub
   - Click on "Settings"
   - Scroll down to "Pages" in the left sidebar
   - Under "Source", select "main" branch
   - Click "Save"

4. Your site will be available at:
   - User site: `https://yourusername.github.io`
   - Project site: `https://yourusername.github.io/repository-name`

## Customization

### Adding Your Photo
Replace the placeholder in the hero section by adding an `<img>` tag:
```html
<div class="hero__photo">
    <img src="your-photo.jpg" alt="Youssef Ben Mesbah">
</div>
```

### Adding Project Images
Replace the project placeholders with actual images:
```html
<div class="projects__image">
    <img src="project-image.jpg" alt="Project Name">
</div>
```

### Updating Social Links
Update the `href` attributes in the footer section with your actual social media URLs.

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --color-navy: #0d1b3e;
    --color-coral: #e89b8a;
    --color-blue: #6b8bbd;
    /* ... */
}
```

## File Structure

```
youssef_ben_mesbah/
├── index.html      # Main HTML file
├── styles.css      # All styles
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal use.

---

Designed with care by Youssef Ben Mesbah
