import { createClient } from '@/lib/supabase/server'
import type { QuestionnaireRow } from '@/lib/types'

type Questionnaire = QuestionnaireRow

const genderLabel: Record<string, string> = {
  male: '男性',
  female: '女性',
  other: 'その他',
  prefer_not_to_say: '回答なし',
}

const smokingLabel: Record<string, string> = {
  never: '吸わない',
  former: '以前吸っていた',
  current: '現在も吸っている',
}

const alcoholLabel: Record<string, string> = {
  none: '飲まない',
  occasional: 'たまに',
  moderate: '週に数回',
  heavy: '毎日',
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('ja-JP')
}

function Row({ label, value }: { label: string; value: string | null | boolean }) {
  if (value === null || value === undefined || value === '') return null
  return (
    <div className="grid grid-cols-3 gap-2 py-1 text-sm border-b border-gray-100 last:border-0">
      <dt className="text-gray-500 font-medium">{label}</dt>
      <dd className="col-span-2 text-gray-800">
        {typeof value === 'boolean' ? (value ? 'あり' : 'なし') : value}
      </dd>
    </div>
  )
}

function QuestionnaireCard({ q }: { q: Questionnaire }) {
  const submittedAt = new Date(q.created_at).toLocaleString('ja-JP')
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            {q.last_name} {q.first_name}
            <span className="ml-2 text-sm font-normal text-gray-500">
              （{q.last_name_kana} {q.first_name_kana}）
            </span>
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">提出日時: {submittedAt}</p>
        </div>
        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full border border-blue-200">
          {genderLabel[q.gender] ?? q.gender}
        </span>
      </div>

      <dl className="space-y-0.5">
        <Row label="生年月日" value={formatDate(q.date_of_birth)} />
        <Row label="電話番号" value={q.phone} />
        <Row label="メール" value={q.email} />
        <Row label="住所" value={q.address} />
        <Row label="主訴" value={q.chief_complaint} />
        <Row label="症状の持続期間" value={q.symptom_duration} />
        <Row label="既往歴" value={q.has_medical_history ? (q.medical_history ?? 'あり') : 'なし'} />
        <Row label="アレルギー" value={q.has_allergies ? (q.allergies ?? 'あり') : 'なし'} />
        <Row label="服用中の薬" value={q.is_taking_medication ? (q.medications ?? 'あり') : 'なし'} />
        <Row label="喫煙" value={smokingLabel[q.smoking] ?? q.smoking} />
        <Row label="飲酒" value={alcoholLabel[q.alcohol] ?? q.alcohol} />
        {q.emergency_contact_name && (
          <Row
            label="緊急連絡先"
            value={`${q.emergency_contact_name}（${q.emergency_contact_relation ?? '-'}）${q.emergency_contact_phone ?? ''}`}
          />
        )}
      </dl>
    </div>
  )
}

export default async function AdminPage() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('questionnaires')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">問診票一覧</h1>
          {data && (
            <span className="text-sm text-gray-500">{data.length} 件</span>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm mb-4">
            データの取得に失敗しました: {error.message}
            <br />
            <span className="text-xs">※ Supabaseの認証が必要な場合があります。</span>
          </div>
        )}

        {!error && data?.length === 0 && (
          <div className="bg-white border border-gray-200 rounded-xl p-10 text-center text-gray-400">
            まだ問診票の提出はありません。
          </div>
        )}

        <div className="space-y-4">
          {data?.map((q) => (
            <QuestionnaireCard key={q.id} q={q} />
          ))}
        </div>
      </div>
    </div>
  )
}
