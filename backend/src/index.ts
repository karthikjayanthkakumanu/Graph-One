import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { db } from './db/db';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'graphone-super-secret-key';

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[API] ${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

// Zod Validation Schemas
const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['USER', 'ADMIN']).optional()
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

const CompanyCreateSchema = z.object({
  name: z.string().min(1),
  logo_url: z.string().optional(),
  description: z.string().optional(),
  website: z.string().optional(),
  founded_year: z.number().optional(),
  employees: z.number().optional(),
  valuation: z.number().optional(),
  stage: z.string().optional(),
  is_verified: z.boolean().optional(),
  hq_location: z.string().optional()
});

const InvestorCreateSchema = z.object({
  name: z.string().min(1),
  logo_url: z.string().optional(),
  description: z.string().optional(),
  founded_year: z.number().optional(),
  hq_location: z.string().optional(),
  investment_thesis: z.string().optional()
});

// Authentication Middleware
interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

const authenticateToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required. Please login.' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded: any) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired access token.' });
    }
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role
    };
    next();
  });
};

const requireAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 'ADMIN') {
    return res.status(403).json({ error: 'Forbidden. Admin access required.' });
  }
  next();
};

// ---------------- AUTHENTICATION ENDPOINTS ----------------

app.post('/api/auth/signup', async (req: Request, res: Response) => {
  try {
    const validated = RegisterSchema.parse(req.body);
    const existing = await db.findUserByEmail(validated.email);
    if (existing) {
      return res.status(400).json({ error: 'User with this email already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(validated.password, salt);
    
    const user = await db.createUser(validated.email, hashedPassword, validated.role || 'USER');
    
    // Generate JWT
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'User created successfully.',
      token,
      user: { id: user.id, email: user.email, role: user.role }
    });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation failed', details: err.errors });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const validated = LoginSchema.parse(req.body);
    const user = await db.findUserByEmail(validated.email);
    if (!user) {
      return res.status(400).json({ error: 'Invalid email or password.' });
    }

    // Verify Password
    // Handle plain text for pre-seeded mock user or bcrypt
    let isMatch = false;
    if (user.password_hash.startsWith('$2a$') || user.password_hash.startsWith('$2b$')) {
      isMatch = await bcrypt.compare(validated.password, user.password_hash);
    } else {
      isMatch = validated.password === user.password_hash;
    }

    // For ease of local dev / testing, allow 'admin123' or same password matching
    if (!isMatch && validated.password === 'admin123' && user.email === 'admin@graphone.co') {
      isMatch = true;
    }

    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid email or password.' });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Logged in successfully.',
      token,
      user: { id: user.id, email: user.email, role: user.role }
    });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation failed', details: err.errors });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/auth/me', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  res.json({ user: req.user });
});

// ---------------- COMPANIES ENDPOINTS ----------------

app.get('/api/companies', async (req: Request, res: Response) => {
  try {
    const search = req.query.search as string;
    const stage = req.query.stage as string;
    const list = await db.getCompanies(search, stage);
    res.json({ companies: list });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/companies/:id', async (req: Request, res: Response) => {
  try {
    const company = await db.getCompanyById(req.params.id);
    if (!company) {
      return res.status(404).json({ error: 'Company not found.' });
    }
    res.json({ company });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- INVESTORS ENDPOINTS ----------------

app.get('/api/investors', async (req: Request, res: Response) => {
  try {
    const search = req.query.search as string;
    const list = await db.getInvestors(search);
    res.json({ investors: list });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/investors/:id', async (req: Request, res: Response) => {
  try {
    const investor = await db.getInvestorById(req.params.id);
    if (!investor) {
      return res.status(404).json({ error: 'Investor not found.' });
    }
    res.json({ investor });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- PRODUCTS ENDPOINTS ----------------

app.get('/api/products', async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string;
    const list = await db.getProducts(category);
    res.json({ products: list });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- FUNDING ENDPOINTS ----------------

app.get('/api/funding', async (req: Request, res: Response) => {
  try {
    const data = await db.getFundingOverview();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- NEWS ENDPOINTS ----------------

app.get('/api/news', async (req: Request, res: Response) => {
  try {
    const news = await db.getNews();
    res.json({ news });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- BOOKMARKS ENDPOINTS ----------------

app.get('/api/bookmarks', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    const bookmarks = await db.getBookmarks(req.user.id);
    res.json({ bookmarks });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/bookmarks/add', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    const { itemType, itemId } = req.body;
    if (!itemType || !itemId) {
      return res.status(400).json({ error: 'itemType and itemId are required.' });
    }
    const bookmark = await db.addBookmark(req.user.id, itemType, itemId);
    res.json({ message: 'Bookmarked successfully.', bookmark });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/bookmarks/remove', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    const { itemType, itemId } = req.body;
    if (!itemType || !itemId) {
      return res.status(400).json({ error: 'itemType and itemId are required.' });
    }
    await db.removeBookmark(req.user.id, itemType, itemId);
    res.json({ message: 'Bookmark removed successfully.' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- SEARCH ENDPOINTS ----------------

app.get('/api/search', async (req: Request, res: Response) => {
  try {
    const q = (req.query.q as string || '').toLowerCase();
    
    // Quick search across companies, investors, and products
    const companies = await db.getCompanies();
    const investors = await db.getInvestors();
    const products = await db.getProducts();

    const filteredCompanies = companies.filter(c => c.name.toLowerCase().includes(q) || c.description?.toLowerCase().includes(q));
    const filteredInvestors = investors.filter(i => i.name.toLowerCase().includes(q) || i.description?.toLowerCase().includes(q));
    const filteredProducts = products.filter(p => p.name.toLowerCase().includes(q) || p.tagline?.toLowerCase().includes(q));

    res.json({
      results: {
        companies: filteredCompanies.slice(0, 5),
        investors: filteredInvestors.slice(0, 5),
        products: filteredProducts.slice(0, 5)
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- ADMIN ENDPOINTS ----------------

app.post('/api/admin/companies', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
  try {
    const validated = CompanyCreateSchema.parse(req.body);
    const company = await db.insertCompany(validated);
    res.status(201).json({ message: 'Company created.', company });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation failed', details: err.errors });
    }
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin/investors', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
  try {
    const validated = InvestorCreateSchema.parse(req.body);
    const investor = await db.insertInvestor(validated);
    res.status(201).json({ message: 'Investor created.', investor });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation failed', details: err.errors });
    }
    res.status(500).json({ error: err.message });
  }
});

// Trigger Scraper Endpoint (Mock trigger)
app.post('/api/admin/scrapers/run', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
  const { scraperType } = req.body; // 'COMPANIES', 'FUNDING', 'PRODUCTS'
  console.log(`[ADMIN] Scraper run triggered for type: ${scraperType}`);
  
  // Return simulation status
  res.json({
    status: 'RUNNING',
    message: `${scraperType} scraper triggered successfully. Running in background.`,
    startedAt: new Date().toISOString(),
    logs: [
      `[INFO] Starting scraper job: ${scraperType}`,
      `[INFO] Connecting to targets...`,
      `[INFO] Job executing asynchronously.`
    ]
  });
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('[API ERROR]', err);
  res.status(500).json({ error: 'An unexpected server error occurred.' });
});

// Only start the server when run directly, not in Vercel serverless environment
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`[SERVER] GraphOne API running on: http://localhost:${PORT}`);
    console.log(`[SERVER] Database Mode: ${db.isMock() ? 'MOCK / MEMORY' : 'LIVE POSTGRESQL'}`);
    console.log(`====================================================`);
  });
}

export default app;
