export interface User {
  id: string;
  email: string;
  name: string;
  firstName?: string;
  lastName?: string;
  role: 'client' | 'technician' | 'admin' | 'quality-manager';
  phone?: string;
  company?: string;
  department?: string;
  position?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  lastLogin?: Date;
  permissions: string[];
  avatar?: string;
  signature?: string;
  certifications?: string[];
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface UserCreate {
  email: string;
  name: string;
  firstName?: string;
  lastName?: string;
  role: 'client' | 'technician' | 'admin' | 'quality-manager';
  phone?: string;
  company?: string;
  department?: string;
  position?: string;
  avatar?: File;
  certifications?: string[];
}
