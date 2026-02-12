export default function Favorites() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">NewsApp</h1>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Избранные новости
          </h1>
          <p className="text-gray-600">
            Сохраненные вами статьи
          </p>
        </div>
        <div className="text-center py-12">
          <p className="text-gray-500">У вас пока нет избранных новостей</p>
        </div>
      </main>
    </div>
  );
}