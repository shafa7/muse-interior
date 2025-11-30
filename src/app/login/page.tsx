// /src/app/login/page.tsx
import MainLayout from '@/components/layouts/MainLayout';
import LoginForm from '@/components/forms/LoginForm';

const LoginPage = () => {
  return (
    <MainLayout>
      <div className="flex items-center justify-center min-h-[calc(100vh-200px)] py-12">
        <LoginForm />
      </div>
    </MainLayout>
  );
};

export default LoginPage;