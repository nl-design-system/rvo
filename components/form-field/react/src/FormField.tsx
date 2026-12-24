/**
 * @license CC0-1.0
 * Copyright (c) 2021 Community for NL Design System
 */
import React, { PropsWithChildren } from 'react';
import parseContentMarkup from '../../../utils/parseContentMarkup';
import { ExpandableContent } from '@nl-rvo/react-expandable-content';
import { Feedback } from '@nl-rvo/react-form-feedback';
import '@nl-rvo/css-form-field/form-field.css';
import { IFieldProps } from './FormField.types';
import clsx from 'clsx';
import { TextInput, ITextInputProps } from '@nl-rvo/react-form-text-input';
import { Checkbox, ICheckboxProps } from '@nl-rvo/react-form-checkbox';
import { CheckboxGroup, ICheckboxGroupProps } from '@nl-rvo/react-form-checkbox-group';
import { FileInput, IFileInputProps } from '@nl-rvo/react-form-file-input';
import { RadioButton, IRadioButtonProps } from '@nl-rvo/react-form-radio-button';
import { RadioButtonGroup, IRadioButtonGroupProps } from '@nl-rvo/react-form-radio-button-group';
import { Select, ISelectProps } from '@nl-rvo/react-form-select';
import { Textarea, ITextareaProps } from '@nl-rvo/react-form-textarea';

interface FormFieldInputField {
  Text: React.FC<ITextInputProps>;
  Date: React.FC<ITextInputProps>;
  Checkbox: React.FC<ICheckboxProps>;
  CheckboxGroup: React.FC<ICheckboxGroupProps>;
  FileInput: React.FC<IFileInputProps>;
  RadioButton: React.FC<IRadioButtonProps>;
  RadioButtonGroup: React.FC<IRadioButtonGroupProps>;
  Select: React.FC<ISelectProps>;
  TextArea: React.FC<ITextareaProps>;
}

const FormField: React.FC<PropsWithChildren<IFieldProps>> & FormFieldInputField = ({
  id,
  label,
  labelSize,
  labelType,
  helperText,
  helperTextId,
  warningText,
  errorText,
  children,
  className,
  expandableHelperText,
  ...rootElementProps
}) => {
  const child = React.Children.only(children);
  const labelId = `${id}-label`;

  // Screen readers announce the helper text and feedback together with the field.
  const descriptionId = helperText || expandableHelperText ? (helperTextId ?? (id && `${id}-description`)) : undefined;
  const errorId = errorText && id ? `${id}-error` : undefined;
  const warningId = warningText && id ? `${id}-warning` : undefined;
  const childDescribedBy = (child.props as { 'aria-describedby'?: string })['aria-describedby'];
  const describedBy = [childDescribedBy, descriptionId, errorId, warningId].filter(Boolean).join(' ') || undefined;

  // A group of checkboxes or radio buttons has no single control for the label, so the group gets the name.
  // A single control is already named by the label through for and id.
  const isGroup = child.type === CheckboxGroup || child.type === RadioButtonGroup;
  const groupProps = isGroup ? { role: 'group', 'aria-labelledby': labelId, 'aria-describedby': describedBy } : {};
  const childWithId = React.cloneElement(child, isGroup ? { id } : { id, 'aria-describedby': describedBy });

  return (
    <div className="utrecht-form-field utrecht-form-field--text rvo-form-field" {...groupProps} {...rootElementProps}>
      <div className="rvo-form-field__label">
        <label
          className={clsx(
            'rvo-label',
            labelType && 'rvo-label--has-after-field',
            labelSize && `rvo-label--${labelSize}`,
            (labelType === 'optional' || labelType === 'required') && `rvo-label--${labelType}`,
          )}
          id={labelId}
          htmlFor={id}
        >
          {label}
        </label>
        {(helperText || expandableHelperText) && (
          <div className="utrecht-form-field-description" id={descriptionId}>
            {expandableHelperText ? (
              <ExpandableContent title={expandableHelperText.title ?? ''}>
                {parseContentMarkup(helperText)}
              </ExpandableContent>
            ) : (
              parseContentMarkup(helperText)
            )}
          </div>
        )}
        {errorText && (
          <Feedback type="foutmelding" id={errorId}>
            {errorText}
          </Feedback>
        )}
        {warningText && (
          <Feedback type="waarschuwing" id={warningId}>
            {warningText}
          </Feedback>
        )}
      </div>
      {(className && <div className={className}>{childWithId}</div>) || childWithId}
    </div>
  );
};

FormField.Text = TextInput;
FormField.Date = function FormFieldDate(params) {
  return <TextInput type="date" {...params} />;
};
FormField.Checkbox = Checkbox;
FormField.CheckboxGroup = CheckboxGroup;
FormField.FileInput = FileInput;
FormField.RadioButton = RadioButton;
FormField.RadioButtonGroup = RadioButtonGroup;
FormField.Select = Select;
FormField.TextArea = Textarea;

export { FormField };
