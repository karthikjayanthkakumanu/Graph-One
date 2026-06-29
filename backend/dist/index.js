"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv = __importStar(require("dotenv"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const zod_1 = require("zod");
const db_1 = require("./db/db");
dotenv.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'graphone-super-secret-key';
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Request logging middleware
app.use((req, res, next) => {
    console.log(`[API] ${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
});
// Zod Validation Schemas
const RegisterSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6),
    role: zod_1.z.enum(['USER', 'ADMIN']).optional()
});
const LoginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string()
});
const CompanyCreateSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    logo_url: zod_1.z.string().optional(),
    description: zod_1.z.string().optional(),
    website: zod_1.z.string().optional(),
    founded_year: zod_1.z.number().optional(),
    employees: zod_1.z.number().optional(),
    valuation: zod_1.z.number().optional(),
    stage: zod_1.z.string().optional(),
    is_verified: zod_1.z.boolean().optional(),
    hq_location: zod_1.z.string().optional()
});
const InvestorCreateSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    logo_url: zod_1.z.string().optional(),
    description: zod_1.z.string().optional(),
    founded_year: zod_1.z.number().optional(),
    hq_location: zod_1.z.string().optional(),
    investment_thesis: zod_1.z.string().optional()
});
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ error: 'Access token required. Please login.' });
    }
    jsonwebtoken_1.default.verify(token, JWT_SECRET, (err, decoded) => {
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
const requireAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== 'ADMIN') {
        return res.status(403).json({ error: 'Forbidden. Admin access required.' });
    }
    next();
};
// ---------------- AUTHENTICATION ENDPOINTS ----------------
app.post('/api/auth/signup', async (req, res) => {
    try {
        const validated = RegisterSchema.parse(req.body);
        const existing = await db_1.db.findUserByEmail(validated.email);
        if (existing) {
            return res.status(400).json({ error: 'User with this email already exists.' });
        }
        const salt = await bcryptjs_1.default.genSalt(10);
        const hashedPassword = await bcryptjs_1.default.hash(validated.password, salt);
        const user = await db_1.db.createUser(validated.email, hashedPassword, validated.role || 'USER');
        // Generate JWT
        const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
        res.status(201).json({
            message: 'User created successfully.',
            token,
            user: { id: user.id, email: user.email, role: user.role }
        });
    }
    catch (err) {
        if (err instanceof zod_1.z.ZodError) {
            return res.status(400).json({ error: 'Validation failed', details: err.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
});
app.post('/api/auth/login', async (req, res) => {
    try {
        const validated = LoginSchema.parse(req.body);
        const user = await db_1.db.findUserByEmail(validated.email);
        if (!user) {
            return res.status(400).json({ error: 'Invalid email or password.' });
        }
        // Verify Password
        // Handle plain text for pre-seeded mock user or bcrypt
        let isMatch = false;
        if (user.password_hash.startsWith('$2a$') || user.password_hash.startsWith('$2b$')) {
            isMatch = await bcryptjs_1.default.compare(validated.password, user.password_hash);
        }
        else {
            isMatch = validated.password === user.password_hash;
        }
        // For ease of local dev / testing, allow 'admin123' or same password matching
        if (!isMatch && validated.password === 'admin123' && user.email === 'admin@graphone.co') {
            isMatch = true;
        }
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid email or password.' });
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
        res.json({
            message: 'Logged in successfully.',
            token,
            user: { id: user.id, email: user.email, role: user.role }
        });
    }
    catch (err) {
        if (err instanceof zod_1.z.ZodError) {
            return res.status(400).json({ error: 'Validation failed', details: err.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
});
app.get('/api/auth/me', authenticateToken, async (req, res) => {
    res.json({ user: req.user });
});
// ---------------- COMPANIES ENDPOINTS ----------------
app.get('/api/companies', async (req, res) => {
    try {
        const search = req.query.search;
        const stage = req.query.stage;
        const list = await db_1.db.getCompanies(search, stage);
        res.json({ companies: list });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.get('/api/companies/:id', async (req, res) => {
    try {
        const company = await db_1.db.getCompanyById(req.params.id);
        if (!company) {
            return res.status(404).json({ error: 'Company not found.' });
        }
        res.json({ company });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// ---------------- INVESTORS ENDPOINTS ----------------
app.get('/api/investors', async (req, res) => {
    try {
        const search = req.query.search;
        const list = await db_1.db.getInvestors(search);
        res.json({ investors: list });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.get('/api/investors/:id', async (req, res) => {
    try {
        const investor = await db_1.db.getInvestorById(req.params.id);
        if (!investor) {
            return res.status(404).json({ error: 'Investor not found.' });
        }
        res.json({ investor });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// ---------------- PRODUCTS ENDPOINTS ----------------
app.get('/api/products', async (req, res) => {
    try {
        const category = req.query.category;
        const list = await db_1.db.getProducts(category);
        res.json({ products: list });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// ---------------- FUNDING ENDPOINTS ----------------
app.get('/api/funding', async (req, res) => {
    try {
        const data = await db_1.db.getFundingOverview();
        res.json(data);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// ---------------- NEWS ENDPOINTS ----------------
app.get('/api/news', async (req, res) => {
    try {
        const news = await db_1.db.getNews();
        res.json({ news });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// ---------------- BOOKMARKS ENDPOINTS ----------------
app.get('/api/bookmarks', authenticateToken, async (req, res) => {
    try {
        if (!req.user)
            return res.status(401).json({ error: 'Unauthorized' });
        const bookmarks = await db_1.db.getBookmarks(req.user.id);
        res.json({ bookmarks });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.post('/api/bookmarks/add', authenticateToken, async (req, res) => {
    try {
        if (!req.user)
            return res.status(401).json({ error: 'Unauthorized' });
        const { itemType, itemId } = req.body;
        if (!itemType || !itemId) {
            return res.status(400).json({ error: 'itemType and itemId are required.' });
        }
        const bookmark = await db_1.db.addBookmark(req.user.id, itemType, itemId);
        res.json({ message: 'Bookmarked successfully.', bookmark });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.post('/api/bookmarks/remove', authenticateToken, async (req, res) => {
    try {
        if (!req.user)
            return res.status(401).json({ error: 'Unauthorized' });
        const { itemType, itemId } = req.body;
        if (!itemType || !itemId) {
            return res.status(400).json({ error: 'itemType and itemId are required.' });
        }
        await db_1.db.removeBookmark(req.user.id, itemType, itemId);
        res.json({ message: 'Bookmark removed successfully.' });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// ---------------- SEARCH ENDPOINTS ----------------
app.get('/api/search', async (req, res) => {
    try {
        const q = (req.query.q || '').toLowerCase();
        // Quick search across companies, investors, and products
        const companies = await db_1.db.getCompanies();
        const investors = await db_1.db.getInvestors();
        const products = await db_1.db.getProducts();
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
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// ---------------- ADMIN ENDPOINTS ----------------
app.post('/api/admin/companies', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const validated = CompanyCreateSchema.parse(req.body);
        const company = await db_1.db.insertCompany(validated);
        res.status(201).json({ message: 'Company created.', company });
    }
    catch (err) {
        if (err instanceof zod_1.z.ZodError) {
            return res.status(400).json({ error: 'Validation failed', details: err.errors });
        }
        res.status(500).json({ error: err.message });
    }
});
app.post('/api/admin/investors', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const validated = InvestorCreateSchema.parse(req.body);
        const investor = await db_1.db.insertInvestor(validated);
        res.status(201).json({ message: 'Investor created.', investor });
    }
    catch (err) {
        if (err instanceof zod_1.z.ZodError) {
            return res.status(400).json({ error: 'Validation failed', details: err.errors });
        }
        res.status(500).json({ error: err.message });
    }
});
// Trigger Scraper Endpoint (Mock trigger)
app.post('/api/admin/scrapers/run', authenticateToken, requireAdmin, async (req, res) => {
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
app.use((err, req, res, next) => {
    console.error('[API ERROR]', err);
    res.status(500).json({ error: 'An unexpected server error occurred.' });
});
// Only start the server when run directly, not in Vercel serverless environment
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`====================================================`);
        console.log(`[SERVER] GraphOne API running on: http://localhost:${PORT}`);
        console.log(`[SERVER] Database Mode: ${db_1.db.isMock() ? 'MOCK / MEMORY' : 'LIVE POSTGRESQL'}`);
        console.log(`====================================================`);
    });
}
exports.default = app;
