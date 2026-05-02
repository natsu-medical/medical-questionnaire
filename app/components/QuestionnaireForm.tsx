'use client'

import { useActionState, useState } from 'react'
import { submitQuestionnaire } from '@/app/actions'

type State = { error?: string } | null

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      {pending ? '送信中...' : '問診票を送信する'}
    </button>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-lg font-bold text-gray-800 border-b-2 border-blue-200 pb-2 mb-4 mt-8">
      {children}
    </h2>
  )
}

function Field({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
      {children}
    </div>
  )
}

const inputClass =
  'border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent'

const textareaClass =
  'border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent resize-y min-h-[80px]'

async function formAction(_prev: State, formData: FormData): Promise<State> {
  try {
    await submitQuestionnaire(formData)
    return null
  } catch (e) {
    return { error: e instanceof Error ? e.message : '送信に失敗しました' }
  }
}

export default function QuestionnaireForm() {
  const [state, action, pending] = useActionState(formAction, null)

  const [hasMedicalHistory, setHasMedicalHistory] = useState(false)
  const [hasAllergies, setHasAllergies] = useState(false)
  const [isTakingMedication, setIsTakingMedication] = useState(false)

  return (
    <form action={action} className="space-y-2">
      {state?.error && (
        <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-md text-sm">
          エラー: {state.error}
        </div>
      )}

      {/* 基本情報 */}
      <SectionTitle>基本情報</SectionTitle>
      <div className="grid grid-cols-2 gap-4">
        <Field label="姓" required>
          <input className={inputClass} type="text" name="last_name" required />
        </Field>
        <Field label="名" required>
          <input className={inputClass} type="text" name="first_name" required />
        </Field>
        <Field label="姓（フリガナ）" required>
          <input className={inputClass} type="text" name="last_name_kana" required />
        </Field>
        <Field label="名（フリガナ）" required>
          <input className={inputClass} type="text" name="first_name_kana" required />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field label="生年月日" required>
          <input className={inputClass} type="date" name="date_of_birth" required />
        </Field>
        <Field label="性別" required>
          <select className={inputClass} name="gender" required defaultValue="">
            <option value="" disabled>選択してください</option>
            <option value="male">男性</option>
            <option value="female">女性</option>
            <option value="other">その他</option>
            <option value="prefer_not_to_say">回答しない</option>
          </select>
        </Field>
      </div>

      <Field label="電話番号" required>
        <input className={inputClass} type="tel" name="phone" required placeholder="090-0000-0000" />
      </Field>
      <Field label="メールアドレス">
        <input className={inputClass} type="email" name="email" placeholder="example@email.com" />
      </Field>
      <Field label="住所">
        <input className={inputClass} type="text" name="address" placeholder="東京都千代田区..." />
      </Field>

      {/* 来院理由 */}
      <SectionTitle>来院理由・症状</SectionTitle>
      <Field label="主訴（来院の主な理由）" required>
        <textarea
          className={textareaClass}
          name="chief_complaint"
          required
          placeholder="例：3日前から腰痛"
        />
      </Field>
      <Field label="その他の症状">
        <input
          className={inputClass}
          type="text"
          name="symptom_duration"
          placeholder="例：慢性的な肩こり"
        />
      </Field>

      {/* 既往歴 */}
      <SectionTitle>既往歴・アレルギー</SectionTitle>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <input
            type="hidden"
            name="has_medical_history"
            value={hasMedicalHistory ? 'true' : 'false'}
          />
          <button
            type="button"
            role="checkbox"
            aria-checked={hasMedicalHistory}
            onClick={() => setHasMedicalHistory((v) => !v)}
            className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
              hasMedicalHistory
                ? 'bg-blue-600 border-blue-600'
                : 'border-gray-300 bg-white'
            }`}
          >
            {hasMedicalHistory && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
          <span className="text-sm text-gray-700">既往歴（これまでに経験された病気、整形外科的な怪我、手術歴など）</span>
        </div>
        {hasMedicalHistory && (
          <Field label="既往歴の詳細">
            <textarea
              className={textareaClass}
              name="medical_history"
              placeholder="例：高血圧（2020年〜）、糖尿病（2018年〜）"
            />
          </Field>
        )}

        <div className="flex items-center gap-3">
          <input
            type="hidden"
            name="has_allergies"
            value={hasAllergies ? 'true' : 'false'}
          />
          <button
            type="button"
            role="checkbox"
            aria-checked={hasAllergies}
            onClick={() => setHasAllergies((v) => !v)}
            className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
              hasAllergies
                ? 'bg-blue-600 border-blue-600'
                : 'border-gray-300 bg-white'
            }`}
          >
            {hasAllergies && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
          <span className="text-sm text-gray-700">アレルギーがある（食物・薬物・その他）</span>
        </div>
        {hasAllergies && (
          <Field label="アレルギーの詳細">
            <textarea
              className={textareaClass}
              name="allergies"
              placeholder="例：ペニシリン（薬）、そば（食物）、花粉（環境）"
            />
          </Field>
        )}
      </div>

      {/* 服薬情報 */}
      <SectionTitle>服薬情報</SectionTitle>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <input
            type="hidden"
            name="is_taking_medication"
            value={isTakingMedication ? 'true' : 'false'}
          />
          <button
            type="button"
            role="checkbox"
            aria-checked={isTakingMedication}
            onClick={() => setIsTakingMedication((v) => !v)}
            className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
              isTakingMedication
                ? 'bg-blue-600 border-blue-600'
                : 'border-gray-300 bg-white'
            }`}
          >
            {isTakingMedication && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
          <span className="text-sm text-gray-700">現在服用中の薬がある</span>
        </div>
        {isTakingMedication && (
          <Field label="服用中の薬の詳細">
            <textarea
              className={textareaClass}
              name="medications"
              placeholder="例：アムロジピン 5mg（降圧剤）、メトホルミン 500mg（糖尿病治療薬）"
            />
          </Field>
        )}
      </div>

      {/* 生活習慣 */}
      <SectionTitle>生活習慣</SectionTitle>
      <div className="grid grid-cols-2 gap-4">
        <Field label="喫煙" required>
          <select className={inputClass} name="smoking" required defaultValue="never">
            <option value="never">吸わない</option>
            <option value="former">以前吸っていた</option>
            <option value="current">現在も吸っている</option>
          </select>
        </Field>
        <Field label="飲酒" required>
          <select className={inputClass} name="alcohol" required defaultValue="none">
            <option value="none">飲まない</option>
            <option value="occasional">たまに飲む</option>
            <option value="moderate">週に数回飲む</option>
            <option value="heavy">毎日飲む</option>
          </select>
        </Field>
      </div>

      {/* 鍼灸施術への同意 (注意事項を確認し、同意いただける場合はチェックをお願いします) */}
      <SectionTitle>鍼灸施術への同意</SectionTitle>
      <div className="flex items-center gap-2 py-4">
<input
type="checkbox"
id="consent"
name="consent"
required
className="h-5 w-5"
/>
<label htmlFor="consent" className="text-sm">
注意事項を確認し、鍼灸施術を受けることに同意します
</label>
</div>


      <div className="pt-6">
        <SubmitButton pending={pending} />
      </div>
    </form>
  )
}
