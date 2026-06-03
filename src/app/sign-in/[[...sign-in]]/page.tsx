import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
      <div className="text-center mb-8">
        <h1 className="text-[14px] font-semibold text-[#111827] mb-1">
          ENS Negotiation & Influencing Companion
        </h1>
        <SignIn />
      </div>
    </div>
  );
}
