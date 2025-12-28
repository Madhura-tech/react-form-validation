# React Form Validation with Routing

A complete React form with comprehensive validation, responsive design, and routing functionality.

## 🎯 Features

### Form Fields with Validation
- **First Name & Last Name**: Required fields
- **Username**: Required, minimum 3 characters
- **Email**: Required, valid email format
- **Password**: Required, minimum 6 characters, show/hide toggle
- **Phone Number**: Country code dropdown + 10-digit validation
- **Country & City**: Required dropdown and text input
- **PAN**: Required, format validation (ABCDE1234F)
- **Aadhaar**: Required, 12-digit validation

### Validation Features
- ✅ Real-time validation on input change
- ✅ Conditional error message rendering
- ✅ Error highlighting with red borders
- ✅ Submit button disabled until form is valid
- ✅ Comprehensive regex validation for PAN, Aadhaar, email, phone

### UI/UX Features
- 📱 Fully responsive design
- 👁️ Password show/hide toggle
- 🎨 Clean, minimal interface
- ⚡ Smooth transitions and hover effects
- 📋 Form data display on success page

### Routing
- 🔄 React Router for navigation
- 📄 Form submission redirects to details page
- 🔙 Back navigation functionality
- 📊 State passing between routes

## 🚀 Quick Start

1. **Install dependencies**:
```bash
npm install
```

2. **Start development server**:
```bash
npm start
```

3. **Open browser**: http://localhost:3000

## 📱 Responsive Design

- **Desktop**: Two-column layout for optimal space usage
- **Mobile**: Single-column layout with stacked fields
- **Tablet**: Adaptive layout that adjusts to screen size

## 🔧 Validation Rules

| Field | Validation |
|-------|------------|
| First/Last Name | Required, non-empty |
| Username | Required, min 3 characters |
| Email | Required, valid email format |
| Password | Required, min 6 characters |
| Phone | Required, exactly 10 digits |
| Country/City | Required selection/input |
| PAN | Required, format: ABCDE1234F |
| Aadhaar | Required, exactly 12 digits |

## 🎨 Key Components

### UserForm.js
- Main form component with useState hooks
- Real-time validation logic
- Conditional rendering for errors
- Form submission handling

### UserDetails.js
- Success page displaying submitted data
- Route state management
- Back navigation functionality

### App.css
- Responsive CSS with mobile-first approach
- Error state styling
- Clean, professional design

## 📊 Demo Flow

1. **Form Validation**: Fill out all required fields with proper formats
2. **Error Handling**: See real-time validation messages
3. **Submit**: Button enables only when all fields are valid
4. **Success Page**: View submitted data in organized format
5. **Navigation**: Return to form for new submissions

Perfect for user registration, data collection, and form validation learning!