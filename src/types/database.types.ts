export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      company_settings: {
        Row: {
          id: string
          company_name_ar: string
          company_name_fr: string
          company_name_en: string
          company_name_es: string
          tagline_ar: string | null
          tagline_fr: string | null
          tagline_en: string | null
          tagline_es: string | null
          primary_color: string
          secondary_color: string
          accent_color: string
          phone: string
          email: string
          address_ar: string
          address_fr: string
          address_en: string
          address_es: string
          working_hours_ar: string | null
          working_hours_fr: string | null
          working_hours_en: string | null
          working_hours_es: string | null
          facebook_url: string | null
          linkedin_url: string | null
          instagram_url: string | null
          twitter_url: string | null
          youtube_url: string | null
          google_analytics_id: string | null
          meta_title_ar: string | null
          meta_title_fr: string | null
          meta_title_en: string | null
          meta_title_es: string | null
          meta_description_ar: string | null
          meta_description_fr: string | null
          meta_description_en: string | null
          meta_description_es: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['company_settings']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['company_settings']['Insert']>
      }
      logos: {
        Row: {
          id: string
          logo_type: 'main' | 'dark' | 'light' | 'icon'
          logo_url: string
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['logos']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['logos']['Insert']>
      }
      projects: {
        Row: {
          id: string
          title_ar: string
          title_fr: string
          title_en: string
          title_es: string
          slug: string
          short_description_ar: string
          short_description_fr: string
          short_description_en: string
          short_description_es: string
          full_description_ar: string
          full_description_fr: string
          full_description_en: string
          full_description_es: string
          category: 'residential' | 'commercial' | 'industrial' | 'infrastructure'
          location_ar: string
          location_fr: string
          location_en: string
          location_es: string
          area: number | null
          duration: string | null
          year: number
          client_name: string | null
          project_value: number | null
          featured_image_url: string
          gallery_images: Json
          status: 'completed' | 'ongoing'
          is_featured: boolean
          order_index: number
          meta_title_ar: string | null
          meta_title_fr: string | null
          meta_title_en: string | null
          meta_title_es: string | null
          meta_description_ar: string | null
          meta_description_fr: string | null
          meta_description_en: string | null
          meta_description_es: string | null
          created_at: string
          updated_at: string
          published_at: string | null
        }
        Insert: Omit<Database['public']['Tables']['projects']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['projects']['Insert']>
      }
      services: {
        Row: {
          id: string
          title_ar: string
          title_fr: string
          title_en: string
          title_es: string
          slug: string
          description_ar: string
          description_fr: string
          description_en: string
          description_es: string
          icon: string
          image_url: string | null
          order_index: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['services']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['services']['Insert']>
      }
      team_members: {
        Row: {
          id: string
          name_ar: string
          name_fr: string
          name_en: string
          name_es: string
          position_ar: string
          position_fr: string
          position_en: string
          position_es: string
          bio_ar: string | null
          bio_fr: string | null
          bio_en: string | null
          bio_es: string | null
          photo_url: string
          order_index: number
          linkedin_url: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['team_members']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['team_members']['Insert']>
      }
      clients: {
        Row: {
          id: string
          name: string
          logo_url: string
          website_url: string | null
          category: 'public' | 'private' | 'international'
          order_index: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['clients']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['clients']['Insert']>
      }
      testimonials: {
        Row: {
          id: string
          client_name_ar: string
          client_name_fr: string
          client_name_en: string
          client_name_es: string
          client_position_ar: string
          client_position_fr: string
          client_position_en: string
          client_position_es: string
          testimonial_ar: string
          testimonial_fr: string
          testimonial_en: string
          testimonial_es: string
          client_photo_url: string | null
          rating: number
          project_id: string | null
          order_index: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['testimonials']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['testimonials']['Insert']>
      }
      jobs: {
        Row: {
          id: string
          title_ar: string
          title_fr: string
          title_en: string
          title_es: string
          department_ar: string
          department_fr: string
          department_en: string
          department_es: string
          location_ar: string
          location_fr: string
          location_en: string
          location_es: string
          employment_type: 'full-time' | 'part-time' | 'contract'
          description_ar: string
          description_fr: string
          description_en: string
          description_es: string
          requirements_ar: string
          requirements_fr: string
          requirements_en: string
          requirements_es: string
          benefits_ar: string | null
          benefits_fr: string | null
          benefits_en: string | null
          benefits_es: string | null
          deadline: string | null
          status: 'open' | 'closed'
          applications_count: number
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['jobs']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['jobs']['Insert']>
      }
      job_applications: {
        Row: {
          id: string
          job_id: string
          full_name: string
          email: string
          phone: string
          cv_url: string
          cover_letter: string | null
          status: 'new' | 'reviewing' | 'accepted' | 'rejected'
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['job_applications']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['job_applications']['Insert']>
      }
      blog_posts: {
        Row: {
          id: string
          title_ar: string
          title_fr: string
          title_en: string
          title_es: string
          slug: string
          excerpt_ar: string
          excerpt_fr: string
          excerpt_en: string
          excerpt_es: string
          content_ar: string
          content_fr: string
          content_en: string
          content_es: string
          featured_image_url: string
          category: 'news' | 'article' | 'case-study'
          author_id: string
          views_count: number
          status: 'draft' | 'published'
          meta_title_ar: string | null
          meta_title_fr: string | null
          meta_title_en: string | null
          meta_title_es: string | null
          meta_description_ar: string | null
          meta_description_fr: string | null
          meta_description_en: string | null
          meta_description_es: string | null
          published_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['blog_posts']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['blog_posts']['Insert']>
      }
      messages: {
        Row: {
          id: string
          name: string
          email: string
          phone: string
          company: string | null
          inquiry_type: string
          message: string
          attachment_url: string | null
          status: 'new' | 'read' | 'replied' | 'archived'
          admin_notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['messages']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['messages']['Insert']>
      }
      media: {
        Row: {
          id: string
          file_name: string
          file_url: string
          file_type: 'image' | 'pdf' | 'video'
          file_size: number
          folder: string
          alt_text_ar: string | null
          alt_text_fr: string | null
          alt_text_en: string | null
          alt_text_es: string | null
          uploaded_by: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['media']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['media']['Insert']>
      }
      profiles: {
        Row: {
          id: string
          full_name: string
          email: string
          role: 'super_admin' | 'content_manager' | 'editor' | 'support'
          avatar_url: string | null
          is_active: boolean
          last_login_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>
      }
    }
  }
}
