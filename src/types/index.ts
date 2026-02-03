// Definiciones globales de tipos

export interface User {
  id: string;
  email: string;
  role: 'collector' | 'shop_owner';
}

export interface Shop {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
}