// Type definitions for JSDoc comments

/**
 * @typedef {Object} Contact
 * @property {string} id
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} email
 * @property {string} phone
 * @property {string} company
 * @property {string} position
 * @property {'lead' | 'prospect' | 'customer'} status
 * @property {string} createdAt
 * @property {string} [lastContact]
 * @property {string} [notes]
 */

/**
 * @typedef {Object} Company
 * @property {string} id
 * @property {string} name
 * @property {string} industry
 * @property {string} size
 * @property {string} [website]
 * @property {string} [phone]
 * @property {string} [email]
 * @property {string} [address]
 * @property {'prospect' | 'client' | 'partner'} status
 * @property {string} createdAt
 * @property {string} [notes]
 */

/**
 * @typedef {Object} Deal
 * @property {string} id
 * @property {string} title
 * @property {string} contactId
 * @property {string} companyId
 * @property {number} value
 * @property {'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost'} stage
 * @property {number} probability
 * @property {string} expectedCloseDate
 * @property {string} createdAt
 * @property {string} [notes]
 */

/**
 * @typedef {Object} Activity
 * @property {string} id
 * @property {'call' | 'email' | 'meeting' | 'task' | 'note'} type
 * @property {string} title
 * @property {string} [description]
 * @property {string} [contactId]
 * @property {string} [companyId]
 * @property {string} [dealId]
 * @property {string} [dueDate]
 * @property {boolean} completed
 * @property {string} createdAt
 */

/**
 * @typedef {Object} DashboardStats
 * @property {number} totalContacts
 * @property {number} totalCompanies
 * @property {number} activeDeals
 * @property {number} totalRevenue
 * @property {Activity[]} recentActivities
 */

export {};