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
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
const pg_1 = require("pg");
const dotenv = __importStar(require("dotenv"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
dotenv.config();
// Load local mock seed data
const SEED_DATA_PATH = path.join(__dirname, 'seedData.json');
let seedData = {
    companies: [],
    founders: [],
    investors: [],
    products: [],
    funding_rounds: [],
    news: [],
    jobs: []
};
try {
    if (fs.existsSync(SEED_DATA_PATH)) {
        const raw = fs.readFileSync(SEED_DATA_PATH, 'utf-8');
        seedData = JSON.parse(raw);
        console.log(`[DB] Successfully loaded ${seedData.companies.length} companies, ${seedData.investors.length} investors, ${seedData.funding_rounds.length} funding rounds from seed JSON.`);
    }
}
catch (err) {
    console.error('[DB] Failed to load seed JSON file, running with empty defaults:', err);
}
// In-Memory Database Mode flag
let isMockMode = true;
let pool = null;
// Try to initialize Postgres pool
const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/graphone';
console.log(`[DB] Attempting connection to: ${connectionString.replace(/:([^@:]+)@/, ':****@')}`);
try {
    pool = new pg_1.Pool({
        connectionString,
        connectionTimeoutMillis: 5000 // fail fast in 5 seconds
    });
    // Verify connection
    pool.query('SELECT NOW()', (err, res) => {
        if (err) {
            console.warn('------------------------------------------------------------');
            console.warn('[DB] WARNING: PostgreSQL connection failed.');
            console.warn(`[DB] Error details: ${err.message}`);
            console.warn('[DB] App is falling back to in-memory MOCK DATABASE MODE.');
            console.warn('[DB] You can still run signup, login, bookmarking, and search.');
            console.warn('------------------------------------------------------------');
            isMockMode = true;
        }
        else {
            console.log(`[DB] Connected to PostgreSQL successfully at: ${res.rows[0].now}`);
            isMockMode = false;
            // Initialize schema if running live
            initializeLiveDatabase();
        }
    });
}
catch (e) {
    console.warn('[DB] Failed to initialize pg Pool. Falling back to Mock Mode.', e.message);
    isMockMode = true;
}
// Function to run schema.sql on live DB if connected
async function initializeLiveDatabase() {
    if (!pool)
        return;
    try {
        const schemaPath = path.join(__dirname, 'schema.sql');
        if (fs.existsSync(schemaPath)) {
            const sql = fs.readFileSync(schemaPath, 'utf-8');
            await pool.query(sql);
            console.log('[DB] Live database schema initialized successfully.');
            // Check if seeded
            const countRes = await pool.query('SELECT COUNT(*) FROM companies');
            if (parseInt(countRes.rows[0].count, 10) === 0) {
                console.log('[DB] Live database is empty. Seeding data...');
                await seedLiveDatabase();
            }
        }
    }
    catch (err) {
        console.error('[DB] Error initializing live database schema:', err.message);
    }
}
// Function to seed live database from JSON data
async function seedLiveDatabase() {
    if (!pool)
        return;
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        // Seed Companies
        for (const company of seedData.companies) {
            await client.query(`INSERT INTO companies (id, name, logo_url, description, website, founded_year, employees, valuation, stage, is_verified, hq_location)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) ON CONFLICT (id) DO NOTHING`, [company.id, company.name, company.logo_url, company.description, company.website, company.founded_year, company.employees, company.valuation, company.stage, company.is_verified, company.hq_location]);
        }
        // Seed Founders
        for (const founder of seedData.founders) {
            await client.query(`INSERT INTO founders (name, avatar_url, bio, company_id) VALUES ($1, $2, $3, $4)`, [founder.name, founder.avatar_url, founder.bio, founder.company_id]);
        }
        // Seed Investors
        for (const inv of seedData.investors) {
            await client.query(`INSERT INTO investors (id, name, logo_url, description, founded_year, hq_location, investment_thesis, co_investor_network, stage_evolution)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) ON CONFLICT (id) DO NOTHING`, [inv.id, inv.name, inv.logo_url, inv.description, inv.founded_year, inv.hq_location, inv.investment_thesis, JSON.stringify(inv.co_investor_network), JSON.stringify(inv.stage_evolution)]);
        }
        // Seed Products
        for (const prod of seedData.products) {
            await client.query(`INSERT INTO products (id, name, tagline, description, logo_url, category, pricing_model, rating, company_id)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) ON CONFLICT (id) DO NOTHING`, [prod.id, prod.name, prod.tagline, prod.description, prod.logo_url, prod.category, prod.pricing_model, prod.rating, prod.company_id]);
        }
        // Seed Funding Rounds and Investments
        for (const round of seedData.funding_rounds) {
            await client.query(`INSERT INTO funding_rounds (id, company_id, amount, stage, announced_date, valuation_at_round)
         VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (id) DO NOTHING`, [round.id, round.company_id, round.amount, round.stage, round.announced_date, round.valuation_at_round]);
            if (round.investors) {
                for (const inv of round.investors) {
                    await client.query(`INSERT INTO investments (funding_round_id, investor_id, is_lead) VALUES ($1, $2, $3)`, [round.id, inv.id, inv.is_lead]);
                }
            }
        }
        // Seed News
        for (const newsItem of seedData.news) {
            await client.query(`INSERT INTO news (title, summary, url, source, published_at, company_id) VALUES ($1, $2, $3, $4, $5, $6)`, [newsItem.title, newsItem.summary, newsItem.url, newsItem.source, newsItem.published_at, newsItem.company_id]);
        }
        // Seed Jobs
        for (const job of seedData.jobs) {
            await client.query(`INSERT INTO jobs (title, company_id, location, salary_range) VALUES ($1, $2, $3, $4)`, [job.title, job.company_id, job.location, job.salary_range]);
        }
        await client.query('COMMIT');
        console.log('[DB] Seeding finished successfully in live database.');
    }
    catch (err) {
        await client.query('ROLLBACK');
        console.error('[DB] Seeding failed, rolled back changes:', err.message);
    }
    finally {
        client.release();
    }
}
// In-Memory user store for mock mode
const mockUsers = [
    {
        id: "u1b975aa-43d5-45d2-9694-df7643f8e578",
        email: "admin@graphone.co",
        password_hash: "$2a$10$abcdefghijklmnopqrstuvwx.1234567890abcdefghijklm", // pre-hashed demo password
        role: "ADMIN"
    }
];
const mockBookmarks = [];
// Exported Database Services
exports.db = {
    isMock: () => isMockMode,
    // Authentication
    findUserByEmail: async (email) => {
        if (!isMockMode && pool) {
            const res = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
            return res.rows[0] || null;
        }
        return mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
    },
    createUser: async (email, passwordHash, role = 'USER') => {
        const newUser = {
            id: `u-${Math.random().toString(36).substr(2, 9)}`,
            email,
            password_hash: passwordHash,
            role,
            created_at: new Date()
        };
        if (!isMockMode && pool) {
            const res = await pool.query('INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING *', [email, passwordHash, role]);
            return res.rows[0];
        }
        mockUsers.push(newUser);
        return newUser;
    },
    // Companies
    getCompanies: async (search, stage) => {
        if (!isMockMode && pool) {
            let query = 'SELECT * FROM companies WHERE 1=1';
            const params = [];
            if (search) {
                params.push(`%${search}%`);
                query += ` AND name ILIKE $${params.length}`;
            }
            if (stage) {
                params.push(stage);
                query += ` AND stage = $${params.length}`;
            }
            query += ' ORDER BY valuation DESC';
            const res = await pool.query(query, params);
            return res.rows;
        }
        let list = [...seedData.companies];
        if (search) {
            list = list.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
        }
        if (stage) {
            list = list.filter(c => c.stage.toLowerCase() === stage.toLowerCase());
        }
        return list.sort((a, b) => b.valuation - a.valuation);
    },
    getCompanyById: async (id) => {
        if (!isMockMode && pool) {
            const compRes = await pool.query('SELECT * FROM companies WHERE id = $1', [id]);
            if (compRes.rows.length === 0)
                return null;
            const foundersRes = await pool.query('SELECT * FROM founders WHERE company_id = $1', [id]);
            const productsRes = await pool.query('SELECT * FROM products WHERE company_id = $1', [id]);
            const roundsRes = await pool.query('SELECT * FROM funding_rounds WHERE company_id = $1 ORDER BY announced_date DESC', [id]);
            const newsRes = await pool.query('SELECT * FROM news WHERE company_id = $1 ORDER BY published_at DESC', [id]);
            const jobsRes = await pool.query('SELECT * FROM jobs WHERE company_id = $1', [id]);
            return {
                ...compRes.rows[0],
                founders: foundersRes.rows,
                products: productsRes.rows,
                funding_rounds: roundsRes.rows,
                news: newsRes.rows,
                jobs: jobsRes.rows
            };
        }
        const company = seedData.companies.find((c) => c.id === id);
        if (!company)
            return null;
        return {
            ...company,
            founders: seedData.founders.filter((f) => f.company_id === id),
            products: seedData.products.filter((p) => p.company_id === id),
            funding_rounds: seedData.funding_rounds.filter((r) => r.company_id === id),
            news: seedData.news.filter((n) => n.company_id === id),
            jobs: seedData.jobs.filter((j) => j.company_id === id)
        };
    },
    // Investors
    getInvestors: async (search) => {
        if (!isMockMode && pool) {
            let query = 'SELECT * FROM investors WHERE 1=1';
            const params = [];
            if (search) {
                params.push(`%${search}%`);
                query += ` AND name ILIKE $${params.length}`;
            }
            const res = await pool.query(query, params);
            return res.rows;
        }
        let list = [...seedData.investors];
        if (search) {
            list = list.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));
        }
        return list;
    },
    getInvestorById: async (id) => {
        if (!isMockMode && pool) {
            const invRes = await pool.query('SELECT * FROM investors WHERE id = $1', [id]);
            if (invRes.rows.length === 0)
                return null;
            // Find investments in rounds
            const roundsRes = await pool.query(`SELECT fr.*, c.name as company_name, c.logo_url as company_logo_url
         FROM funding_rounds fr
         JOIN investments inv ON inv.funding_round_id = fr.id
         JOIN companies c ON fr.company_id = c.id
         WHERE inv.investor_id = $1
         ORDER BY fr.announced_date DESC`, [id]);
            return {
                ...invRes.rows[0],
                investments: roundsRes.rows
            };
        }
        const investor = seedData.investors.find((i) => i.id === id);
        if (!investor)
            return null;
        // Filter recent rounds where this investor is present
        const investments = seedData.funding_rounds
            .filter((r) => r.investors && r.investors.some((inv) => inv.id === id))
            .map((r) => {
            const company = seedData.companies.find((c) => c.id === r.company_id);
            const invDetails = r.investors.find((inv) => inv.id === id);
            return {
                id: r.id,
                company_id: r.company_id,
                company_name: company ? company.name : 'Unknown Company',
                company_logo_url: company ? company.logo_url : '',
                amount: r.amount,
                stage: r.stage,
                announced_date: r.announced_date,
                valuation_at_round: r.valuation_at_round,
                is_lead: invDetails ? invDetails.is_lead : false
            };
        });
        return {
            ...investor,
            investments
        };
    },
    // Products
    getProducts: async (category) => {
        if (!isMockMode && pool) {
            let query = 'SELECT p.*, c.name as company_name FROM products p JOIN companies c ON p.company_id = c.id';
            const params = [];
            if (category) {
                params.push(category);
                query += ' WHERE p.category = $1';
            }
            query += ' ORDER BY p.rating DESC';
            const res = await pool.query(query, params);
            return res.rows;
        }
        let list = [...seedData.products];
        if (category) {
            list = list.filter(p => p.category.toLowerCase() === category.toLowerCase());
        }
        return list.map(p => {
            const comp = seedData.companies.find((c) => c.id === p.company_id);
            return {
                ...p,
                company_name: comp ? comp.name : 'Unknown Company'
            };
        }).sort((a, b) => b.rating - a.rating);
    },
    // Funding and Capital flow analytics
    getFundingOverview: async () => {
        // Collect all rounds with company names
        let rounds = [];
        if (!isMockMode && pool) {
            const res = await pool.query(`SELECT fr.*, c.name as company_name, c.logo_url as company_logo_url
         FROM funding_rounds fr
         JOIN companies c ON fr.company_id = c.id
         ORDER BY fr.announced_date DESC`);
            rounds = res.rows;
        }
        else {
            rounds = seedData.funding_rounds.map((r) => {
                const comp = seedData.companies.find((c) => c.id === r.company_id);
                return {
                    ...r,
                    company_name: comp ? comp.name : 'Unknown Company',
                    company_logo_url: comp ? comp.logo_url : ''
                };
            });
        }
        return {
            totalFundingTracked: "$542B",
            activeInvestors: 7320,
            fundingRoundsCount: 18420,
            fundedStartups: 4800,
            acquisitions: 214,
            unicorns: 38,
            rounds: rounds
        };
    },
    // News
    getNews: async () => {
        if (!isMockMode && pool) {
            const res = await pool.query('SELECT * FROM news ORDER BY published_at DESC');
            return res.rows;
        }
        return seedData.news;
    },
    // Bookmarking
    getBookmarks: async (userId) => {
        if (!isMockMode && pool) {
            const res = await pool.query('SELECT * FROM bookmarks WHERE user_id = $1', [userId]);
            return res.rows;
        }
        return mockBookmarks.filter(b => b.user_id === userId);
    },
    addBookmark: async (userId, itemType, itemId) => {
        if (!isMockMode && pool) {
            const res = await pool.query('INSERT INTO bookmarks (user_id, item_type, item_id) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING RETURNING *', [userId, itemType, itemId]);
            return res.rows[0] || { user_id: userId, item_type: itemType, item_id: itemId };
        }
        const exists = mockBookmarks.some(b => b.user_id === userId && b.item_type === itemType && b.item_id === itemId);
        if (!exists) {
            const newItem = { id: `b-${Math.random().toString(36).substr(2, 9)}`, user_id: userId, item_type: itemType, item_id: itemId };
            mockBookmarks.push(newItem);
            return newItem;
        }
        return { user_id: userId, item_type: itemType, item_id: itemId };
    },
    removeBookmark: async (userId, itemType, itemId) => {
        if (!isMockMode && pool) {
            await pool.query('DELETE FROM bookmarks WHERE user_id = $1 AND item_type = $2 AND item_id = $3', [userId, itemType, itemId]);
            return true;
        }
        const idx = mockBookmarks.findIndex(b => b.user_id === userId && b.item_type === itemType && b.item_id === itemId);
        if (idx !== -1) {
            mockBookmarks.splice(idx, 1);
            return true;
        }
        return false;
    },
    // Admin Data Management
    insertCompany: async (company) => {
        const newComp = { ...company, id: company.id || `c-${Math.random().toString(36).substr(2, 9)}` };
        if (!isMockMode && pool) {
            await pool.query(`INSERT INTO companies (id, name, logo_url, description, website, founded_year, employees, valuation, stage, is_verified, hq_location)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`, [newComp.id, newComp.name, newComp.logo_url, newComp.description, newComp.website, newComp.founded_year, newComp.employees, newComp.valuation, newComp.stage, newComp.is_verified, newComp.hq_location]);
        }
        else {
            seedData.companies.push(newComp);
        }
        return newComp;
    },
    insertInvestor: async (investor) => {
        const newInv = { ...investor, id: investor.id || `i-${Math.random().toString(36).substr(2, 9)}` };
        if (!isMockMode && pool) {
            await pool.query(`INSERT INTO investors (id, name, logo_url, description, founded_year, hq_location, investment_thesis, co_investor_network, stage_evolution)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [newInv.id, newInv.name, newInv.logo_url, newInv.description, newInv.founded_year, newInv.hq_location, newInv.investment_thesis, JSON.stringify(newInv.co_investor_network || []), JSON.stringify(newInv.stage_evolution || {})]);
        }
        else {
            seedData.investors.push(newInv);
        }
        return newInv;
    }
};
