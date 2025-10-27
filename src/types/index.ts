export interface User {
  id: number;
  username: string;
  email: string;
  is_manager: boolean;
  created_at: string;
}

export interface AttendanceRecord {
  id: number;
  user_id: number;
  username: string;
  check_in_time: string;
  check_out_time: string | null;
  tiredness_score: number;
  s3_image_url_check_in: string | null;
  is_checked_in: boolean;
  created_at: string;
  latitude?: number;
  longitude?: number;

}

export interface AttendanceStats {
  total_records: number;
  average_tiredness: number;
  tiredness_distribution: {
    'low (0-0.3)': number;
    'medium (0.3-0.7)': number;
    'high (0.7-1.0)': number;
  };
  daily_stats: Array<{
    date: string;
    count: number;
    avg_tiredness: number;
  }>;
}

export interface LoginRequest {
  username: string;
  password: string;
  client_type:string
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  is_manager?: boolean;
  client_type:string
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface AttendanceFilters {
  page?: number;
  per_page?: number;
  start_date?: string;
  end_date?: string;
  min_tiredness?: number;
  max_tiredness?: number;
  user_id?: number;
}
