import { LayoutDashboard, Package, Tags, Truck, Users, UserRoundCog, ShoppingCart, ReceiptText, CreditCard, Warehouse, ArrowLeftRight, ChartNoAxesCombined } from 'lucide-react';

export const navigation = [
  { label: 'Overview', icon: LayoutDashboard, page: 'Dashboard', section: 'WORKSPACE' },
  { label: 'Products', icon: Package, page: 'Products', section: 'CATALOGUE' },
  { label: 'Dairy products', icon: Package, page: 'Dairy Products', section: 'CATALOGUE' },
  { label: 'Categories', icon: Tags, page: 'Categories', section: 'CATALOGUE' },
  { label: 'Suppliers', icon: Truck, page: 'Suppliers', section: 'CATALOGUE' },
  { label: 'Customers', icon: Users, page: 'Customers', section: 'PEOPLE' },
  { label: 'Employees', icon: UserRoundCog, page: 'Employees', section: 'PEOPLE' },
  { label: 'Purchases', icon: ShoppingCart, page: 'Purchases', section: 'OPERATIONS' },
  { label: 'Sales', icon: ReceiptText, page: 'Sales', section: 'OPERATIONS' },
  { label: 'Sale items', icon: ReceiptText, page: 'Sale Items', section: 'OPERATIONS' },
  { label: 'Payments', icon: CreditCard, page: 'Payments', section: 'OPERATIONS' },
  { label: 'Warehouses', icon: Warehouse, page: 'Warehouses', section: 'INVENTORY' },
  { label: 'Stock movements', icon: ArrowLeftRight, page: 'Stock Transactions', section: 'INVENTORY' },
  { label: 'Reports', icon: ChartNoAxesCombined, page: 'Reports', section: 'INSIGHTS' },
];

export const modules = {
  Products: { title: 'Products', singular: 'product', subtitle: 'Manage your catalogue, pricing and on-hand inventory.', table: 'Products', columns: ['product_id','product_name','category_id','supplier_id','price','quantity','description'], searchable: ['product_name','description'], fields: [['product_id','Product ID','number'],['product_name','Product name','text'],['category_id','Category ID','number'],['supplier_id','Supplier ID','number'],['price','Selling price','number'],['quantity','Quantity','number'],['description','Description','text']], data: [
    {product_id:1001,product_name:'Rolled Oats 500g',category_id:4,supplier_id:2,price:4.5,quantity:18,description:'Whole grain oats'}, {product_id:1002,product_name:'Tomato Passata 680g',category_id:4,supplier_id:2,price:3.79,quantity:42,description:'Italian tomatoes'}, {product_id:1003,product_name:'Country Bread',category_id:2,supplier_id:2,price:3.25,quantity:7,description:'Baked daily'}, {product_id:1004,product_name:'Arabica Coffee 250g',category_id:3,supplier_id:3,price:8.9,quantity:5,description:'Medium roast'}, {product_id:1005,product_name:'Penne Pasta 500g',category_id:4,supplier_id:2,price:2.15,quantity:64,description:'Durum wheat'}, {product_id:1006,product_name:'Orange Juice 1L',category_id:3,supplier_id:1,price:3.49,quantity:23,description:'Not from concentrate'}, {product_id:1007,product_name:'Sea Salt Crisps',category_id:5,supplier_id:3,price:1.8,quantity:9,description:'Sharing bag'} ] },
  Categories: { title:'Categories', singular:'category', subtitle:'Keep product groups, tax rates and aisle locations organised.', table:'Categories', columns:['category_id','category_name','category_code','description','gst_rate','aisle_number','status','created_date'], searchable:['category_name','category_code'], fields:[['category_id','Category ID','number'],['category_name','Category name','text'],['category_code','Category code','text'],['description','Description','text'],['gst_rate','GST rate (%)','number'],['aisle_number','Aisle number','number'],['status','Status','text','Active|Inactive'],['created_date','Created date','date']], data:[{category_id:1,category_name:'Dairy & Eggs',category_code:'DAIRY',gst_rate:5,aisle_number:1,status:'Active',created_date:'2024-01-10'},{category_id:2,category_name:'Bakery',category_code:'BAK',gst_rate:5,aisle_number:2,status:'Active',created_date:'2024-01-12'},{category_id:3,category_name:'Beverages',category_code:'BEV',gst_rate:12,aisle_number:4,status:'Active',created_date:'2024-02-03'},{category_id:4,category_name:'Pantry',category_code:'PAN',gst_rate:5,aisle_number:5,status:'Active',created_date:'2024-02-09'},{category_id:5,category_name:'Snacks',category_code:'SNK',gst_rate:12,aisle_number:6,status:'Active',created_date:'2024-03-20'}]},
  Suppliers: {title:'Suppliers',singular:'supplier',subtitle:'Maintain supplier contacts and registration details.',table:'Suppliers',columns:['supplier_id','supplier_name','contact_person','phone','email','address','city','registration_date'],searchable:['supplier_name','contact_person','city'],fields:[['supplier_id','Supplier ID','number'],['supplier_name','Supplier name','text'],['contact_person','Contact person','text'],['phone','Phone','tel'],['email','Email','email'],['address','Address','text'],['city','City','text'],['registration_date','Registration date','date']],data:[{supplier_id:1,supplier_name:'Greenfield Farms',contact_person:'Asha Patel',phone:'+91 98765 43210',email:'orders@greenfield.example',city:'Pune',registration_date:'2023-08-12'},{supplier_id:2,supplier_name:'Daily Bake Co.',contact_person:'Rohan Mehta',phone:'+91 98765 11022',email:'supply@dailybake.example',city:'Mumbai',registration_date:'2023-10-04'},{supplier_id:3,supplier_name:'Harvest Foods',contact_person:'Neha Shah',phone:'+91 98100 45231',email:'hello@harvest.example',city:'Nashik',registration_date:'2024-01-15'}]},
  Customers:{title:'Customers',singular:'customer',subtitle:'View and manage customer contact information.',table:'Customers',columns:['customer_id','customer_name','email','phone','address','city','customer_type'],searchable:['customer_name','email','phone','city'],fields:[['customer_id','Customer ID','number'],['customer_name','Customer name','text'],['email','Email','email'],['phone','Phone','tel'],['address','Address','text'],['city','City','text'],['customer_type','Customer type','text','Regular|Wholesale']],data:[{customer_id:501,customer_name:'Priya Sharma',customer_type:'Regular',email:'priya@example.com',phone:'+91 98201 33541',address:'12 Lake View Rd',city:'Pune'},{customer_id:502,customer_name:'Corner Market',customer_type:'Wholesale',email:'buying@cornermarket.example',phone:'+91 98202 11880',address:'8 Market Street',city:'Pune'},{customer_id:503,customer_name:'Arjun Desai',customer_type:'Regular',email:'arjun@example.com',phone:'+91 98203 40910',address:'45 Park Avenue',city:'Mumbai'}]},
  Employees:{title:'Employees',singular:'employee',subtitle:'Manage staff directory and employment details.',table:'Employees',columns:['Employee_ID','First_Name','Last_Name','Gender','Phone_Number','Email_Address','Salary','Joining_Date'],searchable:['First_Name','Last_Name','Email_Address'],fields:[['Employee_ID','Employee ID','number'],['First_Name','First name','text'],['Last_Name','Last name','text'],['Gender','Gender','text','Female|Male|Other'],['Phone_Number','Phone','tel'],['Email_Address','Email','email'],['Salary','Salary','number'],['Joining_Date','Joining date','date']],data:[{Employee_ID:11,First_Name:'Anaya',Last_Name:'Rao',Gender:'Female',Phone_Number:'+91 98111 02233',Email_Address:'anaya.rao@example.com',Salary:42000,Joining_Date:'2023-04-12'},{Employee_ID:12,First_Name:'Kabir',Last_Name:'Joshi',Gender:'Male',Phone_Number:'+91 98122 03344',Email_Address:'kabir.joshi@example.com',Salary:38500,Joining_Date:'2024-02-19'}]},
  Purchases:{title:'Purchase items',singular:'purchase item',subtitle:'Review supplier stock receipts and unit costs.',table:'Purchase_Items',columns:['purchase_item_id','purchase_id','product_id','quantity','unit_cost','discount','tax_amount','line_total'],searchable:['purchase_id','product_id'],fields:[['purchase_item_id','Purchase item ID','number'],['purchase_id','Purchase ID','number'],['product_id','Product ID','number'],['quantity','Quantity','number'],['unit_cost','Unit cost','number'],['discount','Discount','number'],['tax_amount','Tax amount','number'],['line_total','Line total','number']],data:[{purchase_item_id:1,purchase_id:2401,product_id:1001,quantity:48,unit_cost:1.6,discount:0,tax_amount:3.84,line_total:80.64},{purchase_item_id:2,purchase_id:2401,product_id:1003,quantity:24,unit_cost:2.1,discount:1.5,tax_amount:2.46,line_total:51.36},{purchase_item_id:3,purchase_id:2402,product_id:1004,quantity:20,unit_cost:6.2,discount:0,tax_amount:6.2,line_total:130.2}]},
  Sales:{title:'Sales',singular:'sale',subtitle:'Track completed invoices and daily sales activity.',table:'Sales',columns:['sale_id','customer_id','employee_id','warehouse_id','sale_date','invoice_number','subtotal','discount_amount','tax_amount','total_amount','sale_status'],searchable:['invoice_number','sale_status'],fields:[['sale_id','Sale ID','number'],['customer_id','Customer ID','number'],['employee_id','Employee ID','number'],['warehouse_id','Warehouse ID','number'],['sale_date','Sale date','datetime-local'],['invoice_number','Invoice number','text'],['subtotal','Subtotal','number'],['discount_amount','Discount amount','number'],['tax_amount','Tax amount','number'],['total_amount','Total amount','number'],['sale_status','Sale status','text','Completed|Pending|Cancelled']],data:[{sale_id:8001,customer_id:501,employee_id:11,warehouse_id:1,sale_date:'2026-12-05T10:42',invoice_number:'INV-8001',subtotal:42.8,discount_amount:2,tax_amount:2.04,total_amount:42.84,sale_status:'Completed'},{sale_id:8002,customer_id:503,employee_id:12,warehouse_id:1,sale_date:'2026-12-05T10:18',invoice_number:'INV-8002',subtotal:26.4,discount_amount:0,tax_amount:1.32,total_amount:27.72,sale_status:'Completed'},{sale_id:8003,customer_id:502,employee_id:11,warehouse_id:2,sale_date:'2026-12-04T17:21',invoice_number:'INV-8003',subtotal:185.6,discount_amount:12,tax_amount:8.68,total_amount:182.28,sale_status:'Completed'}]},
  Payments:{title:'Payments',singular:'payment',subtitle:'Review payment methods, settlement status and references.',table:'Payments',columns:['Payment_ID','Customer_id','Payment_Date','Payment_Amount','Payment_Method','Payment_Status','Transaction_ID','Remarks'],searchable:['Transaction_ID','Payment_Method','Payment_Status'],fields:[['Payment_ID','Payment ID','number'],['Customer_id','Customer ID','number'],['Payment_Date','Payment date','date'],['Payment_Amount','Payment amount','number'],['Payment_Method','Payment method','select','Cash|UPI|Debit Card|Credit Card'],['Payment_Status','Payment status','text','Paid|Pending|Partial'],['Transaction_ID','Transaction ID','text'],['Remarks','Remarks','text']],data:[{Payment_ID:9901,Customer_id:501,Payment_Date:'2026-12-05',Payment_Amount:42.84,Payment_Method:'UPI',Payment_Status:'Paid',Transaction_ID:'UPI-54A92',Remarks:'Invoice INV-8001'},{Payment_ID:9902,Customer_id:503,Payment_Date:'2026-12-05',Payment_Amount:27.72,Payment_Method:'Credit Card',Payment_Status:'Paid',Transaction_ID:'CC-10883',Remarks:'Invoice INV-8002'},{Payment_ID:9903,Customer_id:502,Payment_Date:'2026-12-04',Payment_Amount:100,Payment_Method:'Bank transfer',Payment_Status:'Partial',Transaction_ID:'BT-22091',Remarks:'Part payment'}]},
  Warehouses:{title:'Warehouses',singular:'warehouse',subtitle:'Manage storage sites, capacity and responsible managers.',table:'Warehouses',columns:['WarehouseID','WarehouseName','Location','ManagerName','ContactNumber','Capacity','WarehouseStatus'],searchable:['WarehouseName','Location','ManagerName'],fields:[['WarehouseID','Warehouse ID','number'],['WarehouseName','Warehouse name','text'],['Location','Location','text'],['ManagerName','Manager name','text'],['ContactNumber','Contact number','tel'],['Capacity','Capacity','number'],['WarehouseStatus','Warehouse status','text','Active|Inactive']],data:[{WarehouseID:1,WarehouseName:'Central Store',Location:'Pune, Maharashtra',ManagerName:'Vikram Nair',ContactNumber:'+91 98211 11223',Capacity:1200,WarehouseStatus:'Active'},{WarehouseID:2,WarehouseName:'North Distribution',Location:'Nashik, Maharashtra',ManagerName:'Meera Kulkarni',ContactNumber:'+91 98222 22334',Capacity:800,WarehouseStatus:'Active'}]},
  'Stock Transactions':{title:'Stock movements',singular:'stock transaction',subtitle:'Follow incoming and outgoing inventory by warehouse.',table:'Stock_Transactions',columns:['TransactionID','ProductID','WarehouseID','TransactionType','Quantity','TransactionDate','Remarks'],searchable:['ProductID','WarehouseID','TransactionType','Remarks'],fields:[['TransactionID','Transaction ID','number'],['ProductID','Product ID','number'],['WarehouseID','Warehouse ID','number'],['TransactionType','Transaction type','text','IN|OUT'],['Quantity','Quantity','number'],['TransactionDate','Transaction date','date'],['Remarks','Remarks','text']],data:[{TransactionID:301,ProductID:1001,WarehouseID:1,TransactionType:'IN',Quantity:48,TransactionDate:'2026-12-04',Remarks:'Supplier delivery'},{TransactionID:302,ProductID:1003,WarehouseID:1,TransactionType:'OUT',Quantity:17,TransactionDate:'2026-12-05',Remarks:'Point of sale'},{TransactionID:303,ProductID:1004,WarehouseID:2,TransactionType:'IN',Quantity:20,TransactionDate:'2026-12-03',Remarks:'Supplier delivery'}]},
  'Dairy Products':{title:'Dairy products',singular:'dairy product',subtitle:'Track dairy pricing, quantity and expiry dates.',table:'Dairy_Products',columns:['Product_ID','Product_Name','Category_ID','Supplier_ID','Purchase_Price','Selling_Price','Quantity','Expiry_Date'],searchable:['Product_Name'],fields:[['Product_ID','Product ID','number'],['Product_Name','Product name','text'],['Category_ID','Category ID','number'],['Supplier_ID','Supplier ID','number'],['Purchase_Price','Purchase price','number'],['Selling_Price','Selling price','number'],['Quantity','Quantity','number'],['Expiry_Date','Expiry date','date']],data:[{Product_ID:2001,Product_Name:'Greek Yogurt 400g',Category_ID:1,Supplier_ID:1,Purchase_Price:2.1,Selling_Price:3.2,Quantity:28,Expiry_Date:'2026-12-18'},{Product_ID:2002,Product_Name:'Fresh Cream 200ml',Category_ID:1,Supplier_ID:1,Purchase_Price:1.25,Selling_Price:1.95,Quantity:16,Expiry_Date:'2026-12-14'}]},
  'Sale Items':{title:'Sale items',singular:'sale item',subtitle:'Inspect the product lines recorded on each sale.',table:'Sale_Items',columns:['Sale_Item_ID','Sales_ID','Product_ID','Product_Name','Quantity','Unit_Price','Discount','Total_Amount'],searchable:['Sales_ID','Product_ID','Product_Name'],fields:[['Sale_Item_ID','Sale item ID','number'],['Sales_ID','Sale ID','number'],['Product_ID','Product ID','number'],['Product_Name','Product name','text'],['Quantity','Quantity','number'],['Unit_Price','Unit price','number'],['Discount','Discount','number'],['Total_Amount','Total amount','number']],data:[{Sale_Item_ID:1,Sales_ID:8001,Product_ID:1001,Product_Name:'Rolled Oats 500g',Quantity:2,Unit_Price:2.49,Discount:0,Total_Amount:4.98},{Sale_Item_ID:2,Sales_ID:8001,Product_ID:1002,Product_Name:'Tomato Passata 680g',Quantity:1,Unit_Price:4.79,Discount:0,Total_Amount:4.79}]},};
const additionalSeedData = {
  Products: [
    {product_id:1008,product_name:'Almond Milk 1L',category_id:1,supplier_id:1,price:4.25,quantity:31,description:'Unsweetened almond milk'},
    {product_id:1009,product_name:'Cheddar Cheese 200g',category_id:1,supplier_id:1,price:5.6,quantity:6,description:'Mature cheddar block'},
    {product_id:1010,product_name:'Blueberry Muffins 4pk',category_id:2,supplier_id:4,price:4.8,quantity:12,description:'Freshly baked muffins'},
    {product_id:1011,product_name:'Green Tea 20 bags',category_id:3,supplier_id:3,price:3.4,quantity:27,description:'Jasmine green tea'},
    {product_id:1012,product_name:'Basmati Rice 2kg',category_id:4,supplier_id:2,price:8.5,quantity:39,description:'Long grain basmati rice'},
    {product_id:1013,product_name:'Dark Chocolate 100g',category_id:5,supplier_id:5,price:2.75,quantity:4,description:'70 percent cocoa'},
    {product_id:1014,product_name:'Organic Apples 1kg',category_id:6,supplier_id:4,price:5.2,quantity:22,description:'Locally grown apples'},
    {product_id:1015,product_name:'Frozen Peas 500g',category_id:7,supplier_id:5,price:2.9,quantity:16,description:'Quick frozen garden peas'},
    {product_id:1016,product_name:'Dish Soap 500ml',category_id:8,supplier_id:5,price:3.1,quantity:19,description:'Citrus dishwashing liquid'},
    {product_id:1017,product_name:'Whole Milk 1L',category_id:1,supplier_id:1,price:2.2,quantity:8,description:'Fresh whole milk'}
  ],
  Categories: [
    {category_id:6,category_name:'Fresh Produce',category_code:'PRODUCE',description:'Fresh fruit and vegetables',gst_rate:5,aisle_number:3,status:'Active',created_date:'2024-04-02'},
    {category_id:7,category_name:'Frozen Foods',category_code:'FROZEN',description:'Frozen meals and vegetables',gst_rate:12,aisle_number:7,status:'Active',created_date:'2024-04-05'},
    {category_id:8,category_name:'Household',category_code:'HOME',description:'Cleaning and household essentials',gst_rate:18,aisle_number:8,status:'Active',created_date:'2024-04-11'}
  ],
  Suppliers: [
    {supplier_id:4,supplier_name:'Sunrise Bakery',contact_person:'Maya Deshmukh',phone:'+91 98765 22440',email:'orders@sunrise.example',address:'18 Baker Street',city:'Pune',registration_date:'2024-04-02'},
    {supplier_id:5,supplier_name:'Metro Wholesale',contact_person:'Dev Malhotra',phone:'+91 98765 33550',email:'supply@metro.example',address:'42 Industrial Estate',city:'Mumbai',registration_date:'2024-05-16'}
  ],
  Customers: [
    {customer_id:504,customer_name:'Meera Kulkarni',customer_type:'Regular',email:'meera@example.com',phone:'+91 98204 55012',address:'7 Garden Lane',city:'Pune'},
    {customer_id:505,customer_name:'Fresh Basket Cafe',customer_type:'Wholesale',email:'orders@freshbasket.example',phone:'+91 98205 11827',address:'21 College Road',city:'Nashik'},
    {customer_id:506,customer_name:'Ravi Menon',customer_type:'Regular',email:'ravi@example.com',phone:'+91 98206 94013',address:'3 Hill View',city:'Mumbai'},
    {customer_id:507,customer_name:'Anika Shah',customer_type:'Regular',email:'anika@example.com',phone:'+91 98207 32145',address:'14 River Walk',city:'Pune'},
    {customer_id:508,customer_name:'Green Leaf Deli',customer_type:'Wholesale',email:'buy@greenleaf.example',phone:'+91 98208 76234',address:'5 Station Road',city:'Nashik'}
  ],
  Employees: [
    {Employee_ID:13,First_Name:'Ishaan',Last_Name:'Kapoor',Gender:'Male',Phone_Number:'+91 98123 44001',Email_Address:'ishaan.kapoor@example.com',Salary:36500,Joining_Date:'2024-06-10'},
    {Employee_ID:14,First_Name:'Tara',Last_Name:'Desai',Gender:'Female',Phone_Number:'+91 98124 55002',Email_Address:'tara.desai@example.com',Salary:39800,Joining_Date:'2024-08-22'}
  ],
  Purchases: [
    {purchase_item_id:4,purchase_id:2403,product_id:1008,quantity:36,unit_cost:2.7,discount:0,tax_amount:4.86,line_total:102.06},
    {purchase_item_id:5,purchase_id:2403,product_id:1009,quantity:24,unit_cost:3.8,discount:2,tax_amount:4.46,line_total:93.66},
    {purchase_item_id:6,purchase_id:2404,product_id:1014,quantity:40,unit_cost:3.5,discount:0,tax_amount:7,line_total:147},
    {purchase_item_id:7,purchase_id:2405,product_id:1017,quantity:48,unit_cost:1.4,discount:0,tax_amount:3.36,line_total:70.56},
    {purchase_item_id:8,purchase_id:2405,product_id:1015,quantity:30,unit_cost:1.8,discount:1.5,tax_amount:5.27,line_total:57.77}
  ],
  Sales: [
    {sale_id:8004,customer_id:504,employee_id:13,warehouse_id:1,sale_date:'2026-12-10T09:14',invoice_number:'INV-8004',subtotal:32.6,discount_amount:1.5,tax_amount:2.08,total_amount:33.18,sale_status:'Completed'},
    {sale_id:8005,customer_id:505,employee_id:14,warehouse_id:2,sale_date:'2026-12-10T08:52',invoice_number:'INV-8005',subtotal:186.5,discount_amount:8,tax_amount:11.92,total_amount:190.42,sale_status:'Completed'},
    {sale_id:8006,customer_id:506,employee_id:13,warehouse_id:1,sale_date:'2026-12-09T17:36',invoice_number:'INV-8006',subtotal:24.3,discount_amount:0,tax_amount:1.22,total_amount:25.52,sale_status:'Completed'},
    {sale_id:8007,customer_id:507,employee_id:14,warehouse_id:3,sale_date:'2026-12-09T14:08',invoice_number:'INV-8007',subtotal:58.4,discount_amount:3,tax_amount:3.03,total_amount:58.43,sale_status:'Completed'},
    {sale_id:8008,customer_id:508,employee_id:13,warehouse_id:2,sale_date:'2026-12-08T12:26',invoice_number:'INV-8008',subtotal:94.2,discount_amount:4.2,tax_amount:5.4,total_amount:95.4,sale_status:'Completed'},
    {sale_id:8009,customer_id:504,employee_id:14,warehouse_id:1,sale_date:'2026-12-08T10:11',invoice_number:'INV-8009',subtotal:16.8,discount_amount:0,tax_amount:0.84,total_amount:17.64,sale_status:'Completed'},
    {sale_id:8010,customer_id:506,employee_id:13,warehouse_id:3,sale_date:'2026-12-07T16:44',invoice_number:'INV-8010',subtotal:72.9,discount_amount:5,tax_amount:3.4,total_amount:71.3,sale_status:'Completed'},
    {sale_id:8011,customer_id:507,employee_id:14,warehouse_id:2,sale_date:'2026-12-07T11:20',invoice_number:'INV-8011',subtotal:43.75,discount_amount:0,tax_amount:2.19,total_amount:45.94,sale_status:'Pending'}
  ],
  Payments: [
    {Payment_ID:9904,Customer_id:504,Payment_Date:'2026-12-10',Payment_Amount:33.18,Payment_Method:'UPI',Payment_Status:'Paid',Transaction_ID:'UPI-71F20',Remarks:'Invoice INV-8004'},
    {Payment_ID:9905,Customer_id:505,Payment_Date:'2026-12-10',Payment_Amount:190.42,Payment_Method:'Bank transfer',Payment_Status:'Paid',Transaction_ID:'BT-78104',Remarks:'Invoice INV-8005'},
    {Payment_ID:9906,Customer_id:506,Payment_Date:'2026-12-09',Payment_Amount:25.52,Payment_Method:'Debit Card',Payment_Status:'Paid',Transaction_ID:'DC-44018',Remarks:'Invoice INV-8006'},
    {Payment_ID:9907,Customer_id:507,Payment_Date:'2026-12-09',Payment_Amount:58.43,Payment_Method:'UPI',Payment_Status:'Paid',Transaction_ID:'UPI-29A63',Remarks:'Invoice INV-8007'},
    {Payment_ID:9908,Customer_id:508,Payment_Date:'2026-12-08',Payment_Amount:95.4,Payment_Method:'Credit Card',Payment_Status:'Paid',Transaction_ID:'CC-56012',Remarks:'Invoice INV-8008'},
    {Payment_ID:9909,Customer_id:504,Payment_Date:'2026-12-08',Payment_Amount:17.64,Payment_Method:'Cash',Payment_Status:'Paid',Transaction_ID:'CSH-8009',Remarks:'Invoice INV-8009'},
    {Payment_ID:9910,Customer_id:507,Payment_Date:'2026-12-07',Payment_Amount:20,Payment_Method:'UPI',Payment_Status:'Partial',Transaction_ID:'UPI-8011',Remarks:'Part payment for INV-8011'}
  ],
  Warehouses: [
    {WarehouseID:3,WarehouseName:'South Cold Storage',Location:'Pune, Maharashtra',ManagerName:'Nidhi Rao',ContactNumber:'+91 98233 44556',Capacity:650,WarehouseStatus:'Active'}
  ],
  'Stock Transactions': [
    {TransactionID:304,ProductID:1008,WarehouseID:1,TransactionType:'IN',Quantity:36,TransactionDate:'2026-12-07',Remarks:'Supplier delivery'},
    {TransactionID:305,ProductID:1009,WarehouseID:1,TransactionType:'OUT',Quantity:10,TransactionDate:'2026-12-08',Remarks:'Store replenishment'},
    {TransactionID:306,ProductID:1014,WarehouseID:2,TransactionType:'IN',Quantity:40,TransactionDate:'2026-12-08',Remarks:'Fresh produce delivery'},
    {TransactionID:307,ProductID:1017,WarehouseID:3,TransactionType:'OUT',Quantity:8,TransactionDate:'2026-12-09',Remarks:'Point of sale'},
    {TransactionID:308,ProductID:1015,WarehouseID:3,TransactionType:'IN',Quantity:30,TransactionDate:'2026-12-09',Remarks:'Frozen goods delivery'},
    {TransactionID:309,ProductID:1013,WarehouseID:2,TransactionType:'OUT',Quantity:6,TransactionDate:'2026-12-10',Remarks:'Point of sale'}
  ],
  'Dairy Products': [
    {Product_ID:2003,Product_Name:'Farmhouse Butter 250g',Category_ID:1,Supplier_ID:1,Purchase_Price:2.4,Selling_Price:3.6,Quantity:21,Expiry_Date:'2026-12-24'},
    {Product_ID:2004,Product_Name:'Mozzarella 200g',Category_ID:1,Supplier_ID:1,Purchase_Price:2.8,Selling_Price:4.1,Quantity:11,Expiry_Date:'2026-12-20'},
    {Product_ID:2005,Product_Name:'Vanilla Yogurt 500g',Category_ID:1,Supplier_ID:1,Purchase_Price:1.9,Selling_Price:2.9,Quantity:7,Expiry_Date:'2026-12-16'}
  ],
  'Sale Items': [
    {Sale_Item_ID:3,Sales_ID:8004,Product_ID:1008,Product_Name:'Almond Milk 1L',Quantity:2,Unit_Price:4.25,Discount:0,Total_Amount:8.5},
    {Sale_Item_ID:4,Sales_ID:8004,Product_ID:1014,Product_Name:'Organic Apples 1kg',Quantity:1,Unit_Price:5.2,Discount:0,Total_Amount:5.2},
    {Sale_Item_ID:5,Sales_ID:8005,Product_ID:1012,Product_Name:'Basmati Rice 2kg',Quantity:12,Unit_Price:8.5,Discount:6,Total_Amount:96},
    {Sale_Item_ID:6,Sales_ID:8005,Product_ID:1015,Product_Name:'Frozen Peas 500g',Quantity:8,Unit_Price:2.9,Discount:0,Total_Amount:23.2},
    {Sale_Item_ID:7,Sales_ID:8006,Product_ID:1010,Product_Name:'Blueberry Muffins 4pk',Quantity:2,Unit_Price:4.8,Discount:0,Total_Amount:9.6},
    {Sale_Item_ID:8,Sales_ID:8007,Product_ID:1016,Product_Name:'Dish Soap 500ml',Quantity:3,Unit_Price:3.1,Discount:0,Total_Amount:9.3},
    {Sale_Item_ID:9,Sales_ID:8008,Product_ID:1011,Product_Name:'Green Tea 20 bags',Quantity:4,Unit_Price:3.4,Discount:0,Total_Amount:13.6},
    {Sale_Item_ID:10,Sales_ID:8009,Product_ID:1013,Product_Name:'Dark Chocolate 100g',Quantity:2,Unit_Price:2.75,Discount:0,Total_Amount:5.5},
    {Sale_Item_ID:11,Sales_ID:8010,Product_ID:1009,Product_Name:'Cheddar Cheese 200g',Quantity:3,Unit_Price:5.6,Discount:0.5,Total_Amount:16.3}
  ]
};
additionalSeedData.Sales.push(
  {sale_id:8012,customer_id:501,employee_id:11,warehouse_id:1,sale_date:'2026-12-07T13:42',invoice_number:'INV-8012',subtotal:86.4,discount_amount:3,tax_amount:5, total_amount:88.4,sale_status:'Completed'},
  {sale_id:8013,customer_id:505,employee_id:13,warehouse_id:2,sale_date:'2026-12-07T18:05',invoice_number:'INV-8013',subtotal:142,discount_amount:5,tax_amount:8.22,total_amount:145.22,sale_status:'Completed'},
  {sale_id:8014,customer_id:502,employee_id:12,warehouse_id:1,sale_date:'2026-12-08T15:20',invoice_number:'INV-8014',subtotal:63.8,discount_amount:0,tax_amount:3.19,total_amount:66.99,sale_status:'Completed'},
  {sale_id:8015,customer_id:506,employee_id:14,warehouse_id:3,sale_date:'2026-12-08T19:12',invoice_number:'INV-8015',subtotal:118.5,discount_amount:6,tax_amount:6.25,total_amount:118.75,sale_status:'Completed'},
  {sale_id:8016,customer_id:503,employee_id:11,warehouse_id:2,sale_date:'2026-12-09T11:48',invoice_number:'INV-8016',subtotal:74.2,discount_amount:2,tax_amount:4.33,total_amount:76.53,sale_status:'Completed'},
  {sale_id:8017,customer_id:508,employee_id:13,warehouse_id:3,sale_date:'2026-12-09T20:16',invoice_number:'INV-8017',subtotal:156,discount_amount:10,tax_amount:7.3,total_amount:153.3,sale_status:'Completed'},
  {sale_id:8018,customer_id:504,employee_id:12,warehouse_id:1,sale_date:'2026-12-10T12:32',invoice_number:'INV-8018',subtotal:92.6,discount_amount:4,tax_amount:4.43,total_amount:93.03,sale_status:'Completed'},
  {sale_id:8019,customer_id:507,employee_id:14,warehouse_id:2,sale_date:'2026-12-10T16:54',invoice_number:'INV-8019',subtotal:47.5,discount_amount:0,tax_amount:2.38,total_amount:49.88,sale_status:'Completed'}
);
additionalSeedData.Payments.push(
  {Payment_ID:9911,Customer_id:501,Payment_Date:'2026-12-07',Payment_Amount:88.4,Payment_Method:'UPI',Payment_Status:'Paid',Transaction_ID:'UPI-8012',Remarks:'Invoice INV-8012'},
  {Payment_ID:9912,Customer_id:505,Payment_Date:'2026-12-07',Payment_Amount:145.22,Payment_Method:'Credit Card',Payment_Status:'Paid',Transaction_ID:'CC-8013',Remarks:'Invoice INV-8013'},
  {Payment_ID:9913,Customer_id:502,Payment_Date:'2026-12-08',Payment_Amount:66.99,Payment_Method:'Cash',Payment_Status:'Paid',Transaction_ID:'CSH-8014',Remarks:'Invoice INV-8014'},
  {Payment_ID:9914,Customer_id:506,Payment_Date:'2026-12-08',Payment_Amount:118.75,Payment_Method:'Debit Card',Payment_Status:'Paid',Transaction_ID:'DC-8015',Remarks:'Invoice INV-8015'},
  {Payment_ID:9915,Customer_id:503,Payment_Date:'2026-12-09',Payment_Amount:76.53,Payment_Method:'UPI',Payment_Status:'Paid',Transaction_ID:'UPI-8016',Remarks:'Invoice INV-8016'},
  {Payment_ID:9916,Customer_id:508,Payment_Date:'2026-12-09',Payment_Amount:153.3,Payment_Method:'Bank transfer',Payment_Status:'Paid',Transaction_ID:'BT-8017',Remarks:'Invoice INV-8017'},
  {Payment_ID:9917,Customer_id:504,Payment_Date:'2026-12-10',Payment_Amount:93.03,Payment_Method:'Credit Card',Payment_Status:'Paid',Transaction_ID:'CC-8018',Remarks:'Invoice INV-8018'},
  {Payment_ID:9918,Customer_id:507,Payment_Date:'2026-12-10',Payment_Amount:49.88,Payment_Method:'UPI',Payment_Status:'Paid',Transaction_ID:'UPI-8019',Remarks:'Invoice INV-8019'}
);Object.entries(additionalSeedData).forEach(([name, rows]) => modules[name].data.push(...rows));
const validation = {
  Products: { requiredKeys: ['product_id','product_name'] },
  Categories: { requiredKeys: ['category_name'], autoIncrementKey: 'category_id' },
  Suppliers: { requiredKeys: ['supplier_name'], autoIncrementKey: 'supplier_id' },
  Customers: { requiredKeys: ['customer_id','customer_name'] },
  Employees: { requiredKeys: ['Employee_ID'] },
  Purchases: { requiredKeys: ['purchase_id','product_id','quantity','unit_cost','line_total'], autoIncrementKey: 'purchase_item_id' },
  Sales: { requiredKeys: ['customer_id','employee_id','warehouse_id','sale_date','subtotal','total_amount'], autoIncrementKey: 'sale_id' },
  Payments: { requiredKeys: ['Payment_ID'] },
  Warehouses: { requiredKeys: ['WarehouseID'] },
  'Stock Transactions': { requiredKeys: ['ProductID','WarehouseID','TransactionType','Quantity','TransactionDate'], autoIncrementKey: 'TransactionID' },
  'Dairy Products': { requiredKeys: ['Product_ID'] },
  'Sale Items': { requiredKeys: ['Sale_Item_ID'] },
};
Object.entries(validation).forEach(([name, rules]) => Object.assign(modules[name], rules));
const sqlInputRules = {
  Products: { integerKeys: ['product_id','category_id','supplier_id','quantity'], maxLengths: { product_name: 50, description: 100 } },
  Categories: { integerKeys: ['category_id','aisle_number'], maxLengths: { category_name: 50, category_code: 10, description: 200, status: 20 } },
  Suppliers: { integerKeys: ['supplier_id'], maxLengths: { supplier_name: 100, contact_person: 50, phone: 15, email: 100, address: 200, city: 50 } },
  Customers: { integerKeys: ['customer_id'], maxLengths: { customer_name: 50, email: 100, phone: 15, address: 100, city: 30, customer_type: 20 } },
  Employees: { integerKeys: ['Employee_ID'], maxLengths: { First_Name: 50, Last_Name: 50, Gender: 10, Phone_Number: 15, Email_Address: 100 } },
  'Dairy Products': { integerKeys: ['Product_ID','Category_ID','Supplier_ID','Quantity'], maxLengths: { Product_Name: 100 } },
  Purchases: { integerKeys: ['purchase_item_id','purchase_id','product_id','quantity'] },
  Sales: { integerKeys: ['sale_id','customer_id','employee_id','warehouse_id'], maxLengths: { invoice_number: 30, sale_status: 20 } },
  'Sale Items': { integerKeys: ['Sale_Item_ID','Sales_ID','Product_ID','Quantity'], maxLengths: { Product_Name: 100 } },
  Payments: { integerKeys: ['Payment_ID','Customer_id'], maxLengths: { Payment_Method: 50, Payment_Status: 30, Transaction_ID: 50, Remarks: 200 } },
  Warehouses: { integerKeys: ['WarehouseID','Capacity'], maxLengths: { WarehouseName: 100, Location: 100, ManagerName: 100, ContactNumber: 15, WarehouseStatus: 20 } },
  'Stock Transactions': { integerKeys: ['TransactionID','ProductID','WarehouseID','Quantity'], maxLengths: { TransactionType: 20, Remarks: 100 } },
};
Object.entries(sqlInputRules).forEach(([name, rules]) => Object.assign(modules[name], rules));
export const chartSales = [{day:'Mon',sales:42000},{day:'Tue',sales:38500},{day:'Wed',sales:51200},{day:'Thu',sales:46800},{day:'Fri',sales:61200},{day:'Sat',sales:73500},{day:'Sun',sales:58400}];
export const stockMix = [{name:'Dairy & Eggs',value:32,color:'#174d38'},{name:'Pantry',value:24,color:'#25865b'},{name:'Beverages',value:19,color:'#7db593'},{name:'Bakery',value:14,color:'#c4d8c9'},{name:'Other',value:11,color:'#e4ebe5'}];

