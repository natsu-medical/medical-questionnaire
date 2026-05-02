import QuestionnaireForm from '@/app/components/QuestionnaireForm'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">問診票</h1>
            <p className="mt-2 text-sm text-gray-500">
              * は必須項目です。正確にご記入ください。
            </p>
          </div>
          <QuestionnaireForm />
        </div>
      </div>
    </div>
  )
}
