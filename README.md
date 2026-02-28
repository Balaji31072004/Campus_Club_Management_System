# 🎓 Campus Club Management System

<div align="center">

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB.svg?logo=react)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.4-6DB33F.svg?logo=springboot)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**A modern, feature-rich platform for managing campus clubs, events, and members**

[Demo](#demo) • [Features](#features) • [Installation](#installation) • [Tech Stack](#tech-stack)

</div>

---

## ✨ Features

### 🎨 Modern UI/UX
- **Glassmorphism Design** - Beautiful frosted glass effects with backdrop blur
- **3D Animations** - Stunning Three.js powered landing page
- **Smooth Transitions** - Framer Motion page animations
- **Dark Theme** - Eye-friendly dark mode with gradient accents
- **Responsive** - Works seamlessly on all devices

### 🤖 AI-Powered
- **AI Assistant** - Floating chatbot for quick help and recommendations
- **Smart Search** - Intelligent search across clubs, events, and members

### 📊 Analytics Dashboard
- **Interactive Charts** - Area, Line, Pie, Radar, and Bar charts
- **Real-time Stats** - Live member counts, event attendance, engagement metrics
- **Performance Tracking** - Club performance and growth analytics

### 🏛️ Club Management
- **Create & Manage Clubs** - Full CRUD operations
- **Member Roles** - President, Vice President, Secretary, Treasurer, etc.
- **Club Categories** - Technology, Sports, Arts, Culture, Academic

### 📅 Event Management
- **Event Calendar** - Visual calendar with event scheduling
- **RSVP System** - Track event attendance
- **Event Categories** - Workshops, Conferences, Social, Sports

### 👥 Member Management
- **Member Profiles** - Detailed member information
- **Role Management** - Assign and manage roles
- **Activity Tracking** - Monitor member engagement

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI Framework |
| Tailwind CSS | 3.4.1 | Styling |
| Framer Motion | 10.18.0 | Animations |
| Three.js | 0.160.0 | 3D Graphics |
| Redux Toolkit | 2.0.1 | State Management |
| Recharts | 2.10.4 | Charts & Graphs |
| React Router | 6.21.2 | Navigation |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Spring Boot | 3.2.4 | Backend Framework |
| Spring Security | - | Authentication |
| Spring Data JPA | - | Database ORM |
| MySQL | 8.0 | Database |
| JWT | - | Token Auth |

## 🚀 Installation

### Prerequisites
- Node.js 18+
- Java 17+
- MySQL 8.0+

### Frontend Setup
```bash
cd reactapp
npm install
npm start
```
The app will run on `http://localhost:3000`

### Backend Setup
```bash
cd springapp
mvn spring-boot:run
```
The API will run on `http://localhost:8080`

### Database Configuration
Update `springapp/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/clubhub
spring.datasource.username=your_username
spring.datasource.password=your_password
```

## 📁 Project Structure

```
Campus_Club_Management_System/
├── reactapp/                    # Frontend Application
│   ├── public/
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   │   ├── ai/              # AI Assistant
│   │   │   ├── layout/          # Navbar, Sidebar, Footer
│   │   │   └── ui/              # Modal, Skeleton, etc.
│   │   ├── hooks/               # Custom React hooks
│   │   ├── layouts/             # Page layouts
│   │   ├── pages/               # Page components
│   │   ├── services/            # API services
│   │   ├── store/               # Redux store & slices
│   │   └── styles/              # Global styles
│   └── package.json
│
├── springapp/                   # Backend Application
│   ├── src/main/java/
│   │   └── com/examly/springapp/
│   │       ├── controller/
│   │       ├── model/
│   │       ├── repository/
│   │       └── service/
│   └── pom.xml
│
└── README.md
```

## 📸 Screenshots

### Landing Page
- 3D animated hero section with floating spheres
- Feature showcase with glassmorphism cards
- Pricing section and testimonials

### Dashboard
- Real-time statistics cards
- Interactive charts (Area, Line, Pie)
- Recent activity feed

### Clubs Management
- Grid and list view toggle
- Category filters
- Create/Edit club modal

### Analytics
- Comprehensive metrics
- Club performance comparison
- Engagement trends

## 🎯 Roadmap

- [x] Modern UI with glassmorphism
- [x] 3D landing page animations
- [x] AI Assistant chatbot
- [x] Interactive analytics dashboard
- [ ] Real-time notifications
- [ ] Mobile app (React Native)
- [ ] Advanced AI recommendations
- [ ] Integration with calendar apps

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

<div align="center">

**Built with ❤️ for Campus Communities**

</div>
