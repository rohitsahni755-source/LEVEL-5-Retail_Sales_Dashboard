export interface SalesRecord {
  Product_ID: string;
  Prod_Name: string;
  Category: string;
  Store_ID: string;
  Store_Name: string;
  Sales_Amt: number | null;
  Qty: number | null;
  Unit_Price: number | null;
  Order_Date: string;
  Region: string;
}

export const sampleDataset: SalesRecord[] = [
  { Product_ID: "P001", Prod_Name: "Wireless Mouse", Category: "Electronics", Store_ID: "S001", Store_Name: "TechMart Central", Sales_Amt: 2499.50, Qty: 50, Unit_Price: 49.99, Order_Date: "2024-01-15", Region: "North" },
  { Product_ID: "P002", Prod_Name: "USB Keyboard", Category: "Electronics", Store_ID: "S001", Store_Name: "TechMart Central", Sales_Amt: 1875.00, Qty: 25, Unit_Price: 75.00, Order_Date: "2024-01-15", Region: "North" },
  { Product_ID: "P003", Prod_Name: "LED Monitor 24\"", Category: "Electronics", Store_ID: "S002", Store_Name: "ElectroZone", Sales_Amt: 15990.00, Qty: 10, Unit_Price: 1599.00, Order_Date: "2024-01-16", Region: "South" },
  { Product_ID: "P004", Prod_Name: "Office Chair", Category: "Furniture", Store_ID: "S003", Store_Name: "Office Supplies Pro", Sales_Amt: 8750.00, Qty: 35, Unit_Price: 250.00, Order_Date: "2024-01-16", Region: "East" },
  { Product_ID: "P005", Prod_Name: "Desk Lamp", Category: "Furniture", Store_ID: "S003", Store_Name: "Office Supplies Pro", Sales_Amt: 1200.00, Qty: 40, Unit_Price: 30.00, Order_Date: "2024-01-17", Region: "East" },
  { Product_ID: "P006", Prod_Name: "Notebook Set", Category: "Stationery", Store_ID: "S004", Store_Name: "Paper & Pen", Sales_Amt: 450.00, Qty: 90, Unit_Price: 5.00, Order_Date: "2024-01-17", Region: "West" },
  { Product_ID: "P007", Prod_Name: "Printer Paper", Category: "Stationery", Store_ID: "S004", Store_Name: "Paper & Pen", Sales_Amt: null, Qty: 200, Unit_Price: 12.00, Order_Date: "2024-01-18", Region: "West" },
  { Product_ID: "P008", Prod_Name: "Wireless Headphones", Category: "Electronics", Store_ID: "S002", Store_Name: "ElectroZone", Sales_Amt: 4500.00, Qty: 30, Unit_Price: 150.00, Order_Date: "2024-01-18", Region: "South" },
  { Product_ID: "P009", Prod_Name: "Standing Desk", Category: "Furniture", Store_ID: "S005", Store_Name: "Modern Office", Sales_Amt: 27500.00, Qty: 11, Unit_Price: 2500.00, Order_Date: "2024-01-19", Region: "north" },
  { Product_ID: "P010", Prod_Name: "Webcam HD", Category: "Electronics", Store_ID: "S001", Store_Name: "TechMart Central", Sales_Amt: 3960.00, Qty: 44, Unit_Price: 90.00, Order_Date: "01-20-2024", Region: "North" },
  { Product_ID: "P011", Prod_Name: "Ergonomic Keyboard", Category: "Electronics", Store_ID: "S002", Store_Name: "ElectroZone", Sales_Amt: 5250.00, Qty: 35, Unit_Price: 150.00, Order_Date: "2024-01-20", Region: "South" },
  { Product_ID: "P012", Prod_Name: "Filing Cabinet", Category: "Furniture", Store_ID: "S003", Store_Name: "Office Supplies Pro", Sales_Amt: 6000.00, Qty: 15, Unit_Price: 400.00, Order_Date: "2024-01-21", Region: "East" },
  { Product_ID: "P013", Prod_Name: "Pen Set Premium", Category: "Stationery", Store_ID: "S004", Store_Name: "Paper & Pen", Sales_Amt: 1800.00, Qty: 60, Unit_Price: 30.00, Order_Date: "2024-01-21", Region: "West" },
  { Product_ID: "P014", Prod_Name: "Monitor Stand", Category: "Furniture", Store_ID: "S005", Store_Name: "Modern Office", Sales_Amt: 2250.00, Qty: null, Unit_Price: 75.00, Order_Date: "2024-01-22", Region: "North" },
  { Product_ID: "P001", Prod_Name: "Wireless Mouse", Category: "Electronics", Store_ID: "S001", Store_Name: "TechMart Central", Sales_Amt: 2499.50, Qty: 50, Unit_Price: 49.99, Order_Date: "2024-01-15", Region: "North" },
  { Product_ID: "P015", Prod_Name: "USB Hub", Category: "Electronics", Store_ID: "S002", Store_Name: "ElectroZone", Sales_Amt: 1750.00, Qty: 70, Unit_Price: 25.00, Order_Date: "2024-01-22", Region: "South" },
  { Product_ID: "P016", Prod_Name: "Desk Organizer", Category: "Furniture", Store_ID: "S003", Store_Name: "office supplies pro", Sales_Amt: 900.00, Qty: 45, Unit_Price: 20.00, Order_Date: "2024-01-23", Region: "EAST" },
  { Product_ID: "P017", Prod_Name: "Sticky Notes Pack", Category: "Stationery", Store_ID: "S004", Store_Name: "Paper & Pen", Sales_Amt: 500.00, Qty: 100, Unit_Price: 5.00, Order_Date: "2024-01-23", Region: "West" },
  { Product_ID: "P018", Prod_Name: "Laptop Stand", Category: "Furniture", Store_ID: "S005", Store_Name: "Modern Office", Sales_Amt: 3000.00, Qty: 20, Unit_Price: 150.00, Order_Date: "2024-01-24", Region: "North" },
  { Product_ID: "P019", Prod_Name: "Wireless Charger", Category: "Electronics", Store_ID: "S001", Store_Name: "TechMart Central", Sales_Amt: 2000.00, Qty: 50, Unit_Price: 40.00, Order_Date: "2024-01-24", Region: "North" },
  { Product_ID: "", Prod_Name: "Mouse Pad XL", Category: "Electronics", Store_ID: "S002", Store_Name: "ElectroZone", Sales_Amt: 600.00, Qty: 40, Unit_Price: 15.00, Order_Date: "2024-01-25", Region: "South" },
  { Product_ID: "P021", Prod_Name: "Whiteboard", Category: "Furniture", Store_ID: "S003", Store_Name: "Office Supplies Pro", Sales_Amt: 4500.00, Qty: 18, Unit_Price: 250.00, Order_Date: "2024-01-25", Region: "East" },
  { Product_ID: "P022", Prod_Name: "Marker Set", Category: "Stationery", Store_ID: "S004", Store_Name: "Paper & Pen", Sales_Amt: 800.00, Qty: 80, Unit_Price: 10.00, Order_Date: "2024-01-26", Region: "West" },
  { Product_ID: "P023", Prod_Name: "Cable Management Kit", Category: "Electronics", Store_ID: "S005", Store_Name: "Modern Office", Sales_Amt: 1500.00, Qty: 50, Unit_Price: 30.00, Order_Date: "2024-01-26", Region: "North" },
  { Product_ID: "P024", Prod_Name: "Desk Calendar", Category: "Stationery", Store_ID: "S004", Store_Name: "Paper & Pen", Sales_Amt: 750.00, Qty: 75, Unit_Price: 10.00, Order_Date: "2024-01-27", Region: "West" },
  { Product_ID: "P025", Prod_Name: "Power Strip", Category: "Electronics", Store_ID: "S001", Store_Name: "TechMart Central", Sales_Amt: 1200.00, Qty: 30, Unit_Price: 40.00, Order_Date: "Invalid", Region: "North" },
];

export const columnMappings = [
  { original: "Product_ID", renamed: "Product ID", dataType: "Text" },
  { original: "Prod_Name", renamed: "Product Name", dataType: "Text" },
  { original: "Category", renamed: "Category", dataType: "Text" },
  { original: "Store_ID", renamed: "Store ID", dataType: "Text" },
  { original: "Store_Name", renamed: "Store Name", dataType: "Text" },
  { original: "Sales_Amt", renamed: "Sales Amount", dataType: "Decimal Number" },
  { original: "Qty", renamed: "Quantity Sold", dataType: "Whole Number" },
  { original: "Unit_Price", renamed: "Unit Price", dataType: "Decimal Number" },
  { original: "Order_Date", renamed: "Order Date", dataType: "Date" },
  { original: "Region", renamed: "Region", dataType: "Text" },
];

export const dataQualityIssues = [
  { type: "Missing Values", column: "Sales_Amt", row: 7, description: "Null value found in Sales Amount" },
  { type: "Missing Values", column: "Qty", row: 14, description: "Null value found in Quantity" },
  { type: "Missing Values", column: "Product_ID", row: 21, description: "Empty Product ID" },
  { type: "Duplicate Record", column: "All", row: 15, description: "Duplicate of row 1 (Product P001)" },
  { type: "Inconsistent Naming", column: "Region", row: 9, description: "Lowercase 'north' instead of 'North'" },
  { type: "Inconsistent Naming", column: "Region", row: 17, description: "Uppercase 'EAST' instead of 'East'" },
  { type: "Inconsistent Naming", column: "Store_Name", row: 17, description: "Lowercase store name" },
  { type: "Invalid Date", column: "Order_Date", row: 10, description: "Date format MM-DD-YYYY instead of YYYY-MM-DD" },
  { type: "Invalid Date", column: "Order_Date", row: 25, description: "Invalid date value 'Invalid'" },
];
