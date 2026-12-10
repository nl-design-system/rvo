import React from 'react';
import { IExpandableContentProps } from '@nl-rvo/react-expandable-content';
import { ReactNode } from 'react';

export interface IFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  id?: string;
  label: string;
  labelSize?: 'sm' | 'md';
  labelType?: 'default' | 'optional' | 'required';
  helperText?: ReactNode | undefined;
  helperTextId?: string;
  warningText?: string;
  errorText?: string;
  className?: string;
  children: React.ReactElement<{ id: string }>;
  expandableHelperText?: IExpandableContentProps;
}
