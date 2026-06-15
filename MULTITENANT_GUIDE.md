# 🚀 KotaConnect - Multi-Tenant Platform Guide

## 📋 Overview

KotaConnect is a **multi-tenant SaaS platform** that allows multiple food businesses to create and manage their own online storefronts. Each business gets:

- ✅ Their own customizable website
- ✅ Admin dashboard to manage menu & orders
- ✅ Real-time order tracking
- ✅ Branding control (colors, logo, name)
- ✅ Business settings and analytics

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────┐
│         KotaConnect Platform                │
├─────────────────────────────────────────────┤
│  
│  PUBLIC PAGES:
│  • platform.html         (Login/Signup Hub)
│  • business-storefront.html (Customer View)
│  • index.html            (Original Single-Tenant Demo)
│
│  BUSINESS OWNER PAGES:
│  • business-dashboard.html  (Management Panel)
│  • business-setup.html      (Initial Setup)
│
│  DATA STORAGE:
│  • LocalStorage (Demo)
│  • ├─ kotaOrders (orders per business)
│  • ├─ kotaMessages (contact messages)
│  • └─ businessSettings (business configs)
│
└─────────────────────────────────────────────┘
```

---

## 🎯 How to Use

### **For Customers**

1. Visit **platform.html** 
2. Tap on a demo business (KotaPlace or Friendly's)
3. Browse **business-storefront.html** as if it's their real website
4. Click "Order Now" to place orders
5. Orders saved in that business's database

### **For Business Owners**

1. **Register**: Go to platform.html → Sign up
2. **Customize**: Go to business-dashboard.html
   - Set branding (colors, logo, name)
   - Add menu items and prices
   - Update hours and location
3. **Manage**: View real-time orders and customer messages
4. **Analyze**: Check revenue and top-selling items

### **For Admins** (You - the Platform Owner)

1. View all businesses registered
2. Monitor overall platform analytics
3. Manage disputes and support
4. Handle payments/billing

---

## 📁 File Structure

```
Kotaconnect-main/
├── platform.html              # 🌍 Multi-tenant hub (login/signup)
├── business-dashboard.html    # 📊 Business owner dashboard
├── business-storefront.html   # 🛍️ Customer-facing storefront
├── business-setup.html        # ⚙️ Initial business setup (TODO)
├── index.html                 # 🏠 Original single-tenant demo
├── menu.html                  # 📋 Menu page
├── about.html                 # ℹ️ About page
├── gallery.html               # 🖼️ Gallery page
├── contact.html               # 📧 Contact page
├── admin.html                 # 👨‍💼 Admin dashboard
├── app.js                     # 🔧 Main JavaScript
└── README.md                  # 📖 This file
```

---

## 🔐 Authentication Flow

### **Current Setup (LocalStorage - Demo Only)**
```
User → Enters email/password → Stored in browser memory
      → Logged in with sessionStorage
      → Access business dashboard
```

### **Production Setup (Database)**
```
User → Enters credentials → Sent to Backend API
     → Verified against database
     → JWT token generated
     → Token stored in browser
     → Access dashboard with token
```

---

## 🏢 Business Isolation

Each business is completely isolated:

| Business | Data | Menu | Customers | Orders |
|----------|------|------|-----------|--------|
| KotaPlace | Private | Custom | Separate | Isolated |
| Friendly's Kota | Private | Custom | Separate | Isolated |
| Your Business | Private | Custom | Separate | Isolated |

---

## 📊 Data Flow Example

```
Customer Orders at KotaPlace:
1. Customer visits business-storefront.html?business=kotaplace
2. Clicks "Order Now" on Classic Kota (R30)
3. Order sent to addToOrder('Classic Kota', 'R30')
4. Saved: localStorage['kotaOrders']
5. Business owner sees it in business-dashboard.html
6. Can export as CSV or print

Each business has SEPARATE localStorage entries:
• kotaPlace_orders
• friendlyKota_orders
• etc.
```

---

## 🎨 Customization Options for Businesses

### **Branding**
- ✅ Business name
- ✅ Logo upload
- ✅ Color scheme (primary, secondary, accent)
- ✅ Tagline/description

### **Menu Management**
- ✅ Add/edit/delete items
- ✅ Set prices
- ✅ Categorize items
- ✅ Add descriptions

### **Settings**
- ✅ Location address
- ✅ Contact phone/email
- ✅ Operating hours
- ✅ About section

### **Analytics**
- ✅ Total orders
- ✅ Revenue tracking
- ✅ Customer count
- ✅ Popular items

---

## 💾 LocalStorage Schema

```javascript
// Orders (per business)
localStorage['kotaPlace_orders'] = [
  {
    id: 1681234567890,
    item: "Classic Kota",
    price: "R30",
    timestamp: "2:45 PM"
  },
  // ...more orders
]

// Business Settings
localStorage['kotaPlace_settings'] = {
  businessName: "KotaPlace",
  primaryColor: "#667eea",
  phone: "082 555 1234",
  location: "Downtown, City",
  hours: "8AM - 8PM"
}

// Messages
localStorage['kotaPlace_messages'] = [
  {
    name: "John Doe",
    email: "john@example.com",
    phone: "082 123 4567",
    subject: "Order Question",
    message: "Can I customize my order?",
    timestamp: "2026-04-13 14:30"
  }
]
```

---

## 🔄 Next Steps (Production Implementation)

To turn this into a real production platform:

### **Backend (Node.js/Express)**
```javascript
// API Endpoints needed:
POST   /api/auth/register      // Register business
POST   /api/auth/login         // Login
GET    /api/businesses/:id     // Get business data
POST   /api/orders             // Create order
GET    /api/orders/:businessId // Get orders
PUT    /api/settings/:businessId // Update settings
```

### **Database (MongoDB/PostgreSQL)**
```
collections:
├── businesses (id, name, email, password_hash, settings)
├── orders (id, businessId, item, price, timestamp)
├── messages (id, businessId, name, email, message)
└── customizations (id, businessId, colors, logo, etc.)
```

### **Features to Add**
- [x] Multi-tenant architecture
- [ ] Real database integration
- [ ] Payment processing (PayPal, Stripe)
- [ ] Email notifications
- [ ] SMS alerts for new orders
- [ ] Customer reviews/ratings
- [ ] Delivery integration
- [ ] Advanced analytics dashboard
- [ ] API for third-party integrations
- [ ] Mobile app

---

## 🧪 Testing the Multi-Tenant Setup

### **Test Scenario 1: Two Different Businesses**

```
1. Open platform.html
2. Click "Demo: KotaPlace"
3. In business-dashboard.html, customize branding to RED
4. Add menu items for KotaPlace
5. Open business-storefront.html - should show RED theme

6. Then, switch to "Demo: Friendly's Kota"
7. In business-dashboard.html, customize branding to BLUE
8. Add DIFFERENT menu items
9. Open storefront - should show BLUE theme with different menu

RESULT: Two businesses, same platform, completely different appearances!
```

### **Test Scenario 2: Order Isolation**

```
1. Place order in KotaPlace storefront (Console: addToOrder())
2. Go to KotaPlace admin → see order
3. Place order in Friendly's Kota storefront
4. Go to Friendly's admin → see ONLY their order
5. Orders are NOT mixed!
```

---

## 📊 User Roles

### **1. Customer**
- Views storefront
- Places orders
- Sends messages
- No account needed (anonymous)

### **2. Business Owner**
- Registers for account
- Customizes business
- Manages menu
- Tracks orders
- Views analytics

### **3. Platform Admin** (You)
- Manages all businesses
- Approves/rejects registrations
- Handles billing
- Monitors platform health

### **4. Super Admin**
- Full system access
- Can impersonate any user
- Platform configuration
- Database management

---

## 🚀 Deployment Options

### **Option 1: Traditional Server**
- Host on AWS/GCP/DigitalOcean
- Run Node.js backend
- PostgreSQL database
- Multi-tenant aware DNS/routing

### **Option 2: Subdomain-Based**
- kotaplace.kotasconnect.com → KotaPlace business
- friendly.kotasconnect.com → Friendly's Kota
- Each points to same app, different data loaded

### **Option 3: SaaS (Cloud)**
- Heroku, Vercel, Netlify
- Serverless functions (AWS Lambda)
- Cloud database (Firebase, MongoDB Atlas)

---

## 💡 Key Concepts

### **Tenant Isolation**
Each business's data is completely separate and secure. One business can't see another's data.

### **Data Tenancy**
```
Query: Get all orders
Code: db.orders.find({ businessId: "kotaplace" })
Result: Only KotaPlace orders returned
```

### **UI Configuration**
Each business sees different UI based on their settings:
```javascript
// Different for each tenant
const primaryColor = getData('primaryColor'); // #667eea or #ff6b6b?
const businessName = getData('businessName'); // KotaPlace or Friendly's?
```

---

## ❓ FAQ

**Q: Can businesses see each other's data?**
A: No! Data is completely isolated by businessId.

**Q: Can customers without accounts place orders?**
A: Yes! Current system is anonymous. Easy to add accounts later.

**Q: Is this production-ready?**
A: No, it's a demo. Production needs database, authentication, payments.

**Q: How many businesses can it support?**
A: Demo version: Limited by localStorage (~5-10MB)
   Production: Unlimited with proper database

**Q: Can businesses have their own domains?**
A: Yes! Set up subdomains and point them to your platform.

---

## 📞 Support

Questions? Problems? Here's what to do:

1. Check console (F12) for errors
2. Verify localStorage has data
3. Try incognito mode (fresh cookie)
4. Clear browser cache

---

## 📈 Success Metrics

Track these to measure multi-tenant success:

- Total businesses registered
- Monthly active businesses
- Orders per business
- Revenue per business
- Customer retention
- Business retention
- Average order value

---

## 🎓 Learning Path

This project teaches:

1. **Architecture**: Multi-tenant systems
2. **Frontend**: React would follow this pattern
3. **Backend**: How SaaS platforms work
4. **Database**: Data isolation and security
5. **Scaling**: Horizontal vs vertical scaling
6. **DevOps**: Containerization with Docker/K8s

---

**Made with ❤️ by GitHub Copilot**

Last Updated: April 13, 2026
