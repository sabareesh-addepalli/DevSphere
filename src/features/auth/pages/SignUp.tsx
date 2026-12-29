import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import AuthLayout from "../components/AuthLayout";
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import { Link } from "react-router";
import SignUpImage from '../../../assets/signUp.svg';
import { signUpUser } from '../../../services/auth.service';

interface SignUpFormValues {
    fullname: string;
    email: string;
    password: string;
    confirmPassword?: string;
}

const SignUp: React.FC = () => {
    const SignupSchema = Yup.object().shape({
        fullname: Yup.string().required('Fullname is required'),
        email: Yup.string().email('Email is invalid').required('Email is required'),
        password: Yup.string().required('Password is required'),
        confirmPassword: Yup.string().required('Confirm Password is required')
    });
    const signUp = async (userData: SignUpFormValues) => {
        try {
            const data = userData
            delete data.confirmPassword
            const response = await signUpUser(data);
            console.log('User signed up successfully:', response);
        }
        catch (error: any) {
            console.error('Error signing up user:', error);
            throw error;
        }
    };
    return (
        <AuthLayout image={SignUpImage}>
            <h1 className="text-3xl text-text-primary font-bold mb-15">Create your account</h1>
            <h3 className="text-lg text-text-secondary mb-30">Sign up to continue learning and collaborating.</h3>
            <Formik<SignUpFormValues>
                initialValues={{ fullname: '', email: '', password: '', confirmPassword: '' }}
                validationSchema={SignupSchema}
                validateOnChange={true}
                onSubmit={(values) => {
                    console.log(values);
                    signUp(values);
                }}
            >
                {({ values, errors, touched, handleChange }) => (
                    <Form className="space-y-4 w-full">
                        <Input value={values.fullname} onChange={handleChange} name="fullname" label="Full name" placeholder="Enter your fullname" error={touched.fullname && errors.fullname ? errors.fullname : undefined} />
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
