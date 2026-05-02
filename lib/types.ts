export type Gender = "male" | "female" | "other" | "prefer_not_to_say";
export type Smoking = "never" | "former" | "current";
export type Alcohol = "none" | "occasional" | "moderate" | "heavy";

export type QuestionnaireRow = {
  id: string;
  created_at: string;
  last_name: string;
  first_name: string;
  last_name_kana: string;
  first_name_kana: string;
  date_of_birth: string;
  gender: Gender;
  phone: string;
  email: string | null;
  address: string | null;
  chief_complaint: string;
  symptom_duration: string | null;
  has_medical_history: boolean;
  medical_history: string | null;
  has_allergies: boolean;
  allergies: string | null;
  is_taking_medication: boolean;
  medications: string | null;
  smoking: Smoking;
  alcohol: Alcohol;
  emergency_contact_name: string | null;
  emergency_contact_phone: string | null;
  emergency_contact_relation: string | null;
};

export type QuestionnaireInsert = Omit<QuestionnaireRow, "id" | "created_at">;

export type Database = {
  public: {
    Tables: {
      questionnaires: {
        Row: QuestionnaireRow;
        Insert: QuestionnaireInsert;
        Update: Partial<QuestionnaireInsert>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};
