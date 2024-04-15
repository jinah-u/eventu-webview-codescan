import * as yup from 'yup';

const emailSchema = yup.string().email().required();
const urlSchema = yup.string().url().required();

export { emailSchema, urlSchema };
