/**
 * Custom Button Dialog
 * Allows users to create custom styled buttons
 */

CKEDITOR.dialog.add('customButtonDialog', function (editor) {
    return {
        title: 'Insert Custom Button',
        minWidth: 400,
        minHeight: 200,
        contents: [{
            id: 'tab1',
            elements: [{
                type: 'text',
                id: 'buttonText',
                label: 'Button Text',
                validate: CKEDITOR.dialog.validate.notEmpty('Button text is required.'),
                setup: function (element) {
                    if (element) {
                        this.setValue(element.getText());
                    }
                },
                commit: function (element) {
                    element.setText(this.getValue());
                }
            }, {
                type: 'text',
                id: 'buttonUrl',
                label: 'Button URL (optional)',
                setup: function (element) {
                    if (element) {
                        var link = element.getParent();
                        if (link && link.getName() === 'a') {
                            this.setValue(link.getAttribute('href'));
                        }
                    }
                },
                commit: function (element) {
                    var url = this.getValue();
                    if (url) {
                        var link = new CKEDITOR.dom.element('a');
                        link.setAttribute('href', url);
                        link.append(element);
                        element = link;
                    }
                }
            }, {
                type: 'select',
                id: 'buttonStyle',
                label: 'Button Style',
                items: [
                    ['Primary', 'btn-primary'],
                    ['Secondary', 'btn-secondary'],
                    ['Success', 'btn-success'],
                    ['Danger', 'btn-danger'],
                    ['Warning', 'btn-warning'],
                    ['Info', 'btn-info']
                ],
                setup: function (element) {
                    if (element) {
                        var classes = element.getAttribute('class') || '';
                        for (var i = 0; i < this.items.length; i++) {
                            if (classes.indexOf(this.items[i][1]) !== -1) {
                                this.setValue(this.items[i][1]);
                                break;
                            }
                        }
                    }
                },
                commit: function (element) {
                    var currentClass = element.getAttribute('class') || '';
                    var newClass = this.getValue();

                    // Remove existing button classes
                    currentClass = currentClass.replace(/\bbtn-\w+\b/g, '');
                    currentClass = currentClass.replace(/\bbtn\b/g, '');

                    // Add new classes
                    currentClass = 'btn ' + newClass + ' ' + currentClass;
                    element.setAttribute('class', currentClass.trim());
                }
            }, {
                type: 'select',
                id: 'buttonSize',
                label: 'Button Size',
                items: [
                    ['Default', ''],
                    ['Small', 'btn-sm'],
                    ['Large', 'btn-lg']
                ],
                setup: function (element) {
                    if (element) {
                        var classes = element.getAttribute('class') || '';
                        for (var i = 0; i < this.items.length; i++) {
                            if (classes.indexOf(this.items[i][1]) !== -1) {
                                this.setValue(this.items[i][1]);
                                break;
                            }
                        }
                    }
                },
                commit: function (element) {
                    var currentClass = element.getAttribute('class') || '';
                    var newSize = this.getValue();

                    // Remove existing size classes
                    currentClass = currentClass.replace(/\bbtn-(sm|lg)\b/g, '');

                    // Add new size class
                    if (newSize) {
                        currentClass += ' ' + newSize;
                    }
                    element.setAttribute('class', currentClass.trim());
                }
            }]
        }],

        onShow: function () {
            var selection = editor.getSelection();
            var element = selection.getStartElement();

            if (element && element.getName() === 'button') {
                this.insertMode = false;
                this.element = element;
            } else {
                this.insertMode = true;
                this.element = new CKEDITOR.dom.element('button');
            }

            this.setupContent(this.element);
        },

        onOk: function () {
            var dialog = this;
            var element = this.element;

            this.commitContent(element);

            if (this.insertMode) {
                editor.insertElement(element);
            } else {
                element = element.getParent();
                if (element && element.getName() === 'a') {
                    editor.insertElement(element);
                } else {
                    editor.insertElement(this.element);
                }
            }
        }
    };
}); 