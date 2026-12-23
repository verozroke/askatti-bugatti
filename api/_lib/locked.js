// The owner's pages answer only on addresses that Vercel itself keeps behind a sign-in to the owner's
// account (Settings > Deployment Protection, "Standard Protection"). Never add the public address here,
// and don't switch that protection off: it is the lock.
const LOCKED = [
    'verozroke-verozrokes-projects.vercel.app',
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
].filter(host => host && host !== 'verozroke.vercel.app')

export const locked = (request) => LOCKED.includes(new URL(request.url).host)
