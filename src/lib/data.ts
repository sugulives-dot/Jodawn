
export const maritalStatuses = ["Never Married", "Divorced", "Widowed"];
export const religions = ["Atheist", "Buddhist", "Christian", "Hindu", "Muslim", "Other"];
export const communities = ["Chakma", "Tongchangya", "Other"];
export const qualifications = ["Below Class X", "Class X", "Class XII", "Diploma", "Graduate", "Postgraduate", "Doctorate"];
export const employmentStatuses = ["Private", "Government", "Self-employed", "Businessman", "Agriculture", "NGO", "Unemployed"];
export const incomes = ["Below 5,00,000", "5,00,000 - 10,00,000", "10,00,000 - 25,00,000", "Above 25,00,000"];

export const chakmaGozas = [
    "Anghu", "Baburo", "Boga", "Bongsha", "Borbo", "Borcheg", "Bungo", "Chekkaba",
    "Dhachchye", "Dhammei", "Fema", "Hambey", "Hedoga", "Hengye", "Hoia", "Hudugo",
    "Hurohuttey", "Lakshar", "Larma", "Lebha", "Mhuleema", "Pedangsiri", "Pedugo",
    "Phaksa", "Pheedungsa", "Pittingye", "Pua", "Pungo", "Rangya", "Sadong",
    "Sagei", "Teyeh", "Tonnye", "Uchchari", "Other"
];
export const tongchangyaGozas = ["Angya", "Daingnya", "Karwa", "Langbasa", "Melong", "Mongla", "Mua", "Other"];

export const countries = [
    {value: "india", label: "India"},
    {value: "bangladesh", label: "Bangladesh"},
    {value: "myanmar", label: "Myanmar"},
    {value: "japan", label: "Japan"},
    {value: "south-korea", label: "South Korea"},
    {value: "malaysia", label: "Malaysia"},
    {value: "uae", label: "United Arab Emirates"},
    {value: "usa", label: "USA"},
    {value: "canada", "label": "Canada"},
    {value: "australia", label: "Australia"},
    {value: "uk", label: "United Kingdom"},
    {value: "other", label: "Other"}
];

export const locationsByCountry: Record<string, string[]> = {
    india: ["New Delhi", "Mizoram", "Tripura", "Arunachal Pradesh", "Assam", "West Bengal", "Other"],
    bangladesh: [
        "Bandarban", "Chittagong", "Cox's Bazar", "Dhaka", "Dighinala",
        "Juraichhari", "Kaptai", "Khagrachari", "Rangamati", "Sylhet", "Other"
    ],
    myanmar: ["Rakhine State", "Yangon", "Other"],
    japan: ["Tokyo", "Osaka", "Nagoya", "Other"],
    "south-korea": ["Seoul", "Busan", "Incheon", "Other"],
    malaysia: ["Kuala Lumpur", "Penang", "Johor Bahru", "Other"],
    uae: ["Dubai", "Abu Dhabi", "Sharjah", "Other"],
    usa: ["New York", "California", "Texas", "Florida", "Other"],
    canada: ["Toronto", "Vancouver", "Calgary", "Other"],
    australia: ["Sydney", "Melbourne", "Perth", "Other"],
    uk: ["London", "Manchester", "Birmingham", "Other"],
};

export const industrySectors = [
    "AI", "Advertising", "Agriculture", "Animation", "Architecture", "Automotive", "Aviation",
    "Banking", "Biotech", "Business", "Compliance", "Construction", "Consumer Goods",
    "Cultural Preservation", "Cybersecurity", "Design", "Digital Marketing", "E-commerce",
    "E-learning", "Education", "Energy", "Engineering", "Entertainment", "Environment",
    "Environmental Consulting", "Events", "Fashion", "Film", "Finance", "Fitness",
    "Food & Beverage", "HR", "Healthcare", "Hospitality", "Illustration", "Indigenous Affairs",
    "Insurance", "Interior Design", "Legal", "Logistics", "Luxury Goods", "Manufacturing",
    "Media", "Military", "Music", "Non-profit", "PR", "Pharmaceuticals", "Photography",
    "Politics", "Publishing", "Real Estate", "Research", "Retail", "Skilled Trades",
    "Social Media", "Social Services", "Software Development", "Spiritual Services", "Sports",
    "Startups", "Sustainable Energy", "Technology", "Telecom", "Tourism", "Traditional Medicine",
    "Transportation", "Tribal Welfare", "Wellness", "Wholesale", "Others"
];

export const occupationOptions = [
    "Agriculture", "Business", "Government", "Homemaker", "NGO",
    "Passed Away", "Politics", "Private", "Retired", "Self-Employed"
];

export const heightOptions = [
  { value: '142', label: "4'8\" (142cm)" }, { value: '145', label: "4'9\" (145cm)" },
  { value: '147', label: "4'10\" (147cm)" }, { value: '150', label: "4'11\" (150cm)" },
  { value: '152', label: "5'0\" (152cm)" }, { value: '155', label: "5'1\" (155cm)" },
  { value: '157', label: "5'2\" (157cm)" }, { value: '160', label: "5'3\" (160cm)" },
  { value: '163', label: "5'4\" (163cm)" }, { value: '165', label: "5'5\" (165cm)" },
  { value: '168', label: "5'6\" (168cm)" }, { value: '170', label: "5'7\" (170cm)" },
  { value: '173', label: "5'8\" (173cm)" }, { value: '175', label: "5'9\" (175cm)" },
  { value: '178', label: "5'10\" (178cm)" }, { value: '180', label: "5'11\" (180cm)" },
  { value: '183', label: "6'0\" (183cm)" }, { value: '185', label: "6'1\" (185cm)" },
  { value: '188', label: "6'2\" (188cm)" }, { value: '191', label: "6'3\" (191cm)" },
];

export const familyTypes = ["Extended", "Nuclear", "Sibling-Headed", "Single Parent", "Step-Blended"];
export const familyValues = ["Traditional", "Moderate", "Liberal"];

