/**
 * CKEditor 4 Custom Plugin
 * Demonstrates custom buttons, dialogs, widgets, and shortcode functionality
 */

(function () {
    'use strict';

    // Register the plugin
    CKEDITOR.plugins.add('customPlugin', {
        requires: 'dialog,widget',
        icons: 'customButton,customWidget,shortcodeButton',

        init: function (editor) {
            // Add custom button
            editor.addCommand('customButton', new CKEDITOR.dialogCommand('customButtonDialog'));
            editor.ui.addButton('CustomButton', {
                label: 'Custom Button',
                command: 'customButton',
                toolbar: 'insert'
            });

            // Add shortcode button
            editor.addCommand('shortcodeButton', new CKEDITOR.dialogCommand('shortcodeDialog'));
            editor.ui.addButton('ShortcodeButton', {
                label: 'Insert Shortcode',
                command: 'shortcodeButton',
                toolbar: 'insert'
            });

            // Add custom widget
            editor.addCommand('customWidget', new CKEDITOR.dialogCommand('customWidgetDialog'));
            editor.ui.addButton('CustomWidget', {
                label: 'Custom Widget',
                command: 'customWidget',
                toolbar: 'insert'
            });

            // Register dialogs
            CKEDITOR.dialog.add('customButtonDialog', this.path + 'dialogs/customButton.js');
            CKEDITOR.dialog.add('shortcodeDialog', this.path + 'dialogs/shortcode.js');
            CKEDITOR.dialog.add('customWidgetDialog', this.path + 'dialogs/customWidget.js');

            // Register widget
            editor.widgets.add('customWidget', {
                template: '<div class="custom-widget" data-widget="customWidget"><div class="widget-content"></div></div>',
                allowedContent: 'div(!custom-widget)',
                requiredContent: 'div(custom-widget)',
                upcast: function (element) {
                    return element.name === 'div' && element.hasClass('custom-widget');
                },
                init: function () {
                    this.setData('content', this.element.getText());
                },
                data: function () {
                    this.element.getChild(0).setText(this.data.content);
                }
            });

            // Add custom formatting
            editor.addCommand('customFormat', {
                exec: function (editor) {
                    var selection = editor.getSelection();
                    var element = selection.getStartElement();

                    if (element && element.getName() === 'span' && element.hasClass('custom-format')) {
                        element.removeClass('custom-format');
                        if (!element.getAttribute('class')) {
                            element.removeAttribute('class');
                        }
                    } else {
                        var range = selection.getRanges()[0];
                        var span = new CKEDITOR.dom.element('span');
                        span.addClass('custom-format');
                        range.surroundContents(span);
                    }
                }
            });

            editor.ui.addButton('CustomFormat', {
                label: 'Custom Format',
                command: 'customFormat',
                toolbar: 'styles'
            });

            // Add file upload functionality
            editor.addCommand('uploadFile', {
                exec: function (editor) {
                    var input = document.createElement('input');
                    input.type = 'file';
                    input.accept = 'image/*,.pdf,.doc,.docx';
                    input.onchange = function (e) {
                        var file = e.target.files[0];
                        if (file) {
                            // Simulate file upload
                            var reader = new FileReader();
                            reader.onload = function (e) {
                                if (file.type.startsWith('image/')) {
                                    editor.insertHtml('<img src="' + e.target.result + '" alt="' + file.name + '" style="max-width: 100%; height: auto;" />');
                                } else {
                                    editor.insertHtml('<p><a href="' + e.target.result + '" target="_blank">' + file.name + '</a></p>');
                                }
                            };
                            reader.readAsDataURL(file);
                        }
                    };
                    input.click();
                }
            });

            editor.ui.addButton('UploadFile', {
                label: 'Upload File',
                command: 'uploadFile',
                toolbar: 'insert'
            });

            // Add shortcode processing
            editor.dataProcessor.htmlFilter.addRules({
                elements: {
                    'span': function (element) {
                        if (element.attributes['data-shortcode']) {
                            var shortcode = element.attributes['data-shortcode'];
                            element.replaceWith(new CKEDITOR.dom.text('[' + shortcode + ']'));
                        }
                    }
                }
            });

            editor.dataProcessor.dataFilter.addRules({
                text: function (text, node) {
                    // Convert shortcodes to spans for editing
                    var shortcodeRegex = /\[([^\]]+)\]/g;
                    var match;
                    var fragments = [];
                    var lastIndex = 0;

                    while ((match = shortcodeRegex.exec(text)) !== null) {
                        if (match.index > lastIndex) {
                            fragments.push(text.substring(lastIndex, match.index));
                        }

                        var span = new CKEDITOR.dom.element('span');
                        span.setAttribute('data-shortcode', match[1]);
                        span.setText('[' + match[1] + ']');
                        fragments.push(span);

                        lastIndex = match.index + match[0].length;
                    }

                    if (lastIndex < text.length) {
                        fragments.push(text.substring(lastIndex));
                    }

                    if (fragments.length > 1) {
                        var parent = node.getParent();
                        var index = parent.getChildIndex(node);

                        for (var i = 0; i < fragments.length; i++) {
                            if (typeof fragments[i] === 'string') {
                                parent.append(new CKEDITOR.dom.text(fragments[i]), index + i);
                            } else {
                                parent.append(fragments[i], index + i);
                            }
                        }

                        node.remove();
                        return false;
                    }
                }
            });
        }
    });

})(); 