export type Giveaway = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  prize_description: string | null;
  starts_at: string | null;
  ends_at: string | null;
  is_active: boolean;
  whatsapp_url: string | null;
  instagram_url: string | null;
  website_url: string | null;
  hero_image_url: string | null;
  created_at: string;
};

export type Entry = {
  id: string;
  giveaway_id: string;
  email: string;
  newsletter_consent: boolean;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      giveaways: {
        Row: Giveaway;
        Insert: Omit<Giveaway, "id" | "created_at"> & {
          id?: string;
          created_at?: string;
          is_active?: boolean;
        };
        Update: Partial<Giveaway>;
        Relationships: [];
      };
      entries: {
        Row: Entry;
        Insert: {
          id?: string;
          giveaway_id: string;
          email: string;
          newsletter_consent?: boolean;
          created_at?: string;
        };
        Update: Partial<Entry>;
        Relationships: [
          {
            foreignKeyName: "entries_giveaway_id_fkey";
            columns: ["giveaway_id"];
            isOneToOne: false;
            referencedRelation: "giveaways";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
