export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      bookings: {
        Row: {
          country: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          mode: string
          notes: string | null
          phone: string
          session_id: string | null
          slot_date: string
          slot_time: string
          status: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          mode?: string
          notes?: string | null
          phone: string
          session_id?: string | null
          slot_date: string
          slot_time: string
          status?: string
        }
        Update: {
          country?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          mode?: string
          notes?: string | null
          phone?: string
          session_id?: string | null
          slot_date?: string
          slot_time?: string
          status?: string
        }
        Relationships: []
      }
      caller_meetings: {
        Row: {
          caller: string
          created_at: string
          id: string
          month: string
          student_name: string
          student_phone: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          caller: string
          created_at?: string
          id?: string
          month: string
          student_name: string
          student_phone: string
          verified?: boolean
        }
        Update: {
          caller?: string
          created_at?: string
          id?: string
          month?: string
          student_name?: string
          student_phone?: string
          verified?: boolean
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          session_key: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          session_key: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          session_key?: string
        }
        Relationships: []
      }
      dream_cards: {
        Row: {
          color: string | null
          country: string | null
          course: string | null
          created_at: string
          dream_city: string | null
          dream_country: string | null
          dream_course: string | null
          dream_university: string | null
          email: string | null
          emoji: string | null
          full_name: string
          id: string
          lifestyle: string | null
          one_line: string | null
          phone: string | null
          salary_estimate: string | null
          session_id: string | null
          study_level: string | null
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          country?: string | null
          course?: string | null
          created_at?: string
          dream_city?: string | null
          dream_country?: string | null
          dream_course?: string | null
          dream_university?: string | null
          email?: string | null
          emoji?: string | null
          full_name: string
          id?: string
          lifestyle?: string | null
          one_line?: string | null
          phone?: string | null
          salary_estimate?: string | null
          session_id?: string | null
          study_level?: string | null
        }
        Update: {
          color?: string | null
          country?: string | null
          course?: string | null
          created_at?: string
          dream_city?: string | null
          dream_country?: string | null
          dream_course?: string | null
          dream_university?: string | null
          email?: string | null
          emoji?: string | null
          full_name?: string
          id?: string
          lifestyle?: string | null
          one_line?: string | null
          phone?: string | null
          salary_estimate?: string | null
          session_id?: string | null
          study_level?: string | null
        }
        Relationships: []
      }
      leads: {
        Row: {
          country: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          message: string | null
          phone: string | null
          session_id: string | null
          study_level: string | null
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          message?: string | null
          phone?: string | null
          session_id?: string | null
          study_level?: string | null
        }
        Update: {
          country?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          message?: string | null
          phone?: string | null
          session_id?: string | null
          study_level?: string | null
        }
        Relationships: []
      }
      posts: {
        Row: {
          active: boolean
          course: string | null
          created_at: string
          destination: string | null
          flag_code: string | null
          gender: string | null
          id: string
          image: string | null
          kind: string
          prev_college: string | null
          prev_course: string | null
          rating: number | null
          sort_order: number
          text: string
          title: string
          university: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          course?: string | null
          created_at?: string
          destination?: string | null
          flag_code?: string | null
          gender?: string | null
          id?: string
          image?: string | null
          kind: string
          prev_college?: string | null
          prev_course?: string | null
          rating?: number | null
          sort_order?: number
          text: string
          title: string
          university?: string | null
        }
        Update: {
          active?: boolean
          course?: string | null
          created_at?: string
          destination?: string | null
          flag_code?: string | null
          gender?: string | null
          id?: string
          image?: string | null
          kind?: string
          prev_college?: string | null
          prev_course?: string | null
          rating?: number | null
          sort_order?: number
          text?: string
          title?: string
          university?: string | null
        }
        Relationships: []
      }
      visitor_events: {
        Row: {
          city: string | null
          country: string | null
          created_at: string
          device: string | null
          event_type: string
          id: string
          ip_hash: string | null
          meta: Json | null
          path: string
          referrer: string | null
          region: string | null
          session_id: string
          timezone: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country?: string | null
          created_at?: string
          device?: string | null
          event_type?: string
          id?: string
          ip_hash?: string | null
          meta?: Json | null
          path: string
          referrer?: string | null
          region?: string | null
          session_id: string
          timezone?: string | null
          user_agent?: string | null
        }
        Update: {
          city?: string | null
          country?: string | null
          created_at?: string
          device?: string | null
          event_type?: string
          id?: string
          ip_hash?: string | null
          meta?: Json | null
          path?: string
          referrer?: string | null
          region?: string | null
          session_id?: string
          timezone?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_taken_slots: {
        Args: { _date: string; _mode: string }
        Returns: {
          slot_time: string
        }[]
      }
      get_todays_meetings: {
        Args: { _date: string }
        Returns: {
          country: string
          full_name: string
          id: string
          phone: string
          slot_date: string
          slot_time: string
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
