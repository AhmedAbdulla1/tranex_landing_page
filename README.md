# TRANEX Sports - Landing Page with Shopping Cart

## 🎯 Overview

Professional landing page for TRANEX Sports featuring:
- **JSON-based content management** (easy to edit)
- **Shopping cart system** with WhatsApp integration
- **Fully responsive design**
- **Modern English interface**

---

## 📁 Project Structure

```
landing_page/
├── index.html              # Main HTML file
├── data.json               # ALL CONTENT (products, exercises, etc.)
├── assets/
│   ├── css/
│   │   └── style.css       # All styling
│   ├── js/
│   │   ├── main.js         # Core functionality
│   │   ├── cart.js         # Shopping cart system
│   │   └── renderer.js     # JSON data rendering
│   └── images/
│       ├── logo.png        # Company logo
│       ├── products/       # Product images
│       ├── exercises/      # Exercise thumbnails
│       └── gallery/        # Gallery images
└── README.md               # This file
```

---

## 🚀 Quick Start

1. **Open `index.html`** in a web browser
2. **Edit `data.json`** to update content
3. **Add images** to the appropriate folders

---

## 📝 Editing Content (data.json)

### Adding a New Product

```json
{
  "id": "tranex-new-model",
  "name": "TRANEX New Model",
  "description": "Description of the new product...",
  "price": 700,
  "currency": "$",
  "priceNote": "Starting from",
  "badge": {
    "text": "New",
    "type": "new"
  },
  "features": [
    "Feature 1",
    "Feature 2",
    "Feature 3"
  ],
  "models": [
    "Standard Model",
    "Premium Model"
  ],
  "images": [
    "assets/images/products/new-model-1.jpg",
    "assets/images/products/new-model-2.jpg"
  ],
  "icon": "🔥"
}
```

### Adding a YouTube Video (Exercise)

```json
{
  "id": "new-exercise",
  "title": "Exercise Name",
  "description": "Exercise description...",
  "videoUrl": "https://www.youtube.com/embed/YOUR_VIDEO_ID",
  "tags": ["Tag1", "Tag2", "Tag3"],
  "thumbnail": "assets/images/exercises/thumb.jpg"
}
```

### Adding Gallery Images

```json
{
  "id": "gallery-7",
  "title": "New Image",
  "image": "assets/images/gallery/new-image.jpg",
  "icon": "💫"
}
```

### Updating Contact Information

```json
"contact": {
  "whatsapp": "201234567890",  // Change this!
  "email": "info@tranex.com",
  "location": "Cairo, Egypt"
}
```

### Updating Social Media Links

```json
"social": {
  "facebook": "https://facebook.com/your-page",
  "instagram": "https://instagram.com/your-account",
  "youtube": "https://youtube.com/your-channel",
  "twitter": "https://twitter.com/your-account"
}
```

---

## 🛒 Shopping Cart Features

### How It Works:

1. **Add to Cart**: User selects model and clicks "Add to Cart"
2. **View Cart**: Click the cart icon (🛒) in navigation
3. **Manage Items**: 
   - Increase/decrease quantity
   - Remove items
4. **Checkout**: Click "Send Order via WhatsApp"
   - Automatically generates message with all items
   - Opens WhatsApp with pre-filled message
   - Customer confirms order directly

### Cart Data Storage:

- Cart is saved in `localStorage`
- Persists between sessions
- Survives page refresh

---

## 🎨 Customization

### Change Colors

Edit `assets/css/style.css`:

```css
:root {
    --orange: #FF8C00;      /* Primary color */
    --black: #0A0A0A;       /* Background */
    --white: #FFFFFF;       /* Text */
}
```

### Change Fonts

Edit `<head>` in `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

Then update CSS:

```css
body {
    font-family: 'YourFont', sans-serif;
}
```

---

## 📱 WhatsApp Integration

### Order Message Format:

```
Hello! I would like to order:

1. TRANEX Pro X1 (Premium Model)
   Quantity: 2
   Price: $450 × 2 = $900.00

2. TRANEX Elite Y2 (Standard Model)
   Quantity: 1
   Price: $550 × 1 = $550.00

Total: $1450.00
```

### Important:

⚠️ **Don't forget to update WhatsApp number in `data.json`!**

```json
"contact": {
  "whatsapp": "201234567890"  // Change this!
}
```

---

## 🖼️ Adding Images

### Product Images:

1. Save images in `assets/images/products/`
2. Update `data.json`:

```json
"images": [
  "assets/images/products/your-image.jpg"
]
```

### Exercise Videos:

**Option 1: YouTube (Recommended)**
```json
"videoUrl": "https://www.youtube.com/embed/VIDEO_ID"
```

**Option 2: Local Video**
```json
"videoUrl": "assets/videos/exercise.mp4"
```

### Gallery Images:

1. Save in `assets/images/gallery/`
2. Update `data.json`

---

## 🔧 Technical Details

### Technologies Used:

- **HTML5**: Structure
- **CSS3**: Styling & animations
- **Vanilla JavaScript**: Functionality (no frameworks!)
- **localStorage**: Cart persistence
- **JSON**: Content management

### Browser Support:

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

---

## 📊 Features

### Implemented:

- ✅ JSON-based content (easy editing)
- ✅ Shopping cart with localStorage
- ✅ WhatsApp order integration
- ✅ Responsive design
- ✅ Smooth animations
- ✅ Product image placeholders
- ✅ Exercise video support
- ✅ Gallery system
- ✅ About section with stats

### Content Sections:

1. **Hero** - Main landing section
2. **About** - Company information
3. **Products** - Equipment catalog with cart
4. **Gallery** - Image showcase
5. **Exercises** - Video tutorials
6. **Footer** - Contact & social links

---

## 🎯 Next Steps

1. ✅ Update `data.json` with your real content
2. ✅ Change WhatsApp number
3. ✅ Add product images
4. ✅ Add exercise videos (YouTube links)
5. ✅ Update social media links
6. ✅ Test cart functionality
7. ✅ Deploy to web host

---

## 🌐 Deployment

### Option 1: Netlify (Free & Easy)

1. Drag & drop the entire `landing_page` folder
2. Done! ✨

### Option 2: GitHub Pages

1. Push to GitHub repository
2. Enable Pages in Settings
3. Select main branch

### Option 3: Traditional Hosting

Upload via FTP to your web server.

---

## 🐛 Troubleshooting

### Cart not working?

- Check browser console for errors
- Make sure all JS files are loaded
- Clear browser cache and localStorage

### Images not showing?

- Check file paths in `data.json`
- Make sure images exist in folders
- Check file names (case-sensitive)

### JSON errors?

- Validate at [jsonlint.com](https://jsonlint.com)
- Check for missing commas
- Check for trailing commas

---

## 📞 Support

**Built for TRANEX Sports**

For questions or modifications, check the inline comments in the code!

---

## 🎨 Design Philosophy

- **Athletic Brutalism**: Strong, industrial, powerful
- **Orange & Black**: Bold contrast
- **Angular Shapes**: Dynamic energy
- **Smooth Animations**: Professional feel

---

**Last Updated**: March 2024
**Version**: 2.0 (JSON + Cart System)
