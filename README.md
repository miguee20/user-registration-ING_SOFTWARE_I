# Book Library Management System

A modern web application for user registration, authentication, and book library management built with JavaScript and Supabase.

## Features

### User Management
- **User Registration:** Secure sign-up with email validation  
- **Email Verification:** Automatic confirmation emails sent via EmailJS  
- **Admin Panel:** User account activation/deactivation system  
- **Authentication:** UUID-based login system with email verification  

### Library System
- **Book Catalog:** Complete database-driven book collection  
- **Reading Progress Tracking:** Mark books as unread, reading, or completed  
- **Rating System:** 5-star rating system for completed books  
- **Advanced Search:** Real-time search by title, author, genre, or description  
- **Personal Library:** Individual user reading history and preferences  

### Admin Features
- **User Management:** Activate/deactivate user accounts  
- **Multi-admin Support:** Multiple administrator emails supported  
- **User Analytics:** View all registered users and their status  

## Tech Stack
- **Frontend:** Vanilla JavaScript (ES6+)  
- **Backend:** Supabase (PostgreSQL)  
- **Authentication:** Custom UUID-based system  
- **Email Service:** EmailJS integration  
- **Storage:** Supabase Storage  
- **Deployment:** Vite-based build system  

## Key Features Implementation

### User Registration Flow
1. User submits registration form  
2. Client-side validation with Value Objects  
3. Server-side email uniqueness check  
4. User creation in Supabase  
5. Automatic email confirmation sent via EmailJS  

### Authentication System
- UUID and email-based login  
- Account activation check (admin-required)  
- Session persistence with `localStorage`  
- Role-based routing (user vs admin)  

### Search Functionality
- Real-time filtering across multiple fields  
- Case-insensitive search  
- Results counter  
- Empty state handling  

## Usage
- **Registration:** Users sign up with email, DPI, name, and age  
- **Activation:** Admin approves accounts via admin panel  
- **Login:** Users log in with their UUID and email  
- **Book Management:** Browse, search, and track reading progress  
- **Admin Panel:** Manage user accounts and view statistics  
