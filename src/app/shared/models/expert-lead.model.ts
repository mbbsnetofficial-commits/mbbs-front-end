export interface ExpertLead {
  _id?: string;
  phone: string;
  country_code?: string;
  full_phone?: string;
  source?: string;
  status?: 'pending' | 'contacted' | 'in_discussion' | 'converted' | 'closed' | string;
  notes?: string;
  ip_address?: string;
  user_agent?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ExpertLeadResponse {
  status: string;
  message: string;
  data?: ExpertLead;
}

export interface AdminExpertLeadsResponse {
  status: string;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: ExpertLead[];
}
