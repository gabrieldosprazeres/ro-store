export type OrderStatus = "pending" | "paid" | "cancelled" | "refunded";
export type ProductCategory = "script_npc" | "plugin_cpp" | "visual_mod";
export type EmulatorType = "rathena" | "hercules" | "both";
export type UserRole = "customer" | "admin";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  cpf: string | null;
  discord_id: string | null;
  discord_username: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  category: ProductCategory;
  emulator: EmulatorType;
  compatibility: {
    hexed_date?: string;
    install_type?: string;
    requirements?: string;
    client_version?: string;
  };
  images: string[];
  video_url: string | null;
  file_path: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  product_id: string;
  product_title: string;
  amount: number;
  status: OrderStatus;
  payment_id: string | null;
  payment_method: string;
  terms_accepted_at: string | null;
  terms_ip: string | null;
  paid_at: string | null;
  cancelled_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface License {
  id: string;
  order_id: string;
  license_key: string;
  bound_ip: string | null;
  ip_changed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Download {
  id: string;
  order_id: string;
  user_id: string;
  ip_address: string;
  user_agent: string | null;
  downloaded_at: string;
}

export interface AuditLog {
  id: string;
  user_id: string | null;
  action: string;
  entity: string;
  entity_id: string | null;
  metadata: Record<string, unknown>;
  ip_address: string | null;
  created_at: string;
}

// Joined types for queries
export interface OrderWithProduct extends Order {
  products: Product;
}

export interface OrderWithLicense extends Order {
  licenses: License | null;
}

export interface OrderWithDetails extends Order {
  products: Product;
  licenses: License | null;
  downloads: { count: number }[];
}
