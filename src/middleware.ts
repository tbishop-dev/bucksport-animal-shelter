import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

// 1. Define the secret door. This tells Clerk to lock down ANY route that starts with /admin
const isProtectedRoute = createRouteMatcher(['/admin(.*)'])

export default clerkMiddleware(async (auth, req) => {
  // 2. If the user tries to hit a protected route, the bouncer stops them
  if (isProtectedRoute(req)) {
    await auth.protect()
  }
})

// 3. Standard Next.js config so the bouncer doesn't block basic images and styling
export const config = {
  matcher: [
    // Skip Next.js internals and all static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}