const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const getHeaders = () => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return headers;
};

export const api = {
  // Auth
  async signup(data: any) {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Signup failed');
    return result;
  },

  async login(data: any) {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Login failed');
    return result;
  },

  async getMe() {
    const res = await fetch(`${BASE_URL}/auth/me`, {
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error('Failed to get user profile');
    return res.json();
  },

  // Companies
  async getCompanies(search?: string, stage?: string) {
    let url = `${BASE_URL}/companies`;
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (stage) params.append('stage', stage);
    if (params.toString()) url += `?${params.toString()}`;

    const res = await fetch(url, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch companies');
    return res.json();
  },

  async getCompanyById(id: string) {
    const res = await fetch(`${BASE_URL}/companies/${id}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch company details');
    return res.json();
  },

  // Investors
  async getInvestors(search?: string) {
    let url = `${BASE_URL}/investors`;
    if (search) {
      url += `?search=${encodeURIComponent(search)}`;
    }
    const res = await fetch(url, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch investors');
    return res.json();
  },

  async getInvestorById(id: string) {
    const res = await fetch(`${BASE_URL}/investors/${id}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch investor profile');
    return res.json();
  },

  // Products
  async getProducts(category?: string) {
    let url = `${BASE_URL}/products`;
    if (category) {
      url += `?category=${encodeURIComponent(category)}`;
    }
    const res = await fetch(url, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  },

  // Funding Analytics
  async getFunding() {
    const res = await fetch(`${BASE_URL}/funding`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch funding statistics');
    return res.json();
  },

  // News
  async getNews() {
    const res = await fetch(`${BASE_URL}/news`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch news feed');
    return res.json();
  },

  // Global Search
  async globalSearch(q: string) {
    const res = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(q)}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to perform global search');
    return res.json();
  },

  // Bookmarks
  async getBookmarks() {
    const res = await fetch(`${BASE_URL}/bookmarks`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch bookmarks');
    return res.json();
  },

  async addBookmark(itemType: string, itemId: string) {
    const res = await fetch(`${BASE_URL}/bookmarks/add`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ itemType, itemId }),
    });
    if (!res.ok) throw new Error('Failed to add bookmark');
    return res.json();
  },

  async removeBookmark(itemType: string, itemId: string) {
    const res = await fetch(`${BASE_URL}/bookmarks/remove`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ itemType, itemId }),
    });
    if (!res.ok) throw new Error('Failed to remove bookmark');
    return res.json();
  },

  // Admin APIs
  async createCompany(data: any) {
    const res = await fetch(`${BASE_URL}/admin/companies`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Failed to create company');
    return result;
  },

  async createInvestor(data: any) {
    const res = await fetch(`${BASE_URL}/admin/investors`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Failed to create investor');
    return result;
  },

  async triggerScraper(scraperType: string) {
    const res = await fetch(`${BASE_URL}/admin/scrapers/run`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ scraperType }),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Failed to trigger scraper');
    return result;
  }
};
