import * as yup from 'yup';

export const emailSchema = yup.string().email().required();
export const urlSchema = yup.string().url().required();
