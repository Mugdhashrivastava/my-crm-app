const STORAGE_KEYS = {
  contacts: 'crm_contacts',
  companies: 'crm_companies',
  deals: 'crm_deals',
  activities: 'crm_activities',
};

// Generic storage functions
const getFromStorage = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Contact functions
export const getContacts = () => getFromStorage(STORAGE_KEYS.contacts);
export const saveContacts = (contacts) => saveToStorage(STORAGE_KEYS.contacts, contacts);

export const addContact = (contact) => {
  const contacts = getContacts();
  const newContact = {
    ...contact,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  contacts.push(newContact);
  saveContacts(contacts);
  return newContact;
};

export const updateContact = (id, updates) => {
  const contacts = getContacts();
  const index = contacts.findIndex(c => c.id === id);
  if (index !== -1) {
    contacts[index] = { ...contacts[index], ...updates };
    saveContacts(contacts);
  }
};

export const deleteContact = (id) => {
  const contacts = getContacts().filter(c => c.id !== id);
  saveContacts(contacts);
};

// Company functions
export const getCompanies = () => getFromStorage(STORAGE_KEYS.companies);
export const saveCompanies = (companies) => saveToStorage(STORAGE_KEYS.companies, companies);

export const addCompany = (company) => {
  const companies = getCompanies();
  const newCompany = {
    ...company,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  companies.push(newCompany);
  saveCompanies(companies);
  return newCompany;
};

export const updateCompany = (id, updates) => {
  const companies = getCompanies();
  const index = companies.findIndex(c => c.id === id);
  if (index !== -1) {
    companies[index] = { ...companies[index], ...updates };
    saveCompanies(companies);
  }
};

export const deleteCompany = (id) => {
  const companies = getCompanies().filter(c => c.id !== id);
  saveCompanies(companies);
};

// Deal functions
export const getDeals = () => getFromStorage(STORAGE_KEYS.deals);
export const saveDeals = (deals) => saveToStorage(STORAGE_KEYS.deals, deals);

export const addDeal = (deal) => {
  const deals = getDeals();
  const newDeal = {
    ...deal,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  deals.push(newDeal);
  saveDeals(deals);
  return newDeal;
};

export const updateDeal = (id, updates) => {
  const deals = getDeals();
  const index = deals.findIndex(d => d.id === id);
  if (index !== -1) {
    deals[index] = { ...deals[index], ...updates };
    saveDeals(deals);
  }
};

export const deleteDeal = (id) => {
  const deals = getDeals().filter(d => d.id !== id);
  saveDeals(deals);
};

// Activity functions
export const getActivities = () => getFromStorage(STORAGE_KEYS.activities);
export const saveActivities = (activities) => saveToStorage(STORAGE_KEYS.activities, activities);

export const addActivity = (activity) => {
  const activities = getActivities();
  const newActivity = {
    ...activity,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  activities.push(newActivity);
  saveActivities(activities);
  return newActivity;
};

export const updateActivity = (id, updates) => {
  const activities = getActivities();
  const index = activities.findIndex(a => a.id === id);
  if (index !== -1) {
    activities[index] = { ...activities[index], ...updates };
    saveActivities(activities);
  }
};

export const deleteActivity = (id) => {
  const activities = getActivities().filter(a => a.id !== id);
  saveActivities(activities);
};