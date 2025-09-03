import { Contact, Company, Deal, Activity } from '../types';

const STORAGE_KEYS = {
  contacts: 'crm_contacts',
  companies: 'crm_companies',
  deals: 'crm_deals',
  activities: 'crm_activities',
};

// Generic storage functions
const getFromStorage = <T>(key: string): T[] => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveToStorage = <T>(key: string, data: T[]): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Contact functions
export const getContacts = (): Contact[] => getFromStorage(STORAGE_KEYS.contacts);
export const saveContacts = (contacts: Contact[]): void => saveToStorage(STORAGE_KEYS.contacts, contacts);

export const addContact = (contact: Omit<Contact, 'id' | 'createdAt'>): Contact => {
  const contacts = getContacts();
  const newContact: Contact = {
    ...contact,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  contacts.push(newContact);
  saveContacts(contacts);
  return newContact;
};

export const updateContact = (id: string, updates: Partial<Contact>): void => {
  const contacts = getContacts();
  const index = contacts.findIndex(c => c.id === id);
  if (index !== -1) {
    contacts[index] = { ...contacts[index], ...updates };
    saveContacts(contacts);
  }
};

export const deleteContact = (id: string): void => {
  const contacts = getContacts().filter(c => c.id !== id);
  saveContacts(contacts);
};

// Company functions
export const getCompanies = (): Company[] => getFromStorage(STORAGE_KEYS.companies);
export const saveCompanies = (companies: Company[]): void => saveToStorage(STORAGE_KEYS.companies, companies);

export const addCompany = (company: Omit<Company, 'id' | 'createdAt'>): Company => {
  const companies = getCompanies();
  const newCompany: Company = {
    ...company,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  companies.push(newCompany);
  saveCompanies(companies);
  return newCompany;
};

export const updateCompany = (id: string, updates: Partial<Company>): void => {
  const companies = getCompanies();
  const index = companies.findIndex(c => c.id === id);
  if (index !== -1) {
    companies[index] = { ...companies[index], ...updates };
    saveCompanies(companies);
  }
};

export const deleteCompany = (id: string): void => {
  const companies = getCompanies().filter(c => c.id !== id);
  saveCompanies(companies);
};

// Deal functions
export const getDeals = (): Deal[] => getFromStorage(STORAGE_KEYS.deals);
export const saveDeals = (deals: Deal[]): void => saveToStorage(STORAGE_KEYS.deals, deals);

export const addDeal = (deal: Omit<Deal, 'id' | 'createdAt'>): Deal => {
  const deals = getDeals();
  const newDeal: Deal = {
    ...deal,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  deals.push(newDeal);
  saveDeals(deals);
  return newDeal;
};

export const updateDeal = (id: string, updates: Partial<Deal>): void => {
  const deals = getDeals();
  const index = deals.findIndex(d => d.id === id);
  if (index !== -1) {
    deals[index] = { ...deals[index], ...updates };
    saveDeals(deals);
  }
};

export const deleteDeal = (id: string): void => {
  const deals = getDeals().filter(d => d.id !== id);
  saveDeals(deals);
};

// Activity functions
export const getActivities = (): Activity[] => getFromStorage(STORAGE_KEYS.activities);
export const saveActivities = (activities: Activity[]): void => saveToStorage(STORAGE_KEYS.activities, activities);

export const addActivity = (activity: Omit<Activity, 'id' | 'createdAt'>): Activity => {
  const activities = getActivities();
  const newActivity: Activity = {
    ...activity,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  activities.push(newActivity);
  saveActivities(activities);
  return newActivity;
};

export const updateActivity = (id: string, updates: Partial<Activity>): void => {
  const activities = getActivities();
  const index = activities.findIndex(a => a.id === id);
  if (index !== -1) {
    activities[index] = { ...activities[index], ...updates };
    saveActivities(activities);
  }
};

export const deleteActivity = (id: string): void => {
  const activities = getActivities().filter(a => a.id !== id);
  saveActivities(activities);
};