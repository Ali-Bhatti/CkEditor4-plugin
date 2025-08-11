/**
 * CKEditor 4 Custom Plugin Demo
 * Demonstrates all plugin features and functionality
 */

(function () {
    'use strict';

    // Initialize CKEditor when DOM is ready
    document.addEventListener('DOMContentLoaded', function () {
        // Initialize the main editor
        var editor = CKEDITOR.replace('editor', {
            height: 400,
            extraPlugins: 'customPlugin',
            toolbar: [
                { name: 'document', items: ['Source', '-', 'Save', 'NewPage', 'Preview', 'Print', '-', 'Templates'] },
                { name: 'clipboard', items: ['Cut', 'Copy', 'Paste', 'PasteText', 'PasteFromWord', '-', 'Undo', 'Redo'] },
                { name: 'editing', items: ['Find', 'Replace', '-', 'SelectAll', '-', 'SpellChecker', 'Scayt'] },
                '/',
                { name: 'basicstyles', items: ['Bold', 'Italic', 'Underline', 'Strike', 'Subscript', 'Superscript', '-', 'RemoveFormat'] },
                { name: 'paragraph', items: ['NumberedList', 'BulletedList', '-', 'Outdent', 'Indent', '-', 'Blockquote', 'CreateDiv', '-', 'JustifyLeft', 'JustifyCenter', 'JustifyRight', 'JustifyBlock', '-', 'BidiLtr', 'BidiRtl'] },
                { name: 'links', items: ['Link', 'Unlink', 'Anchor'] },
                { name: 'insert', items: ['Image', 'Flash', 'Table', 'HorizontalRule', 'Smiley', 'SpecialChar', 'PageBreak', 'Iframe', 'CustomButton', 'ShortcodeButton', 'CustomWidget', 'UploadFile'] },
                '/',
                { name: 'styles', items: ['Styles', 'Format', 'Font', 'FontSize', 'CustomFormat'] },
                { name: 'colors', items: ['TextColor', 'BGColor'] },
                { name: 'tools', items: ['Maximize', 'ShowBlocks'] }
            ],
            removeButtons: '',
            format_tags: 'p;h1;h2;h3;pre',
            removeDialogTabs: 'image:advanced;link:advanced',
            contentsCss: ['../src/styles/plugin.css'],
            allowedContent: true
        });

        // Add event listeners for demo features
        setupDemoFeatures(editor);

        // Initialize the read-only preview editor
        var previewEditor = CKEDITOR.replace('preview', {
            height: 300,
            extraPlugins: 'customPlugin',
            toolbar: [],
            readOnly: true,
            contentsCss: ['../src/styles/plugin.css'],
            allowedContent: true
        });

        // Update preview when main editor content changes
        editor.on('change', function () {
            previewEditor.setData(editor.getData());
        });

        // Initialize with sample content
        editor.setData(getSampleContent());
    });

    function setupDemoFeatures(editor) {
        // Add custom event handlers
        editor.on('instanceReady', function () {
            console.log('CKEditor is ready with custom plugin!');

            // Add custom toolbar button for demo
            editor.addCommand('insertDemo', {
                exec: function (editor) {
                    editor.insertHtml('<p>This is a demo insertion from the custom plugin!</p>');
                }
            });

            editor.ui.addButton('Demo', {
                label: 'Insert Demo Content',
                command: 'insertDemo',
                toolbar: 'insert'
            });
        });

        // Handle custom widget events
        editor.on('widgetSelected', function (evt) {
            var widget = evt.data;
            if (widget.name === 'customWidget') {
                console.log('Custom widget selected:', widget);
            }
        });

        // Handle shortcode processing
        editor.on('getData', function (evt) {
            var data = evt.data.dataValue;
            // Process shortcodes before output
            data = processShortcodes(data);
            evt.data.dataValue = data;
        });

        editor.on('setData', function (evt) {
            var data = evt.data.dataValue;
            // Process shortcodes for editing
            data = processShortcodesForEditing(data);
            evt.data.dataValue = data;
        });
    }

    function processShortcodes(data) {
        // Convert shortcodes to HTML for output
        return data.replace(/\[([^\]]+)\]/g, function (match, shortcode) {
            return '<span data-shortcode="' + shortcode + '">[' + shortcode + ']</span>';
        });
    }

    function processShortcodesForEditing(data) {
        // Convert shortcode spans back to text for editing
        return data.replace(/<span[^>]*data-shortcode="([^"]*)"[^>]*>\[([^\]]*)\]<\/span>/g, '[$2]');
    }

    function getSampleContent() {
        return `
            <h1>CKEditor 4 Custom Plugin Demo</h1>
            
            <p>This demo showcases the custom CKEditor 4 plugin with various features:</p>
            
            <h2>Custom Buttons</h2>
            <p>Use the "Custom Button" button in the toolbar to insert styled buttons with different colors and sizes.</p>
            
            <h2>Shortcodes</h2>
            <p>Use the "Insert Shortcode" button to add various types of shortcodes:</p>
            <ul>
                <li>[contact_form title="Contact Us" email=true message=true]</li>
                <li>[gallery columns="3" lightbox=true]</li>
                <li>[video url="https://www.youtube.com/watch?v=dQw4w9WgXcQ" width="560" height="315"]</li>
                <li>[quote text="This is an amazing product!" author="John Doe" style="large"]</li>
            </ul>
            
            <h2>Custom Widgets</h2>
            <p>Use the "Custom Widget" button to insert interactive widgets:</p>
            <ul>
                <li>Info Boxes with different styles</li>
                <li>Call to Action sections</li>
                <li>Testimonials with ratings</li>
                <li>Pricing tables</li>
                <li>Custom HTML content</li>
            </ul>
            
            <h2>Custom Formatting</h2>
            <p>Use the "Custom Format" button to apply special highlighting to selected text.</p>
            
            <h2>File Upload</h2>
            <p>Use the "Upload File" button to insert images and documents.</p>
            
            <h2>Sample Widget</h2>
            <div class="custom-widget widget-info-box">
                <div class="widget-content">
                    <h4>Sample Information Box</h4>
                    <p>This is a sample information box widget created with the custom plugin. You can edit this content directly in the editor.</p>
                </div>
            </div>
            
            <h2>Sample Shortcode</h2>
            <p>Here's a sample shortcode: [contact_form title="Get in Touch" email=true phone=true message=true]</p>
            
            <h2>Sample Button</h2>
            <p><button class="btn btn-primary">Sample Button</button></p>
            
            <h2>Sample Custom Format</h2>
            <p>This text has <span class="custom-format">custom formatting</span> applied to it.</p>
        `;
    }

    // Add global functions for demo purposes
    window.ckeditorDemo = {
        getEditor: function () {
            return CKEDITOR.instances.editor;
        },

        insertSampleWidget: function (type) {
            var editor = this.getEditor();
            if (editor) {
                var widgetHtml = getSampleWidgetHtml(type);
                editor.insertHtml(widgetHtml);
            }
        },

        insertSampleShortcode: function (type) {
            var editor = this.getEditor();
            if (editor) {
                var shortcode = getSampleShortcode(type);
                editor.insertText(shortcode);
            }
        },

        getContent: function () {
            var editor = this.getEditor();
            return editor ? editor.getData() : '';
        },

        setContent: function (content) {
            var editor = this.getEditor();
            if (editor) {
                editor.setData(content);
            }
        }
    };

    function getSampleWidgetHtml(type) {
        var widgets = {
            'info-box': '<div class="custom-widget widget-info-box"><div class="widget-content"><h4>Information Box</h4><p>This is a sample information box widget.</p></div></div>',
            'cta': '<div class="custom-widget widget-cta"><div class="widget-content"><h3>Call to Action</h3><p>Join thousands of satisfied customers today!</p><a href="#" class="cta-button">Get Started</a></div></div>',
            'testimonial': '<div class="custom-widget widget-testimonial"><div class="widget-content"><blockquote>This product has completely transformed how we work. Highly recommended!</blockquote><cite>Jane Smith, Marketing Director</cite></div></div>',
            'pricing': '<div class="custom-widget widget-pricing"><div class="widget-content"><h3>Pro Plan</h3><div class="price">$99/month</div><ul class="features"><li>Unlimited projects</li><li>24/7 support</li><li>Advanced analytics</li><li>Custom integrations</li></ul><a href="#" class="pricing-button">Get Started</a></div></div>'
        };
        return widgets[type] || widgets['info-box'];
    }

    function getSampleShortcode(type) {
        var shortcodes = {
            'contact_form': '[contact_form title="Contact Us" email=true message=true]',
            'gallery': '[gallery columns="3" lightbox=true autoplay=false]',
            'video': '[video url="https://www.youtube.com/watch?v=dQw4w9WgXcQ" width="560" height="315" autoplay=false]',
            'quote': '[quote text="This is an amazing product that everyone should try!" author="John Doe" style="large"]'
        };
        return shortcodes[type] || shortcodes['contact_form'];
    }

})(); 