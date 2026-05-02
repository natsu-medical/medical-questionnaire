'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function submitQuestionnaire(formData: FormData) {
  const supabase = await createClient()

  const has_medical_history = formData.get('has_medical_history') === 'true'
  const has_allergies = formData.get('has_allergies') === 'true'
  const is_taking_medication = formData.get('is_taking_medication') === 'true'

  const { error } = await supabase.from('questionnaires').insert({
    last_name: String(formData.get('last_name') ?? ''),
    first_name: String(formData.get('first_name') ?? ''),
    last_name_kana: String(formData.get('last_name_kana') ?? ''),
    first_name_kana: String(formData.get('first_name_kana') ?? ''),
    date_of_birth: String(formData.get('date_of_birth') ?? ''),
    gender: String(formData.get('gender') ?? '') as 'male' | 'female' | 'other' | 'prefer_not_to_say',
    phone: String(formData.get('phone') ?? ''),
    email: String(formData.get('email') ?? '') || null,
    address: String(formData.get('address') ?? '') || null,
    chief_complaint: String(formData.get('chief_complaint') ?? ''),
    symptom_duration: String(formData.get('symptom_duration') ?? '') || null,
    has_medical_history,
    medical_history: has_medical_history ? String(formData.get('medical_history') ?? '') || null : null,
    has_allergies,
    allergies: has_allergies ? String(formData.get('allergies') ?? '') || null : null,
    is_taking_medication,
    medications: is_taking_medication ? String(formData.get('medications') ?? '') || null : null,
    smoking: String(formData.get('smoking') ?? 'never') as 'never' | 'former' | 'current',
    alcohol: String(formData.get('alcohol') ?? 'none') as 'none' | 'occasional' | 'moderate' | 'heavy',
    emergency_contact_name: String(formData.get('emergency_contact_name') ?? '') || null,
    emergency_contact_phone: String(formData.get('emergency_contact_phone') ?? '') || null,
    emergency_contact_relation: String(formData.get('emergency_contact_relation') ?? '') || null,
  })

  if (error) {
    throw new Error(error.message)
  }

  redirect('/thank-you')
}
