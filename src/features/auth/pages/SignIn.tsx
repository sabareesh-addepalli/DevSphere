import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import AuthLayout from "../components/AuthLayout";
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import CheckBox from '../../../components/common/CheckBox';
import { Link } from "react-router";
import SignInImage from '../../../assets/signIn.svg';

interface SignInFormValues {
    email: string;
    password: string;
    rememberMe: boolean;
}

const SignIn: React.FC = () => {
    const SignupSchema = Yup.object().shape({
        email: Yup.string()
            .email('Email is invalid')
            .required('Email is required'),
        password: Yup.string()
            .required('Password is required')
    });
    return (
        <AuthLayout image={SignInImage}>
            <h1 className="text-3xl text-text-primary font-bold mb-15">Welcome back!</h1>
            <h3 className="text-lg text-text-secondary mb-40">Sign in to continue learning and collaborating.</h3>
            <Formik<SignInFormValues>
                initialValues={{ email: '', password: '', rememberMe: false }}
                validationSchema={SignupSchema}
                validateOnChange={true}
                onSubmit={(values) => {
                    console.log(values);
                }
                }
            >
                {({ values, errors, touched, handleChange }) => (
                    <Form className="space-y-4 w-full">
                        <Input value={values.email} onChange={handleChange} name="email" label="Email" placeholder="Enter your email" error={touched.email ? errors.email : undefined} />
                        <Input value={values.password} onChange={handleChange} name="password" label="Password" placeholder="Enter your password" error={touched.password ? errors.password : undefined} />
                        <div className='flex flex-row justify-between'>
                            <CheckBox
                                label="Remember me"
                                checked={values.rememberMe}
                                name="rememberMe"
                                onChange={handleChange}
                            />
                            <a href="#" className="text-text-primary text-sm hover:underline hover:text-brand-700">Forgot password?</a>
                        </div>
                        <Button type="submit" className='mt-15' label='SignIn' />
                        <div className='flex flex-row justify-center mt-15'>
                            <div>Not Registered? <Link to="/signup" className="text-brand-700 text-sm hover:underline font-bold">Create an account</Link></div>
                        </div>
                    </Form>
                )}
            </Formik>
        </AuthLayout>
    );
}

export default SignIn;
