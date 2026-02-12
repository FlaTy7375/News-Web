export default function Home() {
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
            Последние новости
          </h1>
          <p className="text-gray-600">
            Актуальные новости со всего мира
          </p>
        </div>
        <div className="text-center py-12">
          <p className="text-gray-500">Проект готов! FSD структура создана.</p>
          <p className="text-sm text-gray-400 mt-2">
            Настройте API ключ в .env.local для работы с новостями
          </p>
        </div>
      </main>
    </div>
  );
}