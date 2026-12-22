
import { SignIn } from '@clerk/nextjs'

export default function Page() {
    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-violet-50 via-white to-purple-100 p-4">
            <SignIn />
        </div>
    )
}
