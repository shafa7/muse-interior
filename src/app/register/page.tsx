import MainLayout from '@/components/layouts/MainLayout';
import RegisterForm from '@/components/forms/RegisterForm';

const RegisterPage = () => {
  return (
    <MainLayout>
      <div className="flex items-center justify-center min-h-[calc(100vh-200px)] py-12">
        <RegisterForm />
      </div>
    </MainLayout>
  );
};

export default RegisterPage;