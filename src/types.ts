/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  department: 'Leadership' | 'Creative' | 'Marketing' | 'Tech';
  bio?: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  logoText: string;
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
}

export interface Accolade {
  id: string;
  metric: string;
  label: string;
  sublabel: string;
}

export interface Spearhead {
  id: string;
  name: string;
  role: string;
  description: string;
  photoUrl: string;
}
