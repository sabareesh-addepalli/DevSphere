import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import AuthLayout from "../components/AuthLayout";
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import { Link } from "react-router";
import SignUpImage from '../../../assets/signUp.svg';

interface SignUpFormValues {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
}

const SignUp: React.FC = () => {
    const SignupSchema = Yup.object().shape({
        fullName: Yup.string().required('Fullname is required'),
        email: Yup.string().email('Email is invalid').required('Email is required'),
        password: Yup.string().required('Password is required'),
        confirmPassword: Yup.string().required('Confirm Password is required')
    });
    return (
        <AuthLayout image={SignUpImage}>
            <h1 className="text-3xl text-text-primary font-bold mb-15">Create your account</h1>
            <h3 className="text-lg text-text-secondary mb-30">Sign up to continue learning and collaborating.</h3>
            <Formik<SignUpFormValues>
                initialValues={{ fullName: '', email: '', password: '', confirmPassword: '' }}
                validationSchema={SignupSchema}
                validateOnChange={true}
                onSubmit={(values) => {
                    console.log(values);
                }}
            >
                {({ values, errors, touched, handleChange }) => (
                    <Form className="space-y-4 w-full">
                        <Input value={values.fullName} onChange={handleChange} name="fullName" label="Full name" placeholder="Enter your fullname" error={touched.fullName && errors.fullName ? errors.fullName : undefined} />
                        <Input value={values.email} onChange={handleChange} name="email" label="Email" placeholder="Enter your email" error={touched.email && errors.email ? errors.email : undefined} />
                        <Input value={values.password} onChange={handleChange} name="password" label="Password" placeholder="Enter your password" error={touched.password && errors.password ? errors.password : undefined} />
                        <Input value={values.confirmPassword} onChange={handleChange} name="confirmPassword" label="Confirm Password" placeholder="Enter your password" error={touched.confirmPassword && errors.confirmPassword ? errors.confirmPassword : undefined} />
                        <Button type="submit" label='Create Account' />
                        <div className='flex flex-row justify-center mt-10'>
                            <div>Already SignIn User? <Link to="/" className="text-brand-700 text-sm hover:underline font-bold">SignIn Here</Link></div>
                        </div>
                    </Form>
                )}
            </Formik>
        </AuthLayout>
    );
}

export default SignUp;
