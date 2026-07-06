export default function VerifyEmailPage() {
  return (
    <div className="flex justify-center items-center min-h-screen p-4 bg-zinc-50">
      <div className="max-w-md bg-white p-8 rounded-xl shadow-lg text-center">
        <h1 className="text-2xl font-bold mb-4">Check your email</h1>
        <p className="text-zinc-600">
          We've sent you a confirmation link. Please click the link in your email to verify your account before you can log in.
        </p>
      </div>
    </div>
  )
}