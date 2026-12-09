export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#fafafa] px-6">
      <div className="text-center">
        <h1 className="text-6xl font-semibold mb-4">404</h1>
        <p className="text-gray-600 mb-8">
          This page doesn't exist — or maybe it does and I just forgot to deploy it.
        </p>
        <a
          href={import.meta.env.BASE_URL}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}
