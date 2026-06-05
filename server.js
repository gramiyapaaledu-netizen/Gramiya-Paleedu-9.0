import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'my_database',
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

const pool = mysql.createPool(dbConfig);

app.get('/api/societies', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT SocietyCd as id, SNameEng as nameEn, SNameTml as name, SocPvtTitle, SocReg as registrationNo, ACTIVESTATUS as isActive FROM ma_societylist WHERE ACTIVESTATUS = 1');
    const transformed = rows.map(r => ({
      id: String(r.id),
      nameEn: r.nameEn,
      name: r.name,
      type: r.SocPvtTitle,
      registrationNo: r.registrationNo,
      totalMembers: 0
    }));
    res.json({ success: true, data: transformed });
  } catch (error) {
    console.error('DB error:', error);
    res.status(500).json({ success: false, message: 'Unable to fetch societies from MySQL', error: error.message });
  }
});

app.get('/api/members', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        MemCode as id, 
        MemCode as memberNo,
        MemNameE as nameEn,
        MemNameT as nameTa,
        FaHusNameE as fatherNameEn,
        FaHusNameT as fatherNameTa,
        DOB as birthDate,
        DOJ as joinDate,
        Gender as gender,
        Caste as category,
        Profession as occupation,
        CCenter,
        Mobile,
        Whatsapp,
        EmailID,
        AddressE,
        PlaceE,
        NoOfShare as shareCount,
        ShareAmt as shareAmount,
        MilkPourMem as isMilkPourer,
        Photo,
        BankCode,
        BankAcctName,
        BankAcctNo,
        BankPaymentFlag,
        L1BankCode,
        L1BankAcctNo,
        L1BankAcctName,
        L1BankLoanAmt,
        L2BankCode,
        L2BankAcctNo,
        L2BankAcctName,
        L2BankLoanAmt,
        L3BankCode,
        L3BankAcctNo,
        L3BankAcctName,
        L3BankLoanAmt
      FROM ma_member
    `);
    
    const transformed = rows.map(r => ({
      id: r.id,
      memberNo: String(r.memberNo).padStart(4, '0'),
      nameEn: r.nameEn || '',
      nameTa: r.nameTa || '',
      fatherNameEn: r.fatherNameEn || '',
      fatherNameTa: r.fatherNameTa || '',
      birthDate: r.birthDate ? r.birthDate.toISOString().split('T')[0] : '',
      joinDate: r.joinDate ? r.joinDate.toISOString().split('T')[0] : '',
      gender: r.gender === 'M' ? 'male' : 'female',
      category: r.category || 'OC',
      occupation: r.occupation || '',
      shareCount: r.shareCount || 0,
      shareAmount: r.shareAmount || 0,
      isMilkPourer: r.isMilkPourer ? true : false,
      photo: r.Photo ? Buffer.from(r.Photo).toString('base64') : null,
      banking: {
        accountNo: r.BankAcctNo || '',
        accountHolderName: r.BankAcctName || '',
        bankName: '',
        branchName: '',
        accountType: 'savings',
        ifscCode: '',
        hasAccount: r.BankPaymentFlag ? true : false
      },
      contact: {
        mobile: r.Mobile || '',
        altMobile: r.Whatsapp || '',
        email: r.EmailID || '',
        address: r.AddressE || '',
        village: r.PlaceE || '',
        district: '',
        state: 'Tamil Nadu',
        pincode: ''
      },
      loans: [
        {
          loanNo: r.L1BankAcctNo || '',
          holderName: r.L1BankAcctName || '',
          amount: r.L1BankLoanAmt || 0,
          bank: '',
          status: r.L1BankLoanAmt > 0 ? 'active' : ''
        },
        {
          loanNo: r.L2BankAcctNo || '',
          holderName: r.L2BankAcctName || '',
          amount: r.L2BankLoanAmt || 0,
          bank: '',
          status: r.L2BankLoanAmt > 0 ? 'active' : ''
        },
        {
          loanNo: r.L3BankAcctNo || '',
          holderName: r.L3BankAcctName || '',
          amount: r.L3BankLoanAmt || 0,
          bank: '',
          status: r.L3BankLoanAmt > 0 ? 'active' : ''
        }
      ]
    }));
    
    res.json({ success: true, data: transformed });
  } catch (error) {
    console.error('DB error:', error);
    res.status(500).json({ success: false, message: 'Unable to fetch members from MySQL', error: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password required' });
  }

  try {
    // Fallback to demo users if users table doesn't exist
    // TODO: Replace with your actual users table name once you provide it
    const demoUsers = [
      { id: 1, username: 'admin', password: 'admin123', role: 'admin' },
      { id: 2, username: 'user', password: 'user123', role: 'user' }
    ];

    const user = demoUsers.find(u => u.username === username && u.password === password);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    res.json({ 
      success: true, 
      data: {
        id: user.id,
        username: user.username,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Login failed', error: error.message });
  }
});

app.get('/api/coming-soon', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, title, description FROM coming_soon LIMIT 20');
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('DB error:', error);
    res.status(500).json({ success: false, message: 'Unable to fetch data from MySQL', error: error.message });
  }
});

app.listen(4000, () => {
  console.log('Backend server listening on http://localhost:4000');
});
