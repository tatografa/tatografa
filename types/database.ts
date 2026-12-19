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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          created_at: string
          duration_minutes: number
          id: string
          notes: string | null
          starts_at: string
          status: Database["public"]["Enums"]["appointment_status"]
          student_id: string
          trainer_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_minutes?: number
          id?: string
          notes?: string | null
          starts_at: string
          status?: Database["public"]["Enums"]["appointment_status"]
          student_id: string
          trainer_id: string
        }
        Update: {
          created_at?: string
          duration_minutes?: number
          id?: string
          notes?: string | null
          starts_at?: string
          status?: Database["public"]["Enums"]["appointment_status"]
          student_id?: string
          trainer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_trainer_id_fkey"
            columns: ["trainer_id"]
            isOneToOne: false
            referencedRelation: "trainers"
            referencedColumns: ["id"]
          },
        ]
      }
      assessments: {
        Row: {
          body_fat_pct: number | null
          created_at: string
          id: string
          notes: string | null
          photo_back_path: string | null
          photo_front_path: string | null
          photo_side_path: string | null
          released_at: string
          student_id: string
          submitted_at: string | null
          trainer_id: string
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          body_fat_pct?: number | null
          created_at?: string
          id?: string
          notes?: string | null
          photo_back_path?: string | null
          photo_front_path?: string | null
          photo_side_path?: string | null
          released_at?: string
          student_id: string
          submitted_at?: string | null
          trainer_id: string
          weight_kg?: number | null
        }
        Update: {
          body_fat_pct?: number | null
          created_at?: string
          id?: string
          notes?: string | null
          photo_back_path?: string | null
          photo_front_path?: string | null
          photo_side_path?: string | null
          released_at?: string
          student_id?: string
          submitted_at?: string | null
          trainer_id?: string
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "assessments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessments_trainer_id_fkey"
            columns: ["trainer_id"]
            isOneToOne: false
            referencedRelation: "trainers"
            referencedColumns: ["id"]
          },
        ]
      }
      comentario_curtidas: {
        Row: {
          comentario_id: string
          created_at: string
          perfil_id: string
        }
        ComputedFields: never
        Insert: {
          comentario_id: string
          created_at?: string
          perfil_id: string
        }
        Update: {
          comentario_id?: string
          created_at?: string
          perfil_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comentario_curtidas_comentario_id_fkey"
            columns: ["comentario_id"]
            isOneToOne: false
            referencedRelation: "comentarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comentario_curtidas_perfil_id_fkey"
            columns: ["perfil_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
        ]
      }
      comentarios: {
        Row: {
          autor_id: string
          created_at: string
          id: string
          publicacao_id: string
          resposta_a: string | null
          texto: string
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          created_at?: string
          id?: string
          publicacao_id: string
          resposta_a?: string | null
          texto: string
        }
        Update: {
          autor_id?: string
          created_at?: string
          id?: string
          publicacao_id?: string
          resposta_a?: string | null
          texto?: string
        }
        Relationships: [
          {
            foreignKeyName: "comentarios_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comentarios_publicacao_id_fkey"
            columns: ["publicacao_id"]
            isOneToOne: false
            referencedRelation: "publicacoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comentarios_resposta_a_fkey"
            columns: ["resposta_a"]
            isOneToOne: false
            referencedRelation: "comentarios"
            referencedColumns: ["id"]
          },
        ]
      }
      contatos_do_site: {
        Row: {
          created_at: string
          email: string
          id: string
          nome: string
          objetivos: string[]
          perfil: string
          plataforma_atual: string | null
          quantos_alunos: string | null
          telefone: string
          tem_personal: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          nome: string
          objetivos: string[]
          perfil?: string
          plataforma_atual?: string | null
          quantos_alunos?: string | null
          telefone: string
          tem_personal: boolean
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          nome?: string
          objetivos?: string[]
          perfil?: string
          plataforma_atual?: string | null
          quantos_alunos?: string | null
          telefone?: string
          tem_personal?: boolean
        }
        Relationships: []
      }
      curtidas: {
        Row: {
          created_at: string
          perfil_id: string
          publicacao_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          perfil_id: string
          publicacao_id: string
        }
        Update: {
          created_at?: string
          perfil_id?: string
          publicacao_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "curtidas_perfil_id_fkey"
            columns: ["perfil_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curtidas_publicacao_id_fkey"
            columns: ["publicacao_id"]
            isOneToOne: false
            referencedRelation: "publicacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      exercises: {
        Row: {
          created_at: string
          default_rest_seconds: number
          description: string | null
          equipment: Database["public"]["Enums"]["equipment"]
          id: string
          is_bodyweight: boolean
          is_unilateral: boolean
          muscle_group: Database["public"]["Enums"]["muscle_group"]
          name: string
          safety_notes: string | null
          trainer_id: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_rest_seconds?: number
          description?: string | null
          equipment: Database["public"]["Enums"]["equipment"]
          id?: string
          is_bodyweight?: boolean
          is_unilateral?: boolean
          muscle_group: Database["public"]["Enums"]["muscle_group"]
          name: string
          safety_notes?: string | null
          trainer_id: string
          video_url?: string | null
        }
        Update: {
          created_at?: string
          default_rest_seconds?: number
          description?: string | null
          equipment?: Database["public"]["Enums"]["equipment"]
          id?: string
          is_bodyweight?: boolean
          is_unilateral?: boolean
          muscle_group?: Database["public"]["Enums"]["muscle_group"]
          name?: string
          safety_notes?: string | null
          trainer_id?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "exercises_trainer_id_fkey"
            columns: ["trainer_id"]
            isOneToOne: false
            referencedRelation: "trainers"
            referencedColumns: ["id"]
          },
        ]
      }
      exercises_catalog: {
        Row: {
          default_rest_seconds: number
          description: string | null
          equipment: Database["public"]["Enums"]["equipment"]
          id: string
          is_bodyweight: boolean
          is_unilateral: boolean
          muscle_group: Database["public"]["Enums"]["muscle_group"]
          name: string
          safety_notes: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          default_rest_seconds?: number
          description?: string | null
          equipment: Database["public"]["Enums"]["equipment"]
          id?: string
          is_bodyweight?: boolean
          is_unilateral?: boolean
          muscle_group: Database["public"]["Enums"]["muscle_group"]
          name: string
          safety_notes?: string | null
          video_url?: string | null
        }
        Update: {
          default_rest_seconds?: number
          description?: string | null
          equipment?: Database["public"]["Enums"]["equipment"]
          id?: string
          is_bodyweight?: boolean
          is_unilateral?: boolean
          muscle_group?: Database["public"]["Enums"]["muscle_group"]
          name?: string
          safety_notes?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
      grupo_membros: {
        Row: {
          aceito_por: string | null
          entrou_em: string
          grupo_id: string
          perfil_id: string
          visto_em: string
        }
        ComputedFields: never
        Insert: {
          aceito_por?: string | null
          entrou_em?: string
          grupo_id: string
          perfil_id: string
          visto_em?: string
        }
        Update: {
          aceito_por?: string | null
          entrou_em?: string
          grupo_id?: string
          perfil_id?: string
          visto_em?: string
        }
        Relationships: [
          {
            foreignKeyName: "grupo_membros_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grupo_membros_perfil_id_fkey"
            columns: ["perfil_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
        ]
      }
      grupo_pedidos: {
        Row: {
          criado_em: string
          grupo_id: string
          perfil_id: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          grupo_id: string
          perfil_id: string
        }
        Update: {
          criado_em?: string
          grupo_id?: string
          perfil_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "grupo_pedidos_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grupo_pedidos_perfil_id_fkey"
            columns: ["perfil_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
        ]
      }
      grupos: {
        Row: {
          convite: string
          created_at: string
          dono_id: string
          fim: string
          foto_path: string | null
          id: string
          inicio: string
          nome: string
          placar_zerado_em: string | null
          privado: boolean
        }
        ComputedFields: never
        Insert: {
          convite?: string
          created_at?: string
          dono_id: string
          fim: string
          foto_path?: string | null
          id?: string
          inicio: string
          nome: string
          placar_zerado_em?: string | null
          privado?: boolean
        }
        Update: {
          convite?: string
          created_at?: string
          dono_id?: string
          fim?: string
          foto_path?: string | null
          id?: string
          inicio?: string
          nome?: string
          placar_zerado_em?: string | null
          privado?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "grupos_dono_id_fkey"
            columns: ["dono_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
        ]
      }
      integracoes: {
        Row: {
          chave_cifrada: string
          conectado_em: string
          perfil_id: string
          provedor: string
        }
        ComputedFields: never
        Insert: {
          chave_cifrada: string
          conectado_em?: string
          perfil_id: string
          provedor: string
        }
        Update: {
          chave_cifrada?: string
          conectado_em?: string
          perfil_id?: string
          provedor?: string
        }
        Relationships: [
          {
            foreignKeyName: "integracoes_perfil_id_fkey"
            columns: ["perfil_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
        ]
      }
      invites: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          name: string
          token: string
          trainer_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          name: string
          token: string
          trainer_id: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          name?: string
          token?: string
          trainer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invites_trainer_id_fkey"
            columns: ["trainer_id"]
            isOneToOne: false
            referencedRelation: "trainers"
            referencedColumns: ["id"]
          },
        ]
      }
      lista_de_espera: {
        Row: {
          created_at: string
          email: string
          id: string
          perfil: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          perfil?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          perfil?: string
        }
        Relationships: []
      }
      mesocycles: {
        Row: {
          created_at: string
          goal: Database["public"]["Enums"]["training_goal"] | null
          id: string
          name: string
          started_at: string
          status: Database["public"]["Enums"]["mesocycle_status"]
          student_id: string
          total_weeks: number
          trainer_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          goal?: Database["public"]["Enums"]["training_goal"] | null
          id?: string
          name: string
          started_at?: string
          status?: Database["public"]["Enums"]["mesocycle_status"]
          student_id: string
          total_weeks: number
          trainer_id: string
        }
        Update: {
          created_at?: string
          goal?: Database["public"]["Enums"]["training_goal"] | null
          id?: string
          name?: string
          started_at?: string
          status?: Database["public"]["Enums"]["mesocycle_status"]
          student_id?: string
          total_weeks?: number
          trainer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mesocycles_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mesocycles_trainer_id_fkey"
            columns: ["trainer_id"]
            isOneToOne: false
            referencedRelation: "trainers"
            referencedColumns: ["id"]
          },
        ]
      }
      perfis: {
        Row: {
          avatar_path: string | null
          bio: string | null
          created_at: string
          id: string
          nome: string
          privado: boolean
          seguidores_vistos_em: string
          usuario: string
        }
        ComputedFields: never
        Insert: {
          avatar_path?: string | null
          bio?: string | null
          created_at?: string
          id: string
          nome: string
          privado?: boolean
          seguidores_vistos_em?: string
          usuario: string
        }
        Update: {
          avatar_path?: string | null
          bio?: string | null
          created_at?: string
          id?: string
          nome?: string
          privado?: boolean
          seguidores_vistos_em?: string
          usuario?: string
        }
        Relationships: []
      }
      pontos: {
        Row: {
          created_at: string
          id: string
          motivo: string
          perfil_id: string
          publicacao_id: string | null
          quantidade: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          motivo: string
          perfil_id: string
          publicacao_id?: string | null
          quantidade: number
        }
        Update: {
          created_at?: string
          id?: string
          motivo?: string
          perfil_id?: string
          publicacao_id?: string | null
          quantidade?: number
        }
        Relationships: [
          {
            foreignKeyName: "pontos_perfil_id_fkey"
            columns: ["perfil_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
        ]
      }
      post_comments: {
        Row: {
          author_id: string
          body: string
          created_at: string
          id: string
          post_id: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          id?: string
          post_id: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          id?: string
          post_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_likes: {
        Row: {
          created_at: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          caption: string | null
          created_at: string
          id: string
          photo_path: string | null
          session_id: string | null
          student_id: string
          visibility: Database["public"]["Enums"]["post_visibility"]
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          id?: string
          photo_path?: string | null
          session_id?: string | null
          student_id: string
          visibility?: Database["public"]["Enums"]["post_visibility"]
        }
        Update: {
          caption?: string | null
          created_at?: string
          id?: string
          photo_path?: string | null
          session_id?: string | null
          student_id?: string
          visibility?: Database["public"]["Enums"]["post_visibility"]
        }
        Relationships: [
          {
            foreignKeyName: "posts_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "workout_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      publicacao_exercicios: {
        Row: {
          catalogo_id: string | null
          id: string
          nome: string
          posicao: number
          publicacao_id: string
        }
        ComputedFields: never
        Insert: {
          catalogo_id?: string | null
          id?: string
          nome: string
          posicao: number
          publicacao_id: string
        }
        Update: {
          catalogo_id?: string | null
          id?: string
          nome?: string
          posicao?: number
          publicacao_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "publicacao_exercicios_catalogo_id_fkey"
            columns: ["catalogo_id"]
            isOneToOne: false
            referencedRelation: "exercises_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publicacao_exercicios_publicacao_id_fkey"
            columns: ["publicacao_id"]
            isOneToOne: false
            referencedRelation: "publicacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      publicacao_grupos: {
        Row: {
          grupo_id: string
          publicacao_id: string
        }
        ComputedFields: never
        Insert: {
          grupo_id: string
          publicacao_id: string
        }
        Update: {
          grupo_id?: string
          publicacao_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "publicacao_grupos_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "publicacao_grupos_publicacao_id_fkey"
            columns: ["publicacao_id"]
            isOneToOne: false
            referencedRelation: "publicacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      publicacao_series: {
        Row: {
          carga_kg: number | null
          exercicio_id: string
          id: string
          posicao: number
          repeticoes: number | null
        }
        ComputedFields: never
        Insert: {
          carga_kg?: number | null
          exercicio_id: string
          id?: string
          posicao: number
          repeticoes?: number | null
        }
        Update: {
          carga_kg?: number | null
          exercicio_id?: string
          id?: string
          posicao?: number
          repeticoes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "publicacao_series_exercicio_id_fkey"
            columns: ["exercicio_id"]
            isOneToOne: false
            referencedRelation: "publicacao_exercicios"
            referencedColumns: ["id"]
          },
        ]
      }
      publicacoes: {
        Row: {
          created_at: string
          dia: string
          duracao_min: number | null
          externo_id: string | null
          fonte: string
          foto_path: string | null
          id: string
          iniciado_em: string | null
          legenda: string | null
          no_perfil: boolean
          perfil_id: string
          pontos_ganhos: number
          titulo: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dia: string
          duracao_min?: number | null
          externo_id?: string | null
          fonte?: string
          foto_path?: string | null
          id?: string
          iniciado_em?: string | null
          legenda?: string | null
          no_perfil?: boolean
          perfil_id: string
          pontos_ganhos?: number
          titulo: string
        }
        Update: {
          created_at?: string
          dia?: string
          duracao_min?: number | null
          externo_id?: string | null
          fonte?: string
          foto_path?: string | null
          id?: string
          iniciado_em?: string | null
          legenda?: string | null
          no_perfil?: boolean
          perfil_id?: string
          pontos_ganhos?: number
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "publicacoes_perfil_id_fkey"
            columns: ["perfil_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
        ]
      }
      seguidores: {
        Row: {
          created_at: string
          seguido_id: string
          seguidor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          seguido_id: string
          seguidor_id: string
        }
        Update: {
          created_at?: string
          seguido_id?: string
          seguidor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "seguidores_seguido_id_fkey"
            columns: ["seguido_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seguidores_seguidor_id_fkey"
            columns: ["seguidor_id"]
            isOneToOne: false
            referencedRelation: "perfis"
            referencedColumns: ["id"]
          },
        ]
      }
      session_sets: {
        Row: {
          completed_at: string
          id: string
          load_kg: number | null
          reps: number | null
          session_id: string
          set_number: number
          skipped: boolean
          workout_exercise_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          id?: string
          load_kg?: number | null
          reps?: number | null
          session_id: string
          set_number: number
          skipped?: boolean
          workout_exercise_id: string
        }
        Update: {
          completed_at?: string
          id?: string
          load_kg?: number | null
          reps?: number | null
          session_id?: string
          set_number?: number
          skipped?: boolean
          workout_exercise_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "session_sets_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "workout_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "session_sets_workout_exercise_id_fkey"
            columns: ["workout_exercise_id"]
            isOneToOne: false
            referencedRelation: "workout_exercises"
            referencedColumns: ["id"]
          },
        ]
      }
      student_measurements: {
        Row: {
          assessment_id: string
          region: Database["public"]["Enums"]["body_region"]
          value_cm: number
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          region: Database["public"]["Enums"]["body_region"]
          value_cm: number
        }
        Update: {
          assessment_id?: string
          region?: Database["public"]["Enums"]["body_region"]
          value_cm?: number
        }
        Relationships: [
          {
            foreignKeyName: "student_measurements_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          avatar_path: string | null
          biological_profile:
            | Database["public"]["Enums"]["biological_profile"]
            | null
          birth_date: string | null
          city: string | null
          created_at: string
          email: string
          experience_level:
            | Database["public"]["Enums"]["experience_level"]
            | null
          goal: Database["public"]["Enums"]["student_goal"] | null
          height_cm: number | null
          id: string
          name: string
          onboarded_at: string | null
          phone: string | null
          state: string | null
          status: Database["public"]["Enums"]["student_status"]
          trainer_id: string
          weight_goal_kg: number | null
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          avatar_path?: string | null
          biological_profile?:
            | Database["public"]["Enums"]["biological_profile"]
            | null
          birth_date?: string | null
          city?: string | null
          created_at?: string
          email: string
          experience_level?:
            | Database["public"]["Enums"]["experience_level"]
            | null
          goal?: Database["public"]["Enums"]["student_goal"] | null
          height_cm?: number | null
          id: string
          name: string
          onboarded_at?: string | null
          phone?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["student_status"]
          trainer_id: string
          weight_goal_kg?: number | null
          weight_kg?: number | null
        }
        Update: {
          avatar_path?: string | null
          biological_profile?:
            | Database["public"]["Enums"]["biological_profile"]
            | null
          birth_date?: string | null
          city?: string | null
          created_at?: string
          email?: string
          experience_level?:
            | Database["public"]["Enums"]["experience_level"]
            | null
          goal?: Database["public"]["Enums"]["student_goal"] | null
          height_cm?: number | null
          id?: string
          name?: string
          onboarded_at?: string | null
          phone?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["student_status"]
          trainer_id?: string
          weight_goal_kg?: number | null
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "students_trainer_id_fkey"
            columns: ["trainer_id"]
            isOneToOne: false
            referencedRelation: "trainers"
            referencedColumns: ["id"]
          },
        ]
      }
      term_acceptances: {
        Row: {
          aceito_em: string
          documento: string
          id: string
          user_id: string
          versao: string
        }
        ComputedFields: never
        Insert: {
          aceito_em?: string
          documento: string
          id?: string
          user_id: string
          versao: string
        }
        Update: {
          aceito_em?: string
          documento?: string
          id?: string
          user_id?: string
          versao?: string
        }
        Relationships: []
      }
      trainer_notes: {
        Row: {
          body: string
          created_at: string
          id: string
          student_id: string
          trainer_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          student_id: string
          trainer_id: string
          updated_at?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          student_id?: string
          trainer_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "trainer_notes_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trainer_notes_trainer_id_fkey"
            columns: ["trainer_id"]
            isOneToOne: false
            referencedRelation: "trainers"
            referencedColumns: ["id"]
          },
        ]
      }
      trainers: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          dias_para_alerta: number
          email: string
          id: string
          name: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          dias_para_alerta?: number
          email: string
          id: string
          name: string
          phone?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          dias_para_alerta?: number
          email?: string
          id?: string
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      workout_exercises: {
        Row: {
          exercise_id: string
          exercise_source: Database["public"]["Enums"]["exercise_source"]
          id: string
          notes: string | null
          position: number
          reps_target: string
          rest_seconds: number
          rir_target: string | null
          sets: number
          technique: string | null
          workout_id: string
        }
        ComputedFields: never
        Insert: {
          exercise_id: string
          exercise_source: Database["public"]["Enums"]["exercise_source"]
          id?: string
          notes?: string | null
          position?: number
          reps_target: string
          rest_seconds?: number
          rir_target?: string | null
          sets: number
          technique?: string | null
          workout_id: string
        }
        Update: {
          exercise_id?: string
          exercise_source?: Database["public"]["Enums"]["exercise_source"]
          id?: string
          notes?: string | null
          position?: number
          reps_target?: string
          rest_seconds?: number
          rir_target?: string | null
          sets?: number
          technique?: string | null
          workout_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workout_exercises_workout_id_fkey"
            columns: ["workout_id"]
            isOneToOne: false
            referencedRelation: "workouts"
            referencedColumns: ["id"]
          },
        ]
      }
      workout_sessions: {
        Row: {
          duration_seconds: number | null
          finished_at: string | null
          id: string
          notes: string | null
          started_at: string
          student_id: string
          workout_id: string
        }
        ComputedFields: never
        Insert: {
          duration_seconds?: number | null
          finished_at?: string | null
          id?: string
          notes?: string | null
          started_at?: string
          student_id: string
          workout_id: string
        }
        Update: {
          duration_seconds?: number | null
          finished_at?: string | null
          id?: string
          notes?: string | null
          started_at?: string
          student_id?: string
          workout_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workout_sessions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workout_sessions_workout_id_fkey"
            columns: ["workout_id"]
            isOneToOne: false
            referencedRelation: "workouts"
            referencedColumns: ["id"]
          },
        ]
      }
      workouts: {
        Row: {
          created_at: string
          id: string
          label: string
          mesocycle_id: string
          name: string
          notes: string | null
          position: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label: string
          mesocycle_id: string
          name: string
          notes?: string | null
          position?: number
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          mesocycle_id?: string
          name?: string
          notes?: string | null
          position?: number
        }
        Relationships: [
          {
            foreignKeyName: "workouts_mesocycle_id_fkey"
            columns: ["mesocycle_id"]
            isOneToOne: false
            referencedRelation: "mesocycles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      alunos_por_mes: {
        Args: { p_meses?: number }
        Returns: {
          mes: string
          total: number
        }[]
      }
      ativar_macrotreino: {
        Args: { p_mesocycle_id: string }
        Returns: undefined
      }
      buscar_grupos: {
        Args: { p_termo?: string }
        Returns: {
          dono: string
          fim: string
          foto_path: string
          id: string
          inicio: string
          membros: number
          nome: string
          pedi: boolean
          privado: boolean
          sou_membro: boolean
        }[]
      }
      caminhos_dos_avatares: {
        Args: { p_ids: string[] }
        Returns: {
          avatar_path: string
          id: string
        }[]
      }
      convite_por_token: {
        Args: { p_token: string }
        Returns: {
          email: string
          nome: string
          personal: string
        }[]
      }
      criar_grupo: {
        Args: { p_fim: string; p_inicio: string; p_nome: string }
        Returns: string
      }
      dias_de_treino: {
        Args: { p_student_id: string }
        Returns: {
          dia: string
        }[]
      }
      duplicar_macrotreino: {
        Args: { p_mesocycle_id: string; p_name: string; p_student_id: string }
        Returns: string
      }
      duplicar_treino: { Args: { p_workout_id: string }; Returns: string }
      editar_treino: { Args: { p: Json; p_id: string }; Returns: Json }
      entrar_na_lista:
        | { Args: { p_email: string }; Returns: undefined }
        | { Args: { p_email: string; p_perfil: string }; Returns: undefined }
      entrar_no_grupo: { Args: { p_convite: string }; Returns: string }
      entrar_ou_pedir: { Args: { p_grupo: string }; Returns: string }
      enviar_reavaliacao: {
        Args: {
          p_assessment_id: string
          p_body_fat_pct?: number
          p_medidas?: Json
          p_notes?: string
          p_photo_back?: string
          p_photo_front?: string
          p_photo_side?: string
          p_weight_kg?: number
        }
        Returns: undefined
      }
      feed_ids: {
        Args: { p_limite?: number }
        Returns: {
          id: string
        }[]
      }
      feed_seguindo_ids: {
        Args: { p_limite?: number }
        Returns: {
          id: string
        }[]
      }
      grupo_por_convite: {
        Args: { p_convite: string }
        Returns: {
          dono: string
          fim: string
          id: string
          inicio: string
          ja_sou_membro: boolean
          membros: number
          nome: string
        }[]
      }
      marcar_grupo_visto: { Args: { p_grupo: string }; Returns: undefined }
      marcar_seguidores_vistos: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      minhas_novidades: {
        Args: Record<PropertyKey, never>
        Returns: {
          grupo_id: string
          n: number
        }[]
      }
      nomes_no_feed: {
        Args: { p_ids: string[] }
        Returns: {
          id: string
          name: string
        }[]
      }
      progressoes_da_carteira: {
        Args: { p_desde: string; p_limite?: number }
        Returns: {
          aluno: string
          carga_final: number
          carga_inicial: number
          exercicio: string
          exercise_id: string
          exercise_source: Database["public"]["Enums"]["exercise_source"]
          primeira_em: string
          sessoes: number
          student_id: string
          ultima_em: string
        }[]
      }
      publicar_treino: { Args: { p: Json }; Returns: Json }
      placares_dos_grupos: {
        Args: { p_grupos: string[] }
        Returns: {
          dias: number
          grupo_id: string
          nome: string
          perfil_id: string
          pontos: number
          usuario: string
        }[]
      }
      ranking_do_grupo: {
        Args: { p_grupo: string }
        Returns: {
          dias: number
          perfil_id: string
          pontos: number
        }[]
      }
      responder_pedido: {
        Args: { p_aceitar: boolean; p_grupo: string; p_perfil: string }
        Returns: undefined
      }
      resumo_do_grupo: {
        Args: { p_grupo: string }
        Returns: {
          dono: string
          fim: string
          foto_path: string
          id: string
          inicio: string
          membros: number
          nome: string
          pedi: boolean
          privado: boolean
          sou_membro: boolean
        }[]
      }
      series_por_exercicio: {
        Args: { p_workout_id: string }
        Returns: {
          total: number
          workout_exercise_id: string
        }[]
      }
      series_por_programa: {
        Args: { p_mesocycle_id: string }
        Returns: {
          total: number
          workout_exercise_id: string
        }[]
      }
      sessoes_na_semana: {
        Args: { p_ate: string; p_de: string }
        Returns: {
          student_id: string
          total: number
        }[]
      }
      sessoes_por_dia: {
        Args: { p_ate: string; p_de: string }
        Returns: {
          dia: string
          total: number
        }[]
      }
      treinos_feitos_na_semana: {
        Args: { p_ate: string; p_de: string; p_student_id: string }
        Returns: {
          total: number
          workout_id: string
        }[]
      }
      ultima_sessao_por_aluno: {
        Args: Record<PropertyKey, never>
        Returns: {
          finished_at: string
          student_id: string
        }[]
      }
      usuario_disponivel: { Args: { p_usuario: string }; Returns: boolean }
    }
    Enums: {
      appointment_status: "agendada" | "realizada" | "faltou" | "cancelada"
      biological_profile: "natural" | "reposicao" | "hormonizado"
      body_region: "braco" | "peito" | "cintura" | "quadril" | "coxa"
      equipment:
        | "barra"
        | "halter"
        | "cabo"
        | "maquina"
        | "peso_corporal"
        | "anilha"
        | "smith"
        | "elastico"
        | "cardio"
      exercise_source: "catalog" | "custom"
      experience_level: "iniciante" | "intermediario" | "avancado"
      mesocycle_status: "ativo" | "concluido" | "arquivado"
      muscle_group:
        | "peito"
        | "costas"
        | "ombros"
        | "trapezio"
        | "biceps"
        | "triceps"
        | "antebraco"
        | "quadriceps"
        | "posterior"
        | "gluteos"
        | "panturrilha"
        | "abdomen"
        | "lombar"
        | "cardio"
      post_visibility: "personal" | "publico"
      student_goal: "massa" | "gordura" | "condicionamento" | "saude"
      student_status: "convidado" | "ativo" | "inativo"
      training_goal:
        | "hipertrofia"
        | "forca"
        | "resistencia"
        | "emagrecimento"
        | "condicionamento"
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
      appointment_status: ["agendada", "realizada", "faltou", "cancelada"],
      biological_profile: ["natural", "reposicao", "hormonizado"],
      body_region: ["braco", "peito", "cintura", "quadril", "coxa"],
      equipment: [
        "barra",
        "halter",
        "cabo",
        "maquina",
        "peso_corporal",
        "anilha",
        "smith",
        "elastico",
        "cardio",
      ],
      exercise_source: ["catalog", "custom"],
      experience_level: ["iniciante", "intermediario", "avancado"],
      mesocycle_status: ["ativo", "concluido", "arquivado"],
      muscle_group: [
        "peito",
        "costas",
        "ombros",
        "trapezio",
        "biceps",
        "triceps",
        "antebraco",
        "quadriceps",
        "posterior",
        "gluteos",
        "panturrilha",
        "abdomen",
        "lombar",
        "cardio",
      ],
      post_visibility: ["personal", "publico"],
      student_goal: ["massa", "gordura", "condicionamento", "saude"],
      student_status: ["convidado", "ativo", "inativo"],
      training_goal: [
        "hipertrofia",
        "forca",
        "resistencia",
        "emagrecimento",
        "condicionamento",
      ],
    },
  },
} as const
