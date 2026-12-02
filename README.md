# Madhura Sarees

A full-stack e-commerce web application designed to showcase and manage traditional sarees, jewellery, embroidery designs, and women's essentials.

## Features

- **Product Catalog:** Browse products across multiple categories.
- **Product Details:** View individual product pages with product images and information.
- **Category-Based Browsing:** Explore Sarees, Jewellery, Embroidery Designs, Cloth Pieces, and Women's Essentials.
- **Admin Dashboard:** Manage product listings through a dedicated admin interface.
- **Product Management:** Add and manage products with image uploads.
- **Cloud Image Storage:** Store and retrieve product images using Cloudinary.
- **Admin Authentication:** Secure admin login and access control.
- **Responsive Interface:** User-friendly shopping experience across devices.

## Tech Stack

**Backend**
- Java 21
- Spring Boot
- Spring Data JPA
- Spring Security

**Frontend**
- HTML5
- CSS3
- JavaScript

**Database & Services**
- PostgreSQL
- Neon
- Cloudinary

**Deployment**
- Render
- Vercel

## Project Structure

```text
Madhura-Sarees/
├── backend/
│   └── src/
│       └── main/
│           ├── java/
│           └── resources/
├── frontend/
│   ├── index.html
│   ├── admin.html
│   ├── app.js
│   ├── admin.js
|   ├── assets
│   ├── config.js
│   └── styles.css
└── README.md
```

## Getting Started

### Prerequisites

- Java 21
- Maven
- PostgreSQL
- A Cloudinary account

### Backend Setup

1. Clone the repository.

```bash
git clone https://github.com/madhurameenakshi0195/Botique.git
```

2. Navigate to the backend directory.

```bash
cd Botique/backend
```

3. Configure the required environment variables:

```env
DATABASE_URL=your_database_url
DATABASE_USERNAME=your_database_username
DATABASE_PASSWORD=your_database_password
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

4. Run the Spring Boot application.

```bash
mvn spring-boot:run
```

### Frontend Setup

Open `frontend/index.html` in your browser or run it using a local development server.

Configure the backend API URL in `config.js` if required.

## Live Demo

- **Website:** https://madhurasarees.vercel.app
- **Backend:** https://madhura-sarees.onrender.com

## Author

**Madhura Meenakshi**

[GitHub](https://github.com/madhurameenakshi0195)

---

Built to bring traditional fashion collections into a simple and accessible online shopping experience.