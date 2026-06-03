export const ADMIN_EMAIL = "sadilapunchihewa03@gmail.com";

export const normalizeEmail = (email = "") => email.trim().toLowerCase();

export const isAdminEmail = (email) => normalizeEmail(email) === ADMIN_EMAIL;
