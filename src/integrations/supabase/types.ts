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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          created_at: string
          id: string
          ip_address: string | null
          new_value: Json | null
          previous_value: Json | null
          target_id: string | null
          target_type: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          new_value?: Json | null
          previous_value?: Json | null
          target_id?: string | null
          target_type?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          new_value?: Json | null
          previous_value?: Json | null
          target_id?: string | null
          target_type?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      authorized_emails: {
        Row: {
          created_at: string
          created_by: string | null
          email: string
          id: string
          label: string | null
          role: string
          track_phone: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          email: string
          id?: string
          label?: string | null
          role?: string
          track_phone?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          email?: string
          id?: string
          label?: string | null
          role?: string
          track_phone?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      lead_categories: {
        Row: {
          color: string
          created_at: string
          id: string
          key: string
          label: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          id?: string
          key: string
          label: string
          user_id: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          key?: string
          label?: string
          user_id?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          cad_design: Json | null
          created_at: string
          device_id: string
          id: string
          lat: number
          lng: number
          name: string | null
          notes: string | null
          phone: string | null
          photos: NonNullable<Json>
          required_kw: number | null
          roof_plan: Json | null
          status: string
          type: string
          updated_at: string
          user_id: string
          visited: boolean
        }
        ComputedFields: never
        Insert: {
          cad_design?: Json | null
          created_at?: string
          device_id: string
          id?: string
          lat: number
          lng: number
          name?: string | null
          notes?: string | null
          phone?: string | null
          photos?: NonNullable<Json>
          required_kw?: number | null
          roof_plan?: Json | null
          status?: string
          type?: string
          updated_at?: string
          user_id: string
          visited?: boolean
        }
        Update: {
          cad_design?: Json | null
          created_at?: string
          device_id?: string
          id?: string
          lat?: number
          lng?: number
          name?: string | null
          notes?: string | null
          phone?: string | null
          photos?: NonNullable<Json>
          required_kw?: number | null
          roof_plan?: Json | null
          status?: string
          type?: string
          updated_at?: string
          user_id?: string
          visited?: boolean
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          designation: string | null
          email: string | null
          full_name: string | null
          id: string
          manager_id: string | null
          must_change_password: boolean
          phone: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          designation?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          manager_id?: string | null
          must_change_password?: boolean
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          designation?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          manager_id?: string | null
          must_change_password?: boolean
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_manager_fk"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      run_points: {
        Row: {
          accuracy: number | null
          device_id: string
          id: number
          lat: number
          lng: number
          run_id: string
          ts: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accuracy?: number | null
          device_id: string
          id?: number
          lat: number
          lng: number
          run_id: string
          ts?: string
          user_id: string
        }
        Update: {
          accuracy?: number | null
          device_id?: string
          id?: number
          lat?: number
          lng?: number
          run_id?: string
          ts?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "run_points_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "runs"
            referencedColumns: ["id"]
          },
        ]
      }
      runs: {
        Row: {
          created_at: string
          device_id: string
          distance_m: number | null
          ended_at: string | null
          id: string
          started_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id: string
          distance_m?: number | null
          ended_at?: string | null
          id?: string
          started_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          device_id?: string
          distance_m?: number | null
          ended_at?: string | null
          id?: string
          started_at?: string
          user_id?: string
        }
        Relationships: []
      }
      settings: {
        Row: {
          company_name: string
          device_id: string
          sender_name: string
          updated_at: string
          user_id: string
          whatsapp_template: string
        }
        ComputedFields: never
        Insert: {
          company_name?: string
          device_id: string
          sender_name?: string
          updated_at?: string
          user_id: string
          whatsapp_template?: string
        }
        Update: {
          company_name?: string
          device_id?: string
          sender_name?: string
          updated_at?: string
          user_id?: string
          whatsapp_template?: string
        }
        Relationships: []
      }
      sim_jobs: {
        Row: {
          annual_kwh: number | null
          created_at: string
          error: string | null
          id: string
          kw_estimate: number | null
          lead_id: string | null
          mesh_url: string | null
          notes: string | null
          provider: string
          status: Database["public"]["Enums"]["sim_job_status"]
          title: string | null
          updated_at: string
          upload_paths: string[]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          annual_kwh?: number | null
          created_at?: string
          error?: string | null
          id?: string
          kw_estimate?: number | null
          lead_id?: string | null
          mesh_url?: string | null
          notes?: string | null
          provider?: string
          status?: Database["public"]["Enums"]["sim_job_status"]
          title?: string | null
          updated_at?: string
          upload_paths?: string[]
          user_id: string
        }
        Update: {
          annual_kwh?: number | null
          created_at?: string
          error?: string | null
          id?: string
          kw_estimate?: number | null
          lead_id?: string | null
          mesh_url?: string | null
          notes?: string | null
          provider?: string
          status?: Database["public"]["Enums"]["sim_job_status"]
          title?: string | null
          updated_at?: string
          upload_paths?: string[]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sim_jobs_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: { Args: { _role: string; _user_id: string }; Returns: boolean }
      is_manager: { Args: { _user_id: string }; Returns: boolean }
      is_owner: { Args: { _user_id: string }; Returns: boolean }
      manages_user: {
        Args: { _manager_id: string; _staff_id: string }
        Returns: boolean
      }
    }
    Enums: {
      sim_job_status: "queued" | "processing" | "ready" | "failed"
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
    Enums: {
      sim_job_status: ["queued", "processing", "ready", "failed"],
    },
  },
} as const
