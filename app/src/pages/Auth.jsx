import { SignIn, SignUp } from '@clerk/clerk-react';

const AuthPageLayout = ({ children }) => (
  <div className="flex items-center justify-center py-12">
    {children}
  </div>
);

export const SignInPage = () => (
  <AuthPageLayout>
    <SignIn path="/sign-in" routing="path" signUpUrl="/sign-up" />
  </AuthPageLayout>
);

export const SignUpPage = () => (
  <AuthPageLayout>
    <SignUp path="/sign-up" routing="path" signInUrl="/sign-in" />
  </AuthPageLayout>
);