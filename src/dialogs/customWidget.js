/**
 * Custom Widget Dialog
 * Allows users to create interactive widgets
 */

CKEDITOR.dialog.add('customWidgetDialog', function (editor) {
    return {
        title: 'Insert Custom Widget',
        minWidth: 500,
        minHeight: 400,
        contents: [{
            id: 'tab1',
            elements: [{
                type: 'select',
                id: 'widgetType',
                label: 'Widget Type',
                items: [
                    ['Select Type', ''],
                    ['Info Box', 'info-box'],
                    ['Call to Action', 'cta'],
                    ['Testimonial', 'testimonial'],
                    ['Pricing Table', 'pricing'],
                    ['Custom HTML', 'custom']
                ],
                onChange: function () {
                    var dialog = this.getDialog();
                    var type = this.getValue();
                    var contentContainer = dialog.getContentElement('tab1', 'contentContainer');

                    updateContentFields(type, contentContainer);
                    updatePreview(dialog);
                }
            }, {
                type: 'html',
                id: 'contentContainer',
                html: '<div id="content-fields"></div>'
            }, {
                type: 'select',
                id: 'widgetStyle',
                label: 'Widget Style',
                items: [
                    ['Default', 'default'],
                    ['Bordered', 'bordered'],
                    ['Shadowed', 'shadowed'],
                    ['Rounded', 'rounded'],
                    ['Colored', 'colored']
                ]
            }, {
                type: 'select',
                id: 'widgetAlignment',
                label: 'Alignment',
                items: [
                    ['Left', 'left'],
                    ['Center', 'center'],
                    ['Right', 'right'],
                    ['Full Width', 'full']
                ]
            }, {
                type: 'html',
                id: 'previewContainer',
                html: '<div style="margin-top: 15px;"><strong>Preview:</strong><div id="widget-preview" style="border: 1px solid #ccc; padding: 15px; margin-top: 5px; background: #f9f9f9; min-height: 100px;"></div></div>'
            }]
        }],

        onShow: function () {
            var dialog = this;
            var typeSelect = dialog.getContentElement('tab1', 'widgetType');
            var contentContainer = dialog.getContentElement('tab1', 'contentContainer');

            // Initialize with default type
            updateContentFields('info-box', contentContainer);
            updatePreview(dialog);
        },

        onOk: function () {
            var dialog = this;
            var type = dialog.getValueOf('tab1', 'widgetType');
            var style = dialog.getValueOf('tab1', 'widgetStyle');
            var alignment = dialog.getValueOf('tab1', 'widgetAlignment');

            var widgetData = collectWidgetData(dialog, type);
            var widgetElement = createWidgetElement(type, style, alignment, widgetData);

            editor.insertElement(widgetElement);
        }
    };

    function updateContentFields(type, contentContainer) {
        var container = document.getElementById('content-fields');
        container.innerHTML = '';

        var fields = getFieldsForType(type);

        fields.forEach(function (field) {
            var div = document.createElement('div');
            div.style.marginBottom = '15px';

            var label = document.createElement('label');
            label.textContent = field.label + ':';
            label.style.display = 'block';
            label.style.marginBottom = '5px';
            label.style.fontWeight = 'bold';
            div.appendChild(label);

            if (field.type === 'textarea') {
                var textarea = document.createElement('textarea');
                textarea.id = 'field_' + field.name;
                textarea.placeholder = field.placeholder || '';
                textarea.value = field.default || '';
                textarea.style.width = '100%';
                textarea.style.padding = '8px';
                textarea.style.boxSizing = 'border-box';
                textarea.style.minHeight = '80px';
                textarea.style.resize = 'vertical';
                textarea.style.fontFamily = 'inherit';

                div.appendChild(textarea);
            } else if (field.type === 'select') {
                var select = document.createElement('select');
                select.id = 'field_' + field.name;
                select.style.width = '100%';
                select.style.padding = '8px';
                select.style.boxSizing = 'border-box';

                field.options.forEach(function (option) {
                    var optionElement = document.createElement('option');
                    optionElement.value = option.value;
                    optionElement.textContent = option.label;
                    select.appendChild(optionElement);
                });

                div.appendChild(select);
            } else {
                var input = document.createElement('input');
                input.type = field.type;
                input.id = 'field_' + field.name;
                input.placeholder = field.placeholder || '';
                input.value = field.default || '';
                input.style.width = '100%';
                input.style.padding = '8px';
                input.style.boxSizing = 'border-box';

                div.appendChild(input);
            }

            container.appendChild(div);
        });
    }

    function getFieldsForType(type) {
        var fields = {
            'info-box': [
                { name: 'title', label: 'Title', type: 'text', placeholder: 'Information Title', default: 'Important Information' },
                { name: 'content', label: 'Content', type: 'textarea', placeholder: 'Enter information content...', default: 'This is important information that users should know.' },
                {
                    name: 'icon', label: 'Icon', type: 'select', options: [
                        { value: 'info', label: 'Information' },
                        { value: 'warning', label: 'Warning' },
                        { value: 'success', label: 'Success' },
                        { value: 'error', label: 'Error' }
                    ], default: 'info'
                }
            ],
            'cta': [
                { name: 'title', label: 'Title', type: 'text', placeholder: 'Call to Action Title', default: 'Get Started Today' },
                { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Enter description...', default: 'Join thousands of satisfied customers and start your journey today.' },
                { name: 'buttonText', label: 'Button Text', type: 'text', placeholder: 'Click Here', default: 'Sign Up Now' },
                { name: 'buttonUrl', label: 'Button URL', type: 'url', placeholder: 'https://example.com' }
            ],
            'testimonial': [
                { name: 'quote', label: 'Quote', type: 'textarea', placeholder: 'Enter testimonial quote...', default: 'This product has completely transformed how we work. Highly recommended!' },
                { name: 'author', label: 'Author Name', type: 'text', placeholder: 'John Doe', default: 'Jane Smith' },
                { name: 'position', label: 'Position/Company', type: 'text', placeholder: 'CEO, Company Name', default: 'Marketing Director' },
                {
                    name: 'rating', label: 'Rating', type: 'select', options: [
                        { value: '5', label: '5 Stars' },
                        { value: '4', label: '4 Stars' },
                        { value: '3', label: '3 Stars' },
                        { value: '2', label: '2 Stars' },
                        { value: '1', label: '1 Star' }
                    ], default: '5'
                }
            ],
            'pricing': [
                { name: 'planName', label: 'Plan Name', type: 'text', placeholder: 'Basic Plan', default: 'Pro Plan' },
                { name: 'price', label: 'Price', type: 'text', placeholder: '$29/month', default: '$99/month' },
                { name: 'features', label: 'Features', type: 'textarea', placeholder: 'Feature 1\nFeature 2\nFeature 3', default: 'Unlimited projects\n24/7 support\nAdvanced analytics\nCustom integrations' },
                { name: 'buttonText', label: 'Button Text', type: 'text', placeholder: 'Choose Plan', default: 'Get Started' },
                { name: 'buttonUrl', label: 'Button URL', type: 'url', placeholder: 'https://example.com/pricing' }
            ],
            'custom': [
                { name: 'html', label: 'Custom HTML', type: 'textarea', placeholder: 'Enter custom HTML content...', default: '<div class="custom-content">\n  <h3>Custom Widget</h3>\n  <p>This is a custom widget with HTML content.</p>\n</div>' }
            ]
        };

        return fields[type] || [];
    }

    function updatePreview(dialog) {
        var type = dialog.getValueOf('tab1', 'widgetType');
        var style = dialog.getValueOf('tab1', 'widgetStyle');
        var alignment = dialog.getValueOf('tab1', 'widgetAlignment');
        var preview = document.getElementById('widget-preview');

        if (!type) {
            preview.innerHTML = '<em>Select a widget type to see preview</em>';
            return;
        }

        var widgetData = collectWidgetData(dialog, type);
        var previewHtml = generatePreviewHtml(type, style, alignment, widgetData);
        preview.innerHTML = previewHtml;
    }

    function collectWidgetData(dialog, type) {
        var fields = getFieldsForType(type);
        var data = {};

        fields.forEach(function (field) {
            var element = document.getElementById('field_' + field.name);
            if (element) {
                data[field.name] = element.value;
            }
        });

        return data;
    }

    function generatePreviewHtml(type, style, alignment, data) {
        var classes = ['custom-widget', 'widget-' + type];
        if (style && style !== 'default') {
            classes.push('widget-' + style);
        }
        if (alignment && alignment !== 'left') {
            classes.push('widget-' + alignment);
        }

        var html = '<div class="' + classes.join(' ') + '" style="border: 2px dashed #ccc; padding: 15px; margin: 10px 0;">';

        switch (type) {
            case 'info-box':
                html += '<h4>' + (data.title || 'Title') + '</h4>';
                html += '<p>' + (data.content || 'Content') + '</p>';
                break;
            case 'cta':
                html += '<h3>' + (data.title || 'Title') + '</h3>';
                html += '<p>' + (data.description || 'Description') + '</p>';
                html += '<button style="background: #007cba; color: white; padding: 10px 20px; border: none; border-radius: 4px;">' + (data.buttonText || 'Button') + '</button>';
                break;
            case 'testimonial':
                html += '<blockquote style="font-style: italic; margin: 0 0 10px 0;">"' + (data.quote || 'Quote') + '"</blockquote>';
                html += '<p><strong>' + (data.author || 'Author') + '</strong><br><small>' + (data.position || 'Position') + '</small></p>';
                break;
            case 'pricing':
                html += '<h3>' + (data.planName || 'Plan') + '</h3>';
                html += '<h2 style="color: #007cba;">' + (data.price || '$0') + '</h2>';
                html += '<ul style="list-style: none; padding: 0;">';
                var features = (data.features || '').split('\n');
                features.forEach(function (feature) {
                    if (feature.trim()) {
                        html += '<li style="padding: 5px 0;">✓ ' + feature.trim() + '</li>';
                    }
                });
                html += '</ul>';
                html += '<button style="background: #007cba; color: white; padding: 10px 20px; border: none; border-radius: 4px; width: 100%;">' + (data.buttonText || 'Button') + '</button>';
                break;
            case 'custom':
                html += data.html || '<p>Custom HTML content</p>';
                break;
        }

        html += '</div>';
        return html;
    }

    function createWidgetElement(type, style, alignment, data) {
        var classes = ['custom-widget', 'widget-' + type];
        if (style && style !== 'default') {
            classes.push('widget-' + style);
        }
        if (alignment && alignment !== 'left') {
            classes.push('widget-' + alignment);
        }

        var widget = new CKEDITOR.dom.element('div');
        widget.setAttribute('class', classes.join(' '));
        widget.setAttribute('data-widget', type);

        var content = widget.getChild(0) || new CKEDITOR.dom.element('div');
        content.setAttribute('class', 'widget-content');

        var contentHtml = generateWidgetContent(type, data);
        content.setHtml(contentHtml);

        if (!widget.getChild(0)) {
            widget.append(content);
        }

        return widget;
    }

    function generateWidgetContent(type, data) {
        var html = '';

        switch (type) {
            case 'info-box':
                html += '<h4>' + (data.title || 'Title') + '</h4>';
                html += '<p>' + (data.content || 'Content') + '</p>';
                break;
            case 'cta':
                html += '<h3>' + (data.title || 'Title') + '</h3>';
                html += '<p>' + (data.description || 'Description') + '</p>';
                if (data.buttonText && data.buttonUrl) {
                    html += '<a href="' + data.buttonUrl + '" class="cta-button">' + data.buttonText + '</a>';
                }
                break;
            case 'testimonial':
                html += '<blockquote>' + (data.quote || 'Quote') + '</blockquote>';
                html += '<cite>' + (data.author || 'Author') + ', ' + (data.position || 'Position') + '</cite>';
                break;
            case 'pricing':
                html += '<h3>' + (data.planName || 'Plan') + '</h3>';
                html += '<div class="price">' + (data.price || '$0') + '</div>';
                html += '<ul class="features">';
                var features = (data.features || '').split('\n');
                features.forEach(function (feature) {
                    if (feature.trim()) {
                        html += '<li>' + feature.trim() + '</li>';
                    }
                });
                html += '</ul>';
                if (data.buttonText && data.buttonUrl) {
                    html += '<a href="' + data.buttonUrl + '" class="pricing-button">' + data.buttonText + '</a>';
                }
                break;
            case 'custom':
                html = data.html || '<p>Custom HTML content</p>';
                break;
        }

        return html;
    }
}); 