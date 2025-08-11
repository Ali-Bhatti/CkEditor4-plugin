# CKEditor 4 Custom Plugin

A comprehensive CKEditor 4 plugin that demonstrates advanced plugin development capabilities including custom buttons, dialogs, widgets, shortcode functionality, and file uploads.

## 🚀 Features

### Custom Buttons
- **Styled Buttons**: Create buttons with different colors (Primary, Secondary, Success, Danger, Warning, Info)
- **Size Options**: Small, Default, and Large button sizes
- **URL Integration**: Add links to buttons with optional URL configuration
- **Bootstrap-style Classes**: Uses familiar CSS classes for easy styling

### Shortcode System
- **Contact Forms**: Insert contact forms with configurable fields
- **Galleries**: Add image galleries with column options and lightbox support
- **Videos**: Embed videos with customizable dimensions and autoplay options
- **Quotes**: Insert styled quotes with author attribution
- **Custom Shortcodes**: Support for any custom shortcode with parameters

### Custom Widgets
- **Info Boxes**: Highlighted information boxes with different styles
- **Call-to-Action**: Eye-catching CTA sections with buttons
- **Testimonials**: Customer testimonials with ratings and author info
- **Pricing Tables**: Professional pricing tables with features lists
- **Custom HTML**: Insert any custom HTML content

### Additional Features
- **Custom Formatting**: Apply special highlighting to selected text
- **File Upload**: Upload and insert images and documents
- **Responsive Design**: All components work across different screen sizes
- **Live Preview**: Real-time preview of content changes

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup
1. Clone the repository:
```bash
git clone <repository-url>
cd CkEditor4-plugin
```

2. Install dependencies:
```bash
npm install
```

3. Build the plugin:
```bash
npm run build
```

4. Start the demo server:
```bash
npm run serve
```

5. Open your browser and navigate to `http://localhost:8080/demo/`

## 🛠️ Development

### Project Structure
```
CkEditor4-plugin/
├── src/
│   ├── plugin.js              # Main plugin file
│   ├── dialogs/
│   │   ├── customButton.js    # Custom button dialog
│   │   ├── shortcode.js       # Shortcode dialog
│   │   └── customWidget.js    # Custom widget dialog
│   └── styles/
│       └── plugin.css         # Plugin styles
├── demo/
│   ├── index.html             # Demo page
│   └── demo.js                # Demo functionality
├── dist/                      # Built files
├── package.json
├── webpack.config.js
└── README.md
```

### Available Scripts
- `npm run build` - Build the plugin for production
- `npm run dev` - Build in development mode with watch
- `npm run serve` - Start demo server
- `npm test` - Run tests (placeholder)

## 🔧 Usage

### Basic Integration

```javascript
CKEDITOR.replace('editor', {
    extraPlugins: 'customPlugin',
    toolbar: [
        { name: 'insert', items: ['CustomButton', 'ShortcodeButton', 'CustomWidget', 'UploadFile'] },
        { name: 'styles', items: ['CustomFormat'] }
    ],
    contentsCss: ['path/to/plugin.css']
});
```

### Custom Button Usage
```javascript
// The plugin will generate HTML like:
<button class="btn btn-primary btn-lg">Click Me</button>
```

### Shortcode Examples
```javascript
// Contact Form
[contact_form title="Contact Us" email=true message=true]

// Gallery
[gallery columns="3" lightbox=true autoplay=false]

// Video
[video url="https://youtube.com/watch?v=..." width="560" height="315"]

// Quote
[quote text="Amazing quote!" author="John Doe" style="large"]
```

### Custom Widget Examples
```html
<!-- Info Box Widget -->
<div class="custom-widget widget-info-box widget-bordered">
    <div class="widget-content">
        <h4>Widget Title</h4>
        <p>Widget content...</p>
    </div>
</div>

<!-- CTA Widget -->
<div class="custom-widget widget-cta">
    <div class="widget-content">
        <h3>Call to Action</h3>
        <p>Join thousands of satisfied customers!</p>
        <a href="#" class="cta-button">Get Started</a>
    </div>
</div>
```

## 🎨 Customization

### Adding New Button Styles
Edit `src/styles/plugin.css`:
```css
.btn-custom {
    background-color: #your-color;
    border-color: #your-color;
    color: white;
}
```

### Adding New Shortcode Types
Edit `src/dialogs/shortcode.js`:
```javascript
function getParamsForType(type) {
    var params = {
        // ... existing params
        'your_shortcode': [
            { name: 'param1', label: 'Parameter 1', type: 'text' },
            { name: 'param2', label: 'Parameter 2', type: 'select', options: [...] }
        ]
    };
    return params[type] || [];
}
```

### Adding New Widget Types
Edit `src/dialogs/customWidget.js`:
```javascript
function getFieldsForType(type) {
    var fields = {
        // ... existing fields
        'your_widget': [
            { name: 'title', label: 'Title', type: 'text' },
            { name: 'content', label: 'Content', type: 'textarea' }
        ]
    };
    return fields[type] || [];
}
```

## 🔌 API Reference

### Plugin Commands
- `customButton` - Opens custom button dialog
- `shortcodeButton` - Opens shortcode dialog
- `customWidget` - Opens custom widget dialog
- `customFormat` - Applies custom formatting
- `uploadFile` - Opens file upload dialog

### Events
- `widgetSelected` - Fired when a custom widget is selected
- `getData` - Fired when getting editor data (processes shortcodes)
- `setData` - Fired when setting editor data (processes shortcodes for editing)

### Global Functions (Demo)
- `ckeditorDemo.getEditor()` - Get editor instance
- `ckeditorDemo.insertSampleWidget(type)` - Insert sample widget
- `ckeditorDemo.insertSampleShortcode(type)` - Insert sample shortcode
- `ckeditorDemo.getContent()` - Get editor content
- `ckeditorDemo.setContent(content)` - Set editor content

## 🧪 Testing

The plugin includes a comprehensive demo that showcases all features:

1. **Interactive Demo**: Use the demo controls to test different features
2. **Live Preview**: See real-time preview of content changes
3. **Code Examples**: View generated HTML and shortcode examples
4. **Responsive Testing**: Test on different screen sizes

## 📝 Requirements Met

This plugin demonstrates all the requirements mentioned in the proposal:

✅ **Strong JavaScript (ES5/ES6)**
- Modern JavaScript patterns and ES6+ features
- Proper error handling and validation
- Clean, maintainable code structure

✅ **CKEditor 4 Plugin Development**
- Follows CKEditor 4 plugin architecture
- Proper use of CKEditor API and patterns
- Custom dialogs, commands, and widgets

✅ **HTML/CSS for UI Customization**
- Comprehensive CSS styling for all components
- Responsive design principles
- Modern UI/UX patterns

✅ **Custom Buttons and Dialogs**
- Multiple custom button types with dialogs
- Advanced dialog configurations
- Form validation and user feedback

✅ **Shortcode Integration**
- Complete shortcode system with parameters
- Shortcode processing and rendering
- Support for various shortcode types

✅ **Nice to Have Features**
- **CKEditor Widgets**: Full widget implementation with editing capabilities
- **File Uploads**: Complete file upload functionality
- **Content Integrations**: Multiple content types and integrations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Check the demo page for examples
- Review the code comments for implementation details
- Open an issue for bugs or feature requests

---

**Built with ❤️ for CKEditor 4 plugin development** 