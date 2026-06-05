export const societies = [
  {
    id: "ED1640",
    name: "கள்ளிமடைக்குட்டை",
    nameEn: "Kallimadaikuttai",
    district: "Erode",
    totalMembers: 1234,
    registrationNo: "ED1640",
    address: "Kallimadaikuttai, Erode District",
    phone: "04294-234567",
    establishedYear: 1995,
    type: "Primary Dairy Cooperative"
  },
  {
    id: "ED2501",
    name: "பெருந்துறை",
    nameEn: "Perundurai",
    district: "Erode",
    totalMembers: 876,
    registrationNo: "ED2501",
    address: "Perundurai, Erode District",
    phone: "04294-345678",
    establishedYear: 1990,
    type: "Primary Dairy Cooperative"
  },
  {
    id: "CB3100",
    name: "போளுவாம்பட்டி",
    nameEn: "Poluvampatti",
    district: "Coimbatore",
    totalMembers: 1567,
    registrationNo: "CB3100",
    address: "Poluvampatti, Coimbatore District",
    phone: "0422-456789",
    establishedYear: 1988,
    type: "Primary Dairy Cooperative"
  },
  {
    id: "SL0890",
    name: "ஆத்தூர்",
    nameEn: "Attur",
    district: "Salem",
    totalMembers: 645,
    registrationNo: "SL0890",
    address: "Attur, Salem District",
    phone: "04282-567890",
    establishedYear: 2001,
    type: "Primary Dairy Cooperative"
  }
];
export const members = [
  {
    id: 1,
    memberNo: "0001",
    nameEn: "Rajesh Kumar",
    nameTa: "ராஜேஷ் குமார்",
    fatherNameEn: "Krishnan",
    fatherNameTa: "கிருஷ்ணன்",
    birthDate: "1985-04-15",
    joinDate: "2010-01-20",
    gender: "male",
    category: "BC",
    occupation: "Agriculture",
    milkCollectionPlace: "1 - Main",
    milkCollectionPlaceTa: "1 - முதன்மை",
    wardName: "Ward 5",
    wardRelation: "Father",
    shareCount: 10,
    shareAmount: 1000,
    isMilkPourer: true,
    dpuMember: true,
    dpuNumber: "DPU-0451",
    photo: null,
    banking: {
      accountNo: "SB-20100120-001",
      accountHolderName: "Rajesh Kumar",
      bankName: "Indian Bank",
      branchName: "Kallimadaikuttai",
      accountType: "savings",
      ifscCode: "IDIB000K123",
      hasAccount: true
    },
    contact: {
      mobile: "9876543210",
      altMobile: "9876543211",
      email: "rajesh.k@gmail.com",
      address: "123, Gandhi Street",
      village: "Kallimadaikuttai",
      district: "Erode",
      state: "Tamil Nadu",
      pincode: "638052"
    },
    loans: [
      {
        loanNo: "LN-2024-001",
        holderName: "Rajesh Kumar",
        amount: 50000,
        bank: "Indian Bank",
        status: "active"
      },
      {
        loanNo: "LN-2023-045",
        holderName: "Rajesh Kumar",
        amount: 25000,
        bank: "SBI",
        status: "closed"
      },
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" }
    ]
  },
  {
    id: 2,
    memberNo: "0002",
    nameEn: "Lakshmi Devi",
    nameTa: "லக்ஷ்மி தேவி",
    fatherNameEn: "Murugan",
    fatherNameTa: "முருகன்",
    birthDate: "1990-08-22",
    joinDate: "2012-06-15",
    gender: "female",
    category: "MBC",
    occupation: "Dairy Farming",
    milkCollectionPlace: "1 - Main",
    milkCollectionPlaceTa: "1 - முதன்மை",
    wardName: "Ward 3",
    wardRelation: "Husband",
    shareCount: 5,
    shareAmount: 500,
    isMilkPourer: true,
    dpuMember: false,
    dpuNumber: "",
    photo: null,
    banking: {
      accountNo: "SB-20120615-002",
      accountHolderName: "Lakshmi Devi",
      bankName: "Canara Bank",
      branchName: "Perundurai",
      accountType: "savings",
      ifscCode: "CNRB0001234",
      hasAccount: true
    },
    contact: {
      mobile: "9876543220",
      altMobile: "",
      email: "",
      address: "45, Nehru Street",
      village: "Kallimadaikuttai",
      district: "Erode",
      state: "Tamil Nadu",
      pincode: "638052"
    },
    loans: [
      {
        loanNo: "LN-2024-012",
        holderName: "Lakshmi Devi",
        amount: 30000,
        bank: "Canara Bank",
        status: "active"
      },
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" },
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" }
    ]
  },
  {
    id: 3,
    memberNo: "0003",
    nameEn: "Suresh Babu",
    nameTa: "சுரேஷ் பாபு",
    fatherNameEn: "Shanmugam",
    fatherNameTa: "சண்முகம்",
    birthDate: "1978-12-05",
    joinDate: "2005-03-10",
    gender: "male",
    category: "OC",
    occupation: "Agriculture",
    milkCollectionPlace: "2 - Sub Center",
    milkCollectionPlaceTa: "2 - துணை மையம்",
    wardName: "Ward 7",
    wardRelation: "Father",
    shareCount: 20,
    shareAmount: 2000,
    isMilkPourer: true,
    dpuMember: true,
    dpuNumber: "DPU-0123",
    photo: null,
    banking: {
      accountNo: "SB-20050310-003",
      accountHolderName: "Suresh Babu",
      bankName: "SBI",
      branchName: "Kallimadaikuttai",
      accountType: "current",
      ifscCode: "SBIN0001234",
      hasAccount: true
    },
    contact: {
      mobile: "9876543230",
      altMobile: "9876543231",
      email: "suresh.b@yahoo.com",
      address: "78, Main Road",
      village: "Kallimadaikuttai",
      district: "Erode",
      state: "Tamil Nadu",
      pincode: "638052"
    },
    loans: [
      {
        loanNo: "LN-2024-023",
        holderName: "Suresh Babu",
        amount: 75000,
        bank: "SBI",
        status: "active"
      },
      {
        loanNo: "LN-2022-089",
        holderName: "Suresh Babu",
        amount: 40000,
        bank: "SBI",
        status: "closed"
      },
      {
        loanNo: "LN-2020-156",
        holderName: "Suresh Babu",
        amount: 20000,
        bank: "Indian Bank",
        status: "closed"
      }
    ]
  },
  {
    id: 4,
    memberNo: "0004",
    nameEn: "Meena Kumari",
    nameTa: "மீனா குமாரி",
    fatherNameEn: "Velan",
    fatherNameTa: "வேலன்",
    birthDate: "1992-03-18",
    joinDate: "2015-09-01",
    gender: "female",
    category: "SC",
    occupation: "Dairy Farming",
    milkCollectionPlace: "1 - Main",
    milkCollectionPlaceTa: "1 - முதன்மை",
    wardName: "Ward 2",
    wardRelation: "Father",
    shareCount: 8,
    shareAmount: 800,
    isMilkPourer: true,
    dpuMember: false,
    dpuNumber: "",
    photo: null,
    banking: {
      accountNo: "SB-20150901-004",
      accountHolderName: "Meena Kumari",
      bankName: "Indian Overseas Bank",
      branchName: "Kallimadaikuttai",
      accountType: "savings",
      ifscCode: "IOBA0001234",
      hasAccount: true
    },
    contact: {
      mobile: "9876543240",
      altMobile: "",
      email: "meena.k@gmail.com",
      address: "12, Anna Nagar",
      village: "Kallimadaikuttai",
      district: "Erode",
      state: "Tamil Nadu",
      pincode: "638052"
    },
    loans: [
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" },
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" },
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" }
    ]
  },
  {
    id: 5,
    memberNo: "0005",
    nameEn: "Gopal Krishnan",
    nameTa: "கோபால் கிருஷ்ணன்",
    fatherNameEn: "Raman",
    fatherNameTa: "ராமன்",
    birthDate: "1975-07-30",
    joinDate: "2000-04-12",
    gender: "male",
    category: "BC",
    occupation: "Cattle Rearing",
    milkCollectionPlace: "2 - Sub Center",
    milkCollectionPlaceTa: "2 - துணை மையம்",
    wardName: "Ward 1",
    wardRelation: "Father",
    shareCount: 25,
    shareAmount: 2500,
    isMilkPourer: true,
    dpuMember: true,
    dpuNumber: "DPU-0089",
    photo: null,
    banking: {
      accountNo: "SB-20000412-005",
      accountHolderName: "Gopal Krishnan",
      bankName: "Indian Bank",
      branchName: "Erode Main",
      accountType: "savings",
      ifscCode: "IDIB000E456",
      hasAccount: true
    },
    contact: {
      mobile: "9876543250",
      altMobile: "9876543251",
      email: "",
      address: "56, Kamaraj Street",
      village: "Kallimadaikuttai",
      district: "Erode",
      state: "Tamil Nadu",
      pincode: "638052"
    },
    loans: [
      {
        loanNo: "LN-2024-034",
        holderName: "Gopal Krishnan",
        amount: 100000,
        bank: "Indian Bank",
        status: "active"
      },
      {
        loanNo: "LN-2023-078",
        holderName: "Gopal Krishnan",
        amount: 50000,
        bank: "Indian Bank",
        status: "active"
      },
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" }
    ]
  },
  {
    id: 6,
    memberNo: "0006",
    nameEn: "Anitha Bai",
    nameTa: "அனிதா பாய்",
    fatherNameEn: "Selvan",
    fatherNameTa: "செல்வன்",
    birthDate: "1988-11-10",
    joinDate: "2013-02-28",
    gender: "female",
    category: "MBC",
    occupation: "Agriculture",
    milkCollectionPlace: "1 - Main",
    milkCollectionPlaceTa: "1 - முதன்மை",
    wardName: "Ward 4",
    wardRelation: "Husband",
    shareCount: 12,
    shareAmount: 1200,
    isMilkPourer: true,
    dpuMember: false,
    dpuNumber: "",
    photo: null,
    banking: {
      accountNo: "SB-20130228-006",
      accountHolderName: "Anitha Bai",
      bankName: "SBI",
      branchName: "Perundurai",
      accountType: "savings",
      ifscCode: "SBIN0005678",
      hasAccount: true
    },
    contact: {
      mobile: "9876543260",
      altMobile: "",
      email: "anitha.b@gmail.com",
      address: "89, Thiruvalluvar Street",
      village: "Kallimadaikuttai",
      district: "Erode",
      state: "Tamil Nadu",
      pincode: "638052"
    },
    loans: [
      {
        loanNo: "LN-2024-045",
        holderName: "Anitha Bai",
        amount: 35000,
        bank: "SBI",
        status: "active"
      },
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" },
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" }
    ]
  },
  {
    id: 7,
    memberNo: "0007",
    nameEn: "Velu Nachiyar",
    nameTa: "வேலு நாச்சியார்",
    fatherNameEn: "Pandian",
    fatherNameTa: "பாண்டியன்",
    birthDate: "1982-05-25",
    joinDate: "2008-07-14",
    gender: "female",
    category: "BC",
    occupation: "Dairy Farming",
    milkCollectionPlace: "3 - Branch",
    milkCollectionPlaceTa: "3 - கிளை",
    wardName: "Ward 6",
    wardRelation: "Husband",
    shareCount: 15,
    shareAmount: 1500,
    isMilkPourer: true,
    dpuMember: true,
    dpuNumber: "DPU-0234",
    photo: null,
    banking: {
      accountNo: "SB-20080714-007",
      accountHolderName: "Velu Nachiyar",
      bankName: "Canara Bank",
      branchName: "Kallimadaikuttai",
      accountType: "savings",
      ifscCode: "CNRB0005678",
      hasAccount: true
    },
    contact: {
      mobile: "9876543270",
      altMobile: "9876543271",
      email: "",
      address: "34, Bharathi Street",
      village: "Kallimadaikuttai",
      district: "Erode",
      state: "Tamil Nadu",
      pincode: "638052"
    },
    loans: [
      {
        loanNo: "LN-2023-090",
        holderName: "Velu Nachiyar",
        amount: 60000,
        bank: "Canara Bank",
        status: "active"
      },
      {
        loanNo: "LN-2021-112",
        holderName: "Velu Nachiyar",
        amount: 30000,
        bank: "Canara Bank",
        status: "closed"
      },
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" }
    ]
  },
  {
    id: 8,
    memberNo: "0008",
    nameEn: "Karthik Raja",
    nameTa: "கார்த்திக் ராஜா",
    fatherNameEn: "Sundar",
    fatherNameTa: "சுந்தர்",
    birthDate: "1995-01-08",
    joinDate: "2018-11-20",
    gender: "male",
    category: "OC",
    occupation: "Agriculture",
    milkCollectionPlace: "1 - Main",
    milkCollectionPlaceTa: "1 - முதன்மை",
    wardName: "Ward 8",
    wardRelation: "Father",
    shareCount: 6,
    shareAmount: 600,
    isMilkPourer: true,
    dpuMember: false,
    dpuNumber: "",
    photo: null,
    banking: {
      accountNo: "SB-20181120-008",
      accountHolderName: "Karthik Raja",
      bankName: "Indian Bank",
      branchName: "Kallimadaikuttai",
      accountType: "savings",
      ifscCode: "IDIB000K789",
      hasAccount: true
    },
    contact: {
      mobile: "9876543280",
      altMobile: "",
      email: "karthik.r@gmail.com",
      address: "67, Ambedkar Street",
      village: "Kallimadaikuttai",
      district: "Erode",
      state: "Tamil Nadu",
      pincode: "638052"
    },
    loans: [
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" },
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" },
      { loanNo: "", holderName: "", amount: 0, bank: "", status: "" }
    ]
  }
];
export const milkCollectionRecords = [
  { id: 1, date: "2026-06-03", session: "morning", memberNo: "0001", memberName: "Rajesh Kumar", quantity: 12.5, fat: 4.2, snf: 8.5, rate: 38.50, amount: 481.25 },
  { id: 2, date: "2026-06-03", session: "morning", memberNo: "0002", memberName: "Lakshmi Devi", quantity: 8.0, fat: 4.5, snf: 8.8, rate: 40.20, amount: 321.60 },
  { id: 3, date: "2026-06-03", session: "morning", memberNo: "0003", memberName: "Suresh Babu", quantity: 15.2, fat: 3.8, snf: 8.2, rate: 35.80, amount: 544.16 },
  { id: 4, date: "2026-06-03", session: "morning", memberNo: "0005", memberName: "Gopal Krishnan", quantity: 20.0, fat: 4.0, snf: 8.4, rate: 37.50, amount: 750.00 },
  { id: 5, date: "2026-06-03", session: "morning", memberNo: "0006", memberName: "Anitha Bai", quantity: 6.5, fat: 4.8, snf: 9.0, rate: 42.00, amount: 273.00 },
  { id: 6, date: "2026-06-03", session: "morning", memberNo: "0007", memberName: "Velu Nachiyar", quantity: 10.0, fat: 4.1, snf: 8.3, rate: 37.80, amount: 378.00 },
  { id: 7, date: "2026-06-02", session: "evening", memberNo: "0001", memberName: "Rajesh Kumar", quantity: 11.0, fat: 4.0, snf: 8.4, rate: 37.50, amount: 412.50 },
  { id: 8, date: "2026-06-02", session: "evening", memberNo: "0003", memberName: "Suresh Babu", quantity: 14.0, fat: 3.9, snf: 8.3, rate: 36.50, amount: 511.00 },
  { id: 9, date: "2026-06-02", session: "evening", memberNo: "0005", memberName: "Gopal Krishnan", quantity: 18.5, fat: 4.2, snf: 8.6, rate: 39.00, amount: 721.50 },
  { id: 10, date: "2026-06-02", session: "morning", memberNo: "0002", memberName: "Lakshmi Devi", quantity: 7.5, fat: 4.6, snf: 8.9, rate: 41.00, amount: 307.50 },
  { id: 11, date: "2026-06-02", session: "morning", memberNo: "0004", memberName: "Meena Kumari", quantity: 9.0, fat: 4.3, snf: 8.7, rate: 39.50, amount: 355.50 },
  { id: 12, date: "2026-06-02", session: "morning", memberNo: "0008", memberName: "Karthik Raja", quantity: 5.5, fat: 4.0, snf: 8.4, rate: 37.50, amount: 206.25 },
];
export const users = [
  { username: "admin", password: "admin123", role: "admin", name: "Administrator", nameTa: "நிர்வாகி" },
  { username: "operator", password: "oper123", role: "operator", name: "Operator", nameTa: "இயக்குநர்" },
];
export const banks = [
  "Indian Bank",
  "State Bank of India",
  "Canara Bank",
  "Indian Overseas Bank",
  "Bank of Baroda",
  "Union Bank of India",
  "Punjab National Bank",
  "Central Bank of India"
];
export const categories = ["OC", "BC", "MBC", "SC", "ST"];
export const occupations = [
  "Agriculture",
  "Dairy Farming",
  "Cattle Rearing",
  "Business",
  "Government Service",
  "Private Service",
  "Labour",
  "Other"
];
