import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="text-6xl font-bold text-gray-900">404</h1>
      <p className="mt-4 text-lg text-gray-600">
        Oops — this page doesn't exist or has moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-xl bg-[#4D64FF] px-6 py-3 text-white"
      >
        Go back home
      </Link>
    </section>
  )
}

export default NotFound