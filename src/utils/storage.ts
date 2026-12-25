import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';
import type { PortfolioData, SavedInquiry } from '../types/portfolio';
import { parsePortfolioJson } from './portfolio';

export const PORTFOLIO_STORAGE_KEY = 'rishika_portfolio_data_v1';
export const INQUIRIES_STORAGE_KEY = 'rishika_portfolio_inquiries_v1';

export function loadPortfolioData(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = parsePortfolioJson(raw);
    return parsed ?? DEFAULT_PORTFOLIO;
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export function savePortfolioData(data: PortfolioData): void {
  try {
    window.localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function clearPortfolioData(): void {
  try {
    window.localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}

export function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as SavedInquiry[]) : [];
  } catch {
    return [];
  }
}

export function saveInquiries(inquiries: SavedInquiry[]): void {
  try {
    window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
  } catch {
    // Ignore storage errors gracefully
  }
}
