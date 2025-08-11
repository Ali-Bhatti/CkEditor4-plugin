/**
 * Shortcode Dialog
 * Allows users to insert and configure shortcodes
 */

CKEDITOR.dialog.add('shortcodeDialog', function (editor) {
    return {
        title: 'Insert Shortcode',
        minWidth: 500,
        minHeight: 300,
        contents: [{
            id: 'tab1',
            elements: [{
                type: 'select',
                id: 'shortcodeType',
                label: 'Shortcode Type',
                items: [
                    ['Select Type', ''],
                    ['Contact Form', 'contact_form'],
                    ['Gallery', 'gallery'],
                    ['Video', 'video'],
                    ['Quote', 'quote'],
                    ['Custom', 'custom']
                ],
                onChange: function () {
                    var dialog = this.getDialog();
                    var type = this.getValue();
                    var paramsContainer = dialog.getContentElement('tab1', 'paramsContainer');
                    var previewContainer = dialog.getContentElement('tab1', 'previewContainer');

                    // Update parameters based on type
                    updateParams(type, paramsContainer);

                    // Update preview
                    updatePreview(dialog);
                }
            }, {
                type: 'html',
                id: 'paramsContainer',
                html: '<div id="params-container"></div>'
            }, {
                type: 'html',
                id: 'previewContainer',
                html: '<div style="margin-top: 10px;"><strong>Preview:</strong><div id="shortcode-preview" style="border: 1px solid #ccc; padding: 10px; margin-top: 5px; background: #f9f9f9;"></div></div>'
            }]
        }],

        onShow: function () {
            var dialog = this;
            var typeSelect = dialog.getContentElement('tab1', 'shortcodeType');
            var paramsContainer = dialog.getContentElement('tab1', 'paramsContainer');

            // Initialize with default type
            updateParams('contact_form', paramsContainer);
            updatePreview(dialog);
        },

        onOk: function () {
            var dialog = this;
            var type = dialog.getValueOf('tab1', 'shortcodeType');
            var shortcode = generateShortcode(dialog, type);

            if (shortcode) {
                editor.insertText(shortcode);
            }
        }
    };

    function updateParams(type, paramsContainer) {
        var container = document.getElementById('params-container');
        container.innerHTML = '';

        var params = getParamsForType(type);

        params.forEach(function (param) {
            var div = document.createElement('div');
            div.style.marginBottom = '10px';

            var label = document.createElement('label');
            label.textContent = param.label + ':';
            label.style.display = 'block';
            label.style.marginBottom = '5px';
            div.appendChild(label);

            if (param.type === 'select') {
                var select = document.createElement('select');
                select.id = 'param_' + param.name;
                select.style.width = '100%';
                select.style.padding = '5px';

                param.options.forEach(function (option) {
                    var optionElement = document.createElement('option');
                    optionElement.value = option.value;
                    optionElement.textContent = option.label;
                    select.appendChild(optionElement);
                });

                div.appendChild(select);
            } else {
                var input = document.createElement('input');
                input.type = param.type;
                input.id = 'param_' + param.name;
                input.placeholder = param.placeholder || '';
                input.value = param.default || '';
                input.style.width = '100%';
                input.style.padding = '5px';
                input.style.boxSizing = 'border-box';

                if (param.type === 'number') {
                    input.min = param.min || 0;
                    input.max = param.max || 100;
                }

                div.appendChild(input);
            }

            container.appendChild(div);
        });
    }

    function getParamsForType(type) {
        var params = {
            'contact_form': [
                { name: 'title', label: 'Form Title', type: 'text', placeholder: 'Contact Us', default: 'Contact Us' },
                { name: 'email', label: 'Email Field', type: 'checkbox', default: true },
                { name: 'phone', label: 'Phone Field', type: 'checkbox', default: false },
                { name: 'message', label: 'Message Field', type: 'checkbox', default: true }
            ],
            'gallery': [
                {
                    name: 'columns', label: 'Columns', type: 'select', options: [
                        { value: '2', label: '2 Columns' },
                        { value: '3', label: '3 Columns' },
                        { value: '4', label: '4 Columns' }
                    ], default: '3'
                },
                { name: 'lightbox', label: 'Lightbox', type: 'checkbox', default: true },
                { name: 'autoplay', label: 'Autoplay', type: 'checkbox', default: false }
            ],
            'video': [
                { name: 'url', label: 'Video URL', type: 'url', placeholder: 'https://www.youtube.com/watch?v=...' },
                { name: 'width', label: 'Width', type: 'number', min: 200, max: 1200, default: 560 },
                { name: 'height', label: 'Height', type: 'number', min: 150, max: 800, default: 315 },
                { name: 'autoplay', label: 'Autoplay', type: 'checkbox', default: false }
            ],
            'quote': [
                { name: 'text', label: 'Quote Text', type: 'textarea', placeholder: 'Enter quote text...' },
                { name: 'author', label: 'Author', type: 'text', placeholder: 'Author Name' },
                {
                    name: 'style', label: 'Style', type: 'select', options: [
                        { value: 'default', label: 'Default' },
                        { value: 'large', label: 'Large' },
                        { value: 'pullquote', label: 'Pull Quote' }
                    ], default: 'default'
                }
            ],
            'custom': [
                { name: 'name', label: 'Shortcode Name', type: 'text', placeholder: 'custom_shortcode' },
                { name: 'params', label: 'Parameters', type: 'text', placeholder: 'param1=value1&param2=value2' }
            ]
        };

        return params[type] || [];
    }

    function updatePreview(dialog) {
        var type = dialog.getValueOf('tab1', 'shortcodeType');
        var preview = document.getElementById('shortcode-preview');

        if (!type) {
            preview.textContent = 'Select a shortcode type to see preview';
            return;
        }

        var shortcode = generateShortcode(dialog, type);
        preview.textContent = shortcode;
    }

    function generateShortcode(dialog, type) {
        if (!type) return '';

        var params = getParamsForType(type);
        var shortcodeParams = [];

        params.forEach(function (param) {
            var element = document.getElementById('param_' + param.name);
            if (element) {
                var value = param.type === 'checkbox' ? element.checked : element.value;

                if (value && value !== '') {
                    if (param.type === 'checkbox') {
                        if (value) {
                            shortcodeParams.push(param.name + '=true');
                        }
                    } else {
                        shortcodeParams.push(param.name + '="' + value + '"');
                    }
                }
            }
        });

        var shortcode = '[' + type;
        if (shortcodeParams.length > 0) {
            shortcode += ' ' + shortcodeParams.join(' ');
        }
        shortcode += ']';

        return shortcode;
    }
}); 