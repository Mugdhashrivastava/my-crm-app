export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  status: 'lead' | 'prospect' | 'customer';
  createdAt: string;
  lastContact?: string;
  notes?: string;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  size: string;
  website?: string;
  phone?: string;
  email?: string;
  address?: string;
  status: 'prospect' | 'client' | 'partner';
  createdAt: string;
  notes?: string;
}

export interface Deal {
  id: string;
  title: string;
  contactId: string;
  companyId: string;
  value: number;
  stage: 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost';
  probability: number;
  expectedCloseDate: string;
  createdAt: string;
  notes?: string;
}

export interface Activity {
  id: string;
  type: 'call' | 'email' | 'meeting' | 'task' | 'note';
  title: string;
  description?: string;
  contactId?: string;
  companyId?: string;
  dealId?: string;
  dueDate?: string;
  completed: boolean;
  createdAt: string;
}

export interface DashboardStats {
  totalContacts: number;
  totalCompanies: number;
  activeDeals: number;
  totalRevenue: number;
  recentActivities: Activity[];
}