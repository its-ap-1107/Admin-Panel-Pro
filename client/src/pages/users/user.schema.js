import * as yup from 'yup';

export const editUserSchema = yup.object().shape({
    name: yup.string().required("Full Name is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    role: yup.string().required("Role is required"),
});
