# CRAVINGS: RESTAURANT RECOMMENDATION & FOOD DISCOVERY PLATFORM

**A Minor Project-I Report Submitted in Partial Fulfilment for the Award of Bachelor of Technology in Computer Science & Engineering (Artificial Intelligence & Data Science)**

---

## TITLE PAGE

**Submitted to**  
**RAJIV GANDHI PROUDYOGIKI VISHWAVIDYALAYA, BHOPAL (M.P.)**

**MINOR PROJECT-I REPORT**  
**Academic Session: 2026–27**

### Project Title
**CRAVINGS: Restaurant Recommendation & Food Discovery Platform**

### Submitted By

| Student Name | Enrollment Number |
| :--- | :--- |
| **Mohd. Atif Khan** | `0103AD241123` |
| **Pushkar Nema** | `0103AD241163` |
| **Harshita Yadav** | `0103AD241092` |
| **Harshit Gupta** | `0103AD241091` |

### Under the Guidance of
**Prof. Nandita Tiwari**  
Project Guide, Department of CSE-AIDS

### Department & Institution
**Department of CSE-AIDS**  
**Lakshmi Narain College of Technology, Bhopal (M.P.)**  
**Academic Session 2026–27**

---

## CERTIFICATE

**LAKSHMI NARAIN COLLEGE OF TECHNOLOGY, BHOPAL (M.P.)**  
**DEPARTMENT OF CSE-AIDS**

This is to certify that the Minor Project-I report entitled **"CRAVINGS: Restaurant Recommendation & Food Discovery Platform"** is submitted by **Mohd. Atif Khan (`0103AD241123`)**, **Pushkar Nema (`0103AD241163`)**, **Harshita Yadav (`0103AD241092`)**, and **Harshit Gupta (`0103AD241091`)** in partial fulfilment of the requirements for the award of the **Bachelor of Technology** degree in **Computer Science & Engineering (Artificial Intelligence & Data Science)** at **Lakshmi Narain College of Technology, Bhopal**, under the guidance of **Prof. Nandita Tiwari**, during the academic session **2026–27**.

This report documents the system architecture, database schema design, frontend and backend implementation, codebase audit, and validation plan based strictly on the verified source files inspected in the project repository. Any runtime verification items, screenshots, and pending test executions marked in this document must be completed against the running build prior to final bound submission.

| Guided By | Approved By |
| :---: | :---: |
| \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ | \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ |
| **Prof. Nandita Tiwari** | **Dr. Tripti Saxena** |
| Project Guide | Head of Department |
| Department of CSE-AIDS | Department of CSE-AIDS |

---

## ACKNOWLEDGEMENT

We express our sincere gratitude to **Prof. Nandita Tiwari**, Project Guide, Department of CSE-AIDS, Lakshmi Narain College of Technology, Bhopal, for her continuous guidance, technical review, and academic support during the planning, source inspection, and preparation of this Minor Project-I report.

We also extend our heartfelt thanks to **Dr. Tripti Saxena**, Head of the Department of CSE-AIDS, for her encouragement, institutional leadership, and academic support. We thank **Lakshmi Narain College of Technology, Bhopal**, and **Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal**, for providing the academic framework and opportunity to undertake this full-stack engineering project.

Finally, we acknowledge our team's collaborative effort in auditing the `cravings` client and server codebase—distinguishing reachable runtime behavior from unmounted routes, standalone UI components, and future recommendation features—so that this report reflects verifiable engineering evidence.

| Signature: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ | Signature: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ |
| :--- | :--- |
| **Mohd. Atif Khan (`0103AD241123`)** | **Pushkar Nema (`0103AD241163`)** |

| Signature: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ | Signature: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ |
| :--- | :--- |
| **Harshita Yadav (`0103AD241092`)** | **Harshit Gupta (`0103AD241091`)** |

---

## ABSTRACT

**Cravings** is a web-based food discovery, restaurant exploration, and multi-role delivery platform structured as a decoupled full-stack JavaScript application. The frontend is built with **React 19**, **Vite 8**, **React Router DOM 7**, **Tailwind CSS 4**, **DaisyUI 5**, **Axios**, **GSAP**, and **Three.js** (`@react-three/fiber` and `@react-three/drei`), while the backend REST API is built on **Node.js**, **Express 5**, and **MongoDB** using **Mongoose 8**.

Source inspection of the checked-in repository reveals a clear separation between implemented, connected workflows and partially integrated or planned modules:

1. **Implemented and Connected Workflows:** The client provides a scroll-animated landing intro (`Intro` / `HeroAnimation` using 240 preloaded image frames and GSAP ScrollTrigger), a 3D/layered hero landing page (`Home` / `Hero` / `HeroCanvas`), user registration (`POST /auth/register` with `bcrypt` password hashing), user login (`POST /auth/login` with role-based client redirection across `customer`, `restaurant`, `rider`, and `admin`), client-side `AuthContext` persistence via `localStorage`, and mounted profile read/update endpoints (`GET /dashboard/profile/:id` and `PUT /dashboard/profile/:id`).
2. **Partially Integrated / Disconnected Modules:** The server defines eight comprehensive Mongoose models (`User`, `Restaurant`, `Menu`, `Order`, `Customer`, `Rider`, `Contact`, and `OTP`) and controller logic for restaurant management (`restaurant.controller.js`) and public restaurant listing/detail retrieval (`public.controller.js`). However, `server/src/index.js` mounts only `/auth`, `/dashboard`, and `/` (`POST /contact-us`). The `restaurant.route.js` router is unmounted, references mismatched singular import paths (`../controller/...` and `../middleware/auth.middelware.js`), and relies on an absent `server/src/utils/image.service.js` module. Similarly, `GetAllRestaurants` and `GetRestaurantDetails` have no bound routes in `public.route.js`; the client contact form lacks an `onSubmit` handler; `AuthProtect` in `auth.middleware.js` is a pass-through stub; and several role dashboard sub-views render placeholder or static UI data.
3. **Intended / Future Product Scope:** Mood- and ambience-oriented restaurant discovery, personalized recommendation ranking, end-to-end cart/order placement, OTP password recovery, and real-time rider dispatch represent the broader product vision and schema readiness, rather than currently wired runtime flows.

This report documents the problem domain, literature context, objectives, requirements, system architecture, database schemas, environment configuration, UI walkthroughs, source-code structure, testing plan (marked *Not Run Yet*), current limitations, and a concrete roadmap to complete full integration.

**Keywords:** Food Discovery, Restaurant Recommendation, Full-Stack Web Application, React, Vite, Express, MongoDB, Mongoose, Role-Based Dashboards.

---

## TABLE OF CONTENTS (INDEX)

| S.No. | Chapter / Section | Description |
| :---: | :--- | :--- |
| — | **Front Matter** | Title Page, Certificate, Acknowledgement, Abstract |
| **1** | **Problem Domain Description** | Domain background, sub-areas, manual baseline, proposed solution, evidence boundaries |
| **2** | **Literature Survey** | Evolution of food discovery, academic approaches, core stack review, research gaps |
| **3** | **Major Objective and Scope of Project** | Primary/specific objectives, functional/data/technical scope, roles, boundaries, success criteria |
| **4** | **Problem Analysis and Requirement Specification** | Existing vs. proposed comparison, `FR-xx` & `NFR-xx` tables, hardware/software specs, feasibility |
| **5** | **Detailed System Design** | Architecture, DFDs (Level-0/1/2), Use Case, Activity, Sequence, ER & Schema Design, security notes |
| **6** | **Hardware and Software Platform Environment** | Hardware roles, technology deep-dives, environment setup, `.env` configuration, run commands |
| **7** | **Snapshots of Input and Output** | Screen-by-screen UI documentation, input/action/output flows, verified screenshot placeholders |
| **8** | **Implementation & Coding Walkthrough** | Complete file organization, entry points, routes, controllers, models, client routing & state |
| **9** | **Testing, Validation, Limitations & Future Scope** | Validation plan & `TC-xx` table (*Not Run Yet*), integration/security gaps, enhancement roadmap |
| **10** | **Conclusion and References** | Summary conclusion, achievements, learning outcomes, academic & technical references |
| — | **Appendix / Pre-Submission Checklist** | Actionable items before final bound report submission |

---

## LIST OF FIGURES

| Figure No. | Title | Section |
| :---: | :--- | :--- |
| **Fig. 1.1** | Conceptual End-to-End Request and Data Lifecycle in Cravings | Chapter 1 |
| **Fig. 5.1** | High-Level System Architecture & Route Integration Boundary | Chapter 5 |
| **Fig. 5.2** | Connected Authentication & Profile Request Workflow | Chapter 5 |
| **Fig. 5.3** | Context-Level Data Flow Diagram (Level-0 DFD) | Chapter 5 |
| **Fig. 5.4** | Level-1 Data Flow Diagram — User Registration Flow | Chapter 5 |
| **Fig. 5.5** | Level-2 Data Flow Diagram — User Login Verification Flow | Chapter 5 |
| **Fig. 5.6** | System Use Case Overview Across Platform Actors | Chapter 5 |
| **Fig. 5.7** | Registration Activity Flow Derived from `Register.jsx` & `auth.controller.js` | Chapter 5 |
| **Fig. 5.8** | Sequence Diagram — User Registration and Login Flow | Chapter 5 |
| **Fig. 5.9** | Entity-Relationship (ER) Diagram of Cravings Mongoose Models | Chapter 5 |
| **Fig. 7.1** | Landing Intro Scroll Animation (`Intro.jsx` / `HeroAnimation.jsx`) *(Placeholder)* | Chapter 7 |
| **Fig. 7.2** | Home Hero & 3D Floating Scene (`home.jsx` / `Hero.jsx` / `HeroCanvas.jsx`) *(Placeholder)* | Chapter 7 |
| **Fig. 7.3** | User Login Page (`Login.jsx`) *(Placeholder)* | Chapter 7 |
| **Fig. 7.4** | Multi-Role Registration Page (`Register.jsx`) *(Placeholder)* | Chapter 7 |
| **Fig. 7.5** | Contact Us Page (`contact.jsx`) *(Placeholder)* | Chapter 7 |
| **Fig. 7.6** | Customer Dashboard — Overview & Edit Profile (`pages/dashboard/overview.jsx`) *(Placeholder)* | Chapter 7 |
| **Fig. 7.7** | Restaurant Dashboard — Settings & Menu Management (`RestaurantDashboard.jsx`) *(Placeholder)* | Chapter 7 |
| **Fig. 7.8** | Rider & Admin Dashboards (`RiderDashboard.jsx`, `AdminDashboard.jsx`) *(Placeholder)* | Chapter 7 |

---

## LIST OF TABLES

| Table No. | Title | Section |
| :---: | :--- | :--- |
| **Table 1.1** | Evidence Audit and Scope Boundary | Chapter 1 |
| **Table 2.1** | Technology Stack Role and Manifest vs. Runtime Evidence | Chapter 2 |
| **Table 2.2** | Comparative Analysis of Food Discovery Approaches | Chapter 2 |
| **Table 3.1** | Data and Entity Scope Defined in Mongoose Schemas | Chapter 3 |
| **Table 3.2** | Platform User Roles and Current Implementation Status | Chapter 3 |
| **Table 3.3** | Project Boundaries and Out-of-Scope / Pending Features | Chapter 3 |
| **Table 4.1** | Existing Manual Baseline vs. Proposed Cravings Platform | Chapter 4 |
| **Table 4.2** | Source-Traced Functional Requirements (`FR-01` to `FR-12`) | Chapter 4 |
| **Table 4.3** | Non-Functional Requirements (`NFR-01` to `NFR-08`) | Chapter 4 |
| **Table 4.4** | Recommended Development Hardware Specifications | Chapter 4 |
| **Table 4.5** | Software Requirements and Development Tooling | Chapter 4 |
| **Table 4.6** | Client and Server Package Dependency Summary | Chapter 4 |
| **Table 4.7** | Multi-Dimensional Feasibility Assessment | Chapter 4 |
| **Table 5.1** | Mounted vs. Unmounted Server API Endpoints | Chapter 5 |
| **Table 5.2** | Frontend-to-Backend Endpoint Mismatch Audit | Chapter 5 |
| **Table 5.3** | System Use Case Specification by Actor | Chapter 5 |
| **Table 5.4** | Core Architectural Component Summary | Chapter 5 |
| **Table 5.5** | Complete Mongoose Data Model & Relationship Matrix | Chapter 5 |
| **Table 6.1** | Hardware Environment Roles | Chapter 6 |
| **Table 6.2** | Hardware Verification Template (For Final Submission) | Chapter 6 |
| **Table 6.3** | Server Environment Variables Template | Chapter 6 |
| **Table 7.1** | Role-Oriented Frontend Areas and Server Integration Matrix | Chapter 7 |
| **Table 8.1** | Complete Project File Organization (`client/` and `server/`) | Chapter 8 |
| **Table 9.1** | Comprehensive Validation & Test Case Plan (`TC-01` to `TC-16`) | Chapter 9 |
| **Table 9.2** | Summary of Current Codebase Limitations and Severity | Chapter 9 |

---

# CHAPTER 1: PROBLEM DOMAIN DESCRIPTION

## 1.1 Introduction

Selecting a meal, cuisine, or dining venue from dozens of local restaurants is an everyday decision problem shaped by dietary preferences, budget, availability, and dining context. Modern digital food discovery and delivery platforms organize restaurant catalogs, menus, pricing, and fulfillment logistics into a single web or mobile interface so users can browse options, evaluate dishes, and initiate orders without visiting physical venues or contacting restaurants individually.

**Cravings** is conceived as a full-stack **Restaurant Recommendation & Food Discovery/Delivery Platform**. Its product vision encompasses interactive restaurant discovery, dish exploration, multi-role operations (serving customers, restaurant managers, delivery riders, and platform administrators), and contextual exploration aligned with user preferences such as cuisine and ambience.

In accordance with strict engineering documentation standards, this report distinguishes clearly between:
1. **Product Domain Context:** The conceptual food discovery, recommendation, and delivery lifecycle described in project goals and reflected in database schemas and UI layouts; and
2. **Verified Codebase State:** The exact routes, controllers, schemas, and React components currently present and reachable in the inspected `client/` and `server/` directories.

---

## 1.2 Description of the Problem Domain

A digital food discovery and delivery ecosystem spans five tightly coupled functional sub-areas. Below is an analysis of each sub-area alongside its current representation in the **Cravings** repository.

### 1.2.1 Restaurant Discovery and Listing
Customers looking for food need structured access to restaurant profiles, including restaurant names, descriptions, cuisine categories, dietary classification (`veg`, `non-veg`, `jain`, `vegan`, `both`), serving hours, open/closed status, geolocation coordinates, and aggregate ratings.
- **Repository Status:** The `Restaurant` Mongoose model (`server/src/models/restaurant.model.js`) defines all of these attributes, and `public.controller.js` defines `GetAllRestaurants` and `GetRestaurantDetails`. However, these handlers are not bound to routes in `public.route.js`, and no restaurant discovery listing page exists in `client/src/App.jsx`.

### 1.2.2 Menu Exploration and Dietary Filtering
Effective food platforms present categorized menus (`Appetizer`, `Main Course`, `Dessert`, `Pizza`, `Burger`, `Beverage`, etc.), dietary tags (`Vegetarian`, `Non-Vegetarian`, `Vegan`, `Gluten-Free`, etc.), item images, prices, and availability flags (`available`, `unavailable`, `discontinued`), plus merchandising flags (`isTopRated`, `isRecommended`, `isNew`).
- **Repository Status:** The `Menu` schema (`server/src/models/menu.model.js`) models embedded `menuItems` with all 21 categories, 7 dietary food types, soft-delete (`isDeleted`), and recommendation/status flags. On the frontend, `RestaurantMenu.jsx` and its modals (`AddNewItemModal.jsx`, `EditOrViewItem.jsx`, `ConfirmModal.jsx`) implement a rich management interface, and `restaurant.controller.js` implements CRUD logic—but `RestaurantMenu` is not rendered in `RestaurantDashboard.jsx`, and `restaurant.route.js` is unmounted.

### 1.2.3 Cuisine, Ambience, and Mood Context
Beyond keyword search, modern recommendation systems leverage contextual attributes—such as dining mood, occasion, ambience, or curated tags ("top rated", "recommended", "new")—to surface relevant restaurants and dishes.
- **Repository Status:** Menu items include boolean flags (`isTopRated`, `isRecommended`, `isNew`), and restaurants include `cuisineTypes`, `restaurantType`, and `averageRating`. However, no mood/ambience taxonomy, ranking formula, collaborative filtering engine, or recommendation endpoint exists in the current source code.

### 1.2.4 Multi-Role Platform Operations
A complete delivery marketplace coordinates four distinct user personas:
- **Customer:** Discovers restaurants, manages addresses, places orders, tracks delivery, and maintains a wishlist/profile.
- **Restaurant Manager:** Maintains business details, legal/banking records, serving hours, photos, menu items, and incoming orders.
- **Delivery Rider:** Manages vehicle/KYC documents, toggles availability, accepts/delivers assigned orders, and tracks earnings.
- **Administrator:** Oversees platform users, restaurants, orders, and compliance.
- **Repository Status:** All four roles are represented in `User.registerAs` enum and have dedicated dashboard route paths and component directories in `client/`. Only registration (`customer`, `restaurant`, `rider`), login redirection, and generic user profile read/update (`GET/PUT /dashboard/profile/:id`) are currently connected end to end.

### 1.2.5 Order and Delivery Lifecycle
An end-to-end delivery system manages cart assembly, itemized billing (subtotal, platform fee, convenience fee, tax, delivery charge, discount, final total), payment processing (`card`, `upi`), and state transitions (`pending` $\rightarrow$ `accepted` $\rightarrow$ `preparing` $\rightarrow$ `ready` $\rightarrow$ `pickedUp` $\rightarrow$ `onTheWay` $\rightarrow$ `outForDelivery` $\rightarrow$ `delivered` / `cancelled`).
- **Repository Status:** `OrderSchema` (`server/src/models/order.model.js`) comprehensively models these fields and states, but there are **no order routes, no order controllers, no cart state, and no payment gateway integration** in the current snapshot.

---

## 1.3 Existing System and Limitations of Manual/Fragmented Discovery

In a conventional or fragmented discovery workflow without a unified platform:
1. **Scattered Information Sources:** Menus, prices, and operating hours are distributed across physical pamphlets, social media pages, static websites, or phone enquiries.
2. **Inconsistent Dietary & Availability Clarity:** Users cannot easily filter across restaurants by dietary preference (e.g., Jain, Vegan, Pure Veg) or verify in real time whether a kitchen or specific dish is currently available.
3. **Lack of Structured Comparison:** Comparing prices, cuisines, and ratings across multiple restaurants requires manual switching across disconnected tabs or calls.
4. **Disconnected Stakeholder Coordination:** Without shared digital records linking customers, restaurant kitchens, and delivery riders, order tracking and status updates rely on manual phone calls.
5. **No Contextual Guidance:** Static lists do not adapt to user mood, dining occasion, or curated quality signals (`isTopRated`, `isRecommended`).

*Note:* This characterization serves as a conceptual domain baseline rather than an empirical evaluation of any named commercial competitor.

---

## 1.4 Proposed System Overview

The **Cravings** platform is designed to unify food discovery, multi-role restaurant/rider operations, and order fulfillment into a cohesive **MERN-architecture** web application (MongoDB, Express 5, React 19, Node.js):

- **Interactive Frontend Experience:** Built with React 19, Vite 8, Tailwind CSS 4, DaisyUI 5, GSAP scroll-scrubbed frame animations, and Three.js (`@react-three/fiber` / `@react-three/drei`) 3D visual elements to create an engaging entry experience.
- **Role-Aware Account & Dashboard Architecture:** Supports registration and login for distinct account roles, persisting client session state in `AuthContext` (`localStorage`) and routing users to role-specific dashboard views (`/customer/dashboard`, `/restaurant/dashboard`, `/rider/dashboard`, `/admin/dashboard`).
- **Modular REST API & Document Persistence:** Separates Express routing (`routes/`), business logic (`controllers/`), middleware (`middlewares/`), and MongoDB schemas (`models/`) via Mongoose 8.

### 1.4.1 Role of Web Technologies and Recommendation Concepts in Context
While the project title and academic framing (B.Tech. CSE-AIDS) situate **Cravings** as a *Restaurant Recommendation & Food Discovery Platform*, the current Minor Project-I codebase establishes the **web application scaffold, visual presentation layer, authentication entry points, and relational/embedded MongoDB data models** required before an algorithmic recommendation or ranking layer can be built. No machine learning model, collaborative filter, or scoring pipeline is currently implemented in code; instead, `MenuSchema` (`isTopRated`, `isRecommended`, `isNew`) and `RestaurantSchema` (`cuisineTypes`, `restaurantType`, `averageRating`) provide the structural hooks for future ranking and mood/ambience tagging.

### 1.4.2 Need for the System
1. **Centralized Multi-Role Platform:** Consolidates customer discovery, restaurant catalog management, rider logistics, and admin oversight within one unified codebase.
2. **Engaging Visual Discovery:** Combines modern 2D/3D web rendering with clean, theme-consistent UI tokens (`cravings` DaisyUI theme) to improve user engagement during food browsing.
3. **Scalable Document Modeling:** Captures complex real-world food-tech entities—including nested menu arrays, geo-coordinates, legal/banking verification records, and itemized billing—in structured Mongoose schemas.

### 1.4.3 End-to-End Request and Data Workflow (Conceptual vs. Currently Wired)

```text
[User Browser (React 19 + Vite)]
   │
   ├── (1) Wired Flow: Auth & Profile
   │     ├── POST /auth/register ──► auth.controller (bcrypt hash) ──► MongoDB (users)
   │     ├── POST /auth/login    ──► auth.controller (bcrypt compare) ──► AuthContext (localStorage)
   │     └── GET/PUT /dashboard/profile/:id ──► dashboard.controller ──► MongoDB (users)
   │
   ├── (2) Server-Only / Unwired Flow: Contact & Public Discovery
   │     ├── POST /contact-us (mounted on server; Contact.jsx form has no onSubmit handler)
   │     └── GetAllRestaurants / GetRestaurantDetails (controller exists; no route bound)
   │
   └── (3) Scaffolded / Future Flow: Restaurant Menu, Orders, Rider, Recommendations
         ├── Restaurant router unmounted + broken imports + missing image.service.js
         └── Order/Customer/Rider/OTP APIs & Recommendation/Mood engine not yet implemented
```
*Fig. 1.1: Conceptual and Currently Wired Request Lifecycle in Cravings.*

---

## 1.5 Problem Statement

To design, model, and document a full-stack web platform (**Cravings**) that organizes multi-role food discovery, restaurant/menu management, and account workflows using React, Express, and MongoDB—while rigorously verifying and documenting module connectivity, schema relationships, security boundaries, and the integration steps needed to achieve a complete restaurant recommendation and delivery system.

| Claim Area | Available Repository Evidence | Treatment in This Report |
| :--- | :--- | :--- |
| **Project Identity** | `client/` and `server/` directories in `projects/cravings` (`package.json` name: `"cravings"`) | Documented as **Cravings** |
| **Technology Stack** | `client/package.json`, `server/package.json`, `vite.config.js`, `server/src/index.js` | Distinguishes declared packages from actively imported/executed modules |
| **Product Direction** | Food discovery, recommendation, mood/ambience exploration, multi-role delivery | Framed as product scope and future target where code is absent |
| **Implementation** | Inspected React pages/components, Express routes/controllers, 8 Mongoose models | Explicitly separates wired endpoints from unmounted/broken/placeholder modules |
| **Testing & Visuals** | No automated test suite or execution logs; no captured runtime screenshots | All test cases marked **Not Run Yet**; `[INSERT VERIFIED SCREENSHOT: ...]` retained |

*Table 1.1: Evidence Audit and Scope Boundary.*

---

# CHAPTER 2: LITERATURE SURVEY

## 2.1 Introduction

A literature survey reviews both the **domain research landscape** in digital food discovery and restaurant recommendation systems and the **core web engineering technologies** utilized to construct the **Cravings** platform. This chapter examines existing discovery paradigms, summarizes academic findings on contextual food recommendation, evaluates the exact software stack declared in `client/package.json` and `server/package.json`, and identifies the gap between the current codebase and a complete recommender-enabled platform.

---

## 2.2 Evolution of Digital Food Discovery

Digital food discovery has evolved across four broad generations:
1. **Static Online Directories & PDF Menus:** Early food portals digitized restaurant phone numbers, addresses, and static menu scans. Users had to read through unsearchable lists and place orders via telephone.
2. **Search-and-Filter Aggregators:** Second-generation platforms introduced structured databases allowing users to filter by city, locality, cuisine, price bracket, and vegetarian/non-vegetarian tags, paired with user star ratings.
3. **Interactive Visual & Delivery Marketplaces:** Modern platforms integrate high-resolution food imagery, dynamic availability status, itemized carts, real-time rider tracking, and integrated digital payments.
4. **Contextual & Personalized Recommendation Systems:** Contemporary research explores tailoring venue and dish rankings to user history, dietary constraints, dining occasion, social companions, time of day, and desired mood or ambience.

---

## 2.3 Review of Existing Approaches & Academic Literature

Academic research in food and restaurant recommendation highlights why simple keyword matching is often insufficient for dining decisions:

- **Comprehensive Food Recommendation Frameworks (Min et al., 2020) [3]:** Min, Jiang, and Jain survey food recommendation systems across recipe, dish, and restaurant domains. They identify key challenges including **heterogeneous multi-modal data** (ingredients, images, reviews, nutritional tags), **user preference modeling** (long-term dietary habits vs. short-term cravings), and **contextual awareness** (location, time, health constraints, and social setting).
- **Contextual Restaurant Recommendation with Implicit Feedback (Kuo et al., 2012) [4]:** Kuo et al. demonstrate that restaurant suitability depends strongly on contextual factors such as dining occasion and companions. By incorporating context alongside implicit user feedback, ranking relevance improves compared to context-agnostic popularity sorting.
- **Implication for Cravings:** These studies motivate Cravings' conceptual direction—combining structured restaurant/menu metadata with contextual cues (such as cuisine types, dietary classifications, and planned mood/ambience exploration). However, **no collaborative filtering, matrix factorization, NLP review sentiment analysis, or contextual ranking algorithm is currently implemented in the Cravings source code.**

---

## 2.4 Review of Core Stack Technologies Used in Cravings

Table 2.1 summarizes every major technology declared in `client/package.json` and `server/package.json`, clearly distinguishing verified active usage in code from packages that are declared in manifests without active mounted wiring.

| Technology / Package | Declared Version | Role in Cravings | Verified Source Evidence |
| :--- | :--- | :--- | :--- |
| **React & React DOM** | `^19.2.7` / `^19.2.6` | Component-based UI rendering and state hooks | `client/src/main.jsx`, `App.jsx`, all pages/components |
| **Vite & `@vitejs/plugin-react`** | `^8.0.12` / `^6.0.1` | Fast ES module dev server and production bundler | `client/vite.config.js`, `client/package.json` scripts |
| **React Router DOM** | `^7.18.0` | Client-side SPA routing and nested dashboard routes | `main.jsx` (`BrowserRouter`), `App.jsx` (`Routes`, `Route`, `Outlet`) |
| **Tailwind CSS & `@tailwindcss/vite`** | `^4.3.0` | Utility-first CSS styling and custom theme variables | `client/src/index.css` (`@import "tailwindcss";`, `@theme`) |
| **DaisyUI** | `^5.7.0` (devDep) | Component theme tokens (`cravings` light theme palette) | `client/src/index.css` (`@plugin "daisyui/theme"`) |
| **Three.js / R3F / Drei** | `^0.185.1` / `^9.6.1` / `^10.7.7` | 3D WebGL canvas, floating particles, `/models/Tomato.glb` | `client/src/three/*.jsx`, `components/Hero.jsx` |
| **GSAP (`ScrollTrigger`)** | `^3.15.0` | Scroll-scrubbed 240-frame canvas intro animation | `client/src/components/HeroAnimation/HeroAnimation.jsx` |
| **Axios** | `^1.18.1` | HTTP client (`baseURL: http://localhost:4500`, `withCredentials: true`) | `client/src/config/ApiConfig.js`, `Login.jsx`, `Register.jsx` |
| **React Hot Toast & React Icons** | `^2.6.0` / `^5.7.0` | Toast notifications and UI icon library | `App.jsx` (`<Toaster />`), forms, dashboard sidebars |
| **Express** | `^5.1.0` | Backend REST API server, middleware, and router mounting | `server/src/index.js`, `server/src/routes/*.js` |
| **MongoDB & Mongoose** | `^8.0.0` | NoSQL document database and ODM schema modeling | `server/src/config/db.connection.config.js`, `models/*.js` |
| **bcrypt** | `^6.0.0` | Salted password hashing (`genSalt(10)`) and verification | `server/src/controllers/auth.controller.js` |
| **cors & dotenv** | `^2.8.6` / `^17.2.0` | Credentialed CORS policy (`5173`/`5174`) and `.env` loading | `server/src/index.js` |
| **multer** | `^2.2.0` | Multipart file upload parsing middleware | Imported in unmounted `server/src/routes/restaurant.route.js` |
| **jsonwebtoken, cookie-parser, cloudinary, nodemailer** | `^9.0.2`, `^1.4.7`, `^2.10.0`, `^9.0.3` | Declared in `server/package.json` for JWT auth, cookies, media upload, and OTP email | **Declared in manifest only; not imported/used in any mounted route or checked-in `server/src/` file** |
| **cors & morgan (in client)** | `^2.8.6` / `^1.11.0` | Present in `client/package.json` dependencies | **Not imported in `client/src/`** (server-side packages mistakenly listed in client manifest) |

*Table 2.1: Technology Stack Role and Manifest vs. Runtime Evidence.*

---

## 2.5 Comparative Analysis of Discovery Approaches

| Approach | Working Principle | Typical Strengths | Typical Limitations | Relevance to Cravings |
| :--- | :--- | :--- | :--- | :--- |
| **Static Directory / Printed Menus** | Lists venues and menus as static pages or documents | Simple authoring; authoritative venue copy | Poor searchability; hard to compare items or verify open status | Baseline problem Cravings aims to replace |
| **Menu-First Browsing** | Surfaces individual dishes across kitchens directly | Fast when user knows the exact craving (e.g., Pizza) | Weak venue context (ambience, serving hours, restaurant rating) | Supported structurally by `MenuSchema` (`category`, `foodType`) |
| **Restaurant Directory** | Organizes discovery around venue cards and profiles | Supports exploring cuisines, hours, and location | Limited personalization if lists are unsorted | `RestaurantSchema` and `GetAllRestaurants` align here, though unmounted |
| **Filter & Search-Led** | Narrows venues/dishes by dietary, price, and cuisine predicates | Reduces choice overload deterministically | Depends on complete metadata and indexed queries | Partially modeled in schemas; search UI/API filters not yet wired |
| **Contextual / Mood & Ambience-Led** | Recommends venues/dishes based on mood, occasion, and implicit/explicit signals | Matches real-world dining intent beyond keywords | Requires explicit mood taxonomy, training/feedback data, and evaluation | Stated product direction; not yet implemented in source code |

*Table 2.2: Comparative Analysis of Food Discovery Approaches.*

---

## 2.6 Research and Implementation Gap

Academic literature [3][4] demonstrates that effective food recommendation requires:
1. Structured item and venue representations (cuisines, dietary tags, prices, ratings, context labels);
2. Reliable user identity and interaction logs (orders, wishlists, ratings, clicks); and
3. A well-defined scoring, filtering, or learning algorithm evaluated against real or benchmark datasets.

Inspecting the **Cravings** repository reveals a **two-tier gap**:
- **Integration Gap (Web Engineering Layer):** While schemas (`User`, `Restaurant`, `Menu`, `Order`, `Customer`, `Rider`, `Contact`, `OTP`) and many UI components exist, critical routes (`restaurant.route.js`, `GetAllRestaurants`, `GetRestaurantDetails`, OTP/password reset, orders) are unmounted, broken by path typos, or unconnected on the client. Authentication middleware (`AuthProtect`) is a no-op pass-through, and no JWT/session cookie is issued.
- **Intelligence Gap (Recommendation & Mood Layer):** Although `MenuSchema` contains `isTopRated`, `isRecommended`, and `isNew` flags and `RestaurantSchema` stores `cuisineTypes` and `averageRating`, there is currently no recommendation engine, mood/ambience tagging schema, ranking heuristic, or evaluation dataset.

Bridging the integration gap is the immediate prerequisite before implementing and evaluating recommendation algorithms in Minor Project-II or subsequent iterations.

---

## 2.7 Summary

This chapter traced the evolution of food discovery systems, reviewed foundational food and contextual recommendation literature, audited every dependency in the Cravings client and server manifests against verified code usage, and established both the integration and recommendation gaps. The next chapter formalizes the project's objectives, scope, user roles, and success criteria.

---

# CHAPTER 3: MAJOR OBJECTIVE AND SCOPE OF PROJECT

## 3.1 Introduction

This chapter defines the primary and specific objectives of **Cravings**, delineates what is included in the current codebase versus what remains conceptual or future work, specifies target user roles, and establishes measurable success criteria for evaluating the application.

---

## 3.2 Primary Objective

To design, structure, and document a full-stack web application (**Cravings**) using **React 19**, **Vite 8**, **Express 5**, and **MongoDB/Mongoose 8** that provides an interactive visual entry point, multi-role user registration and login, profile management, and foundational data models for restaurant discovery, menu management, and food delivery operations.

---

## 3.3 Specific Objectives

1. **Interactive Branded Entry Experience:** Implement a visually rich landing experience combining a scroll-driven 240-frame canvas animation (`HeroAnimation.jsx`) and a Three.js WebGL hero scene (`HeroCanvas.jsx` / `HomeScene.jsx`) with floating 3D tomato models (`Tomato.glb`) and particle effects.
2. **Multi-Role Authentication Flows:** Build client registration and login interfaces (`Register.jsx`, `Login.jsx`) wired to Express authentication endpoints (`POST /auth/register`, `POST /auth/login`) with `bcrypt` password hashing and client-side `AuthContext` persistence (`localStorage`).
3. **Role-Based Dashboard Scaffolding:** Declare client routes and modular UI component trees for four platform roles (`customer`, `restaurant`, `rider`, and `admin`), including comprehensive restaurant profile and menu management modals.
4. **Comprehensive Domain Data Modeling:** Define Mongoose schemas covering `User`, `Restaurant`, `Menu`, `Order`, `Customer`, `Rider`, `Contact`, and `OTP` with `ObjectId` references, enumerations, and embedded subdocuments.
5. **Profile & Contact Persistence:** Provide mounted backend endpoints for retrieving and updating user profiles (`GET/PUT /dashboard/profile/:id`) and storing contact inquiries (`POST /contact-us`).
6. **Honest Architectural & Integration Audit:** Document exact route wiring, import mismatches, security gaps, and missing modules so the team has a clear, reproducible engineering baseline for testing and completion.

---

## 3.4 Project Scope

### 3.4.1 Included Functional Scope (By Verification Tier)
- **Wired & Reachable End-to-End:**
  - Landing intro scroll animation and 3D hero view (`/`).
  - User registration with role selection (`customer`, `restaurant`, `rider`) via `POST /auth/register`.
  - User login with password verification via `POST /auth/login` and role-based dashboard redirect.
  - Client session persistence and logout state clearing (`AuthContext`).
  - Customer profile view/edit (`pages/dashboard/overview.jsx`) wired to `PUT /dashboard/profile/:id` (plus mounted `GET /dashboard/profile/:id`).
- **Defined in Code but Disconnected / Incomplete:**
  - Public contact form UI (`contact.jsx`) and server handler (`POST /contact-us`), currently missing an `onSubmit` binding on the client.
  - Public restaurant listing and menu detail handlers (`GetAllRestaurants`, `GetRestaurantDetails` in `public.controller.js`), lacking route bindings.
  - Restaurant profile, legal info, and menu CRUD logic (`restaurant.controller.js` + `RestaurantMenu.jsx` + `settings/`), blocked by unmounted `restaurant.route.js`, broken import paths, and missing `image.service.js`.
  - Password change (`PasswordChangeModal.jsx`) and OTP reset (`ForgotPasswordModal.jsx`) UIs referencing unimplemented `/common/change-password` and `/auth/*-otp` endpoints.
  - Role dashboards (`CustomerDashboard`, `RestaurantDashboard`, `RiderDashboard`, `AdminDashboard`) containing static/placeholder overview and order tables.

### 3.4.2 Data and Entity Scope

| Mongoose Model | File (`server/src/models/`) | Primary Purpose & Key Substructures |
| :--- | :--- | :--- |
| **User** | `user.model.js` | Central account identity (`fullName`, unique `email`, `phone`, `password`, `photo`, `registerAs` enum) |
| **Restaurant** | `restaurant.model.js` | Venue profile linked to `User` (`managerId`), address, `geoLocation`, `legal`, `documents`, `financialDetails`, `contactDetails`, `servingHours`, `cuisineTypes`, images, `restaurantType`, `socialMediaLinks` |
| **Menu** | `menu.model.js` | Linked to `Restaurant` (`restaurantId`), embeds `menuItems[]` with 21 `category` enums, 7 `foodType` enums, `image`, `status`, `isTopRated`, `isRecommended`, `isNew`, `isDeleted` |
| **Order** | `order.model.js` | Links `Restaurant`, `Customer`, optional `Rider`, `orderItems[]`, 12-state `orderStatus` enum, `billDetails`, `deliveryAddress`, `paymentDetails` |
| **Customer** | `customer.model.js` | Links to `User` (`customerId`), embeds `addressBook[]` (`home`/`work`/`other`, `isDefault`, `geoLocation`), `isActive`, `status` |
| **Rider** | `rider.model.js` | Links to `User` (`riderId`), `vehicleDetails`, `documents`, `currentAddress`, `status`, `isAvailable`, `financialDetails`, `currentLocation` |
| **Contact** | `contact.model.js` | Standalone contact inquiry (`fullName`, `email`, `phone`, `subject`, `message`) |
| **OTP** | `otp.model.js` | Email-keyed OTP record (`email` unique, `otp`, `expiresAt` defaulting to +5 minutes) |

*Table 3.1: Data and Entity Scope Defined in Mongoose Schemas.*

### 3.4.3 Technical Scope
- **Architecture:** Monorepo split into `client/` (SPA built with React 19 + Vite 8) and `server/` (REST API built with Node.js + Express 5 + Mongoose 8).
- **Communication:** JSON and `FormData` (planned for media) over HTTP (`http://localhost:4500`), CORS restricted to `localhost:5173` and `localhost:5174` with credentials enabled.
- **No Automated Tests / No Deployment Config:** Neither `client/package.json` nor `server/package.json` includes a test runner script, and no cloud hosting or CI/CD configuration is checked in.

---

## 3.5 Target Users and Roles

| Role (`User.registerAs`) | Intended Capabilities | Current Codebase Status |
| :--- | :--- | :--- |
| **Customer (`customer`)** | Browse restaurants/menus, manage wishlist, place/track orders, edit profile/addresses | Can register, log in, view/edit user profile (`overview.jsx`); `orders`, `wishlist`, `settings` routes show placeholder text; no public restaurant browse or cart |
| **Restaurant (`restaurant`)** | Manage restaurant profile, photos, legal/banking info, menu items, and incoming orders | Can register & log in; rich UI components exist (`RestaurantMenu.jsx`, `settings/`), but `RestaurantMenu` is omitted from `RestaurantDashboard.jsx` and server router is unmounted/broken |
| **Rider (`rider`)** | View assigned deliveries, update order status, manage vehicle/KYC profile | Can register & log in; `RiderOverview.jsx` & `RiderOrders.jsx` display static sample data; `RiderSettings.jsx` calls non-existent `/user/edit-profile`; no rider API |
| **Admin (`admin`)** | Oversee platform orders, verify restaurants/riders, manage admin profile | Permitted in `UserSchema.registerAs` enum and `Login.jsx` redirect; not selectable in `Register.jsx`; `AdminDashboard` uses static data and calls non-existent `/common/edit-profile` |

*Table 3.2: Platform User Roles and Current Implementation Status.*

---

## 3.6 Expected Outcomes and Assumptions

### 3.6.1 Expected Outcomes
- A reproducible full-stack React + Express + MongoDB repository with separated frontend and backend responsibilities.
- Verified account registration, password hashing, login, role-based client navigation, and user profile CRUD endpoints.
- Complete documentation of all 8 domain schemas, UI components, API contracts, and integration defects to guide finalization.

### 3.6.2 Assumptions
1. Local execution assumes Node.js (v18+ / v20+ LTS recommended for Express 5 and Vite 8), npm, and a reachable MongoDB instance configured via `DB_URL`.
2. Users operate modern desktop/mobile web browsers supporting WebGL (for Three.js/React Three Fiber) and HTML5 Canvas/ES modules.
3. Development CORS origins remain `http://localhost:5173` or `http://localhost:5174` unless updated in `server/src/index.js`.

---

## 3.7 Project Boundaries and Out-of-Scope / Pending Features

| Feature / Capability | Status in Current Snapshot | Boundary / Engineering Reason |
| :--- | :--- | :--- |
| **JWT / Cookie Session Enforcement** | Not enforced | `jsonwebtoken` and `cookie-parser` are in `package.json` only; `AuthProtect` calls `next()` directly |
| **Public Restaurant Browse & Search** | Not wired | `GetAllRestaurants` and `GetRestaurantDetails` lack route bindings and frontend browse pages |
| **Mood / Ambience & Ranking Engine** | Out of scope (current snapshot) | No mood taxonomy, ranking formula, ML model, or evaluation dataset exists in source |
| **Order Placement, Cart & Tracking** | Not implemented | `OrderSchema` exists, but no cart state, order controller, or order API routes exist |
| **Online Payment Gateway** | Not implemented | `OrderSchema.paymentDetails` models `card`/`upi`, with no payment SDK or webhook |
| **Cloudinary Media Upload Service** | Broken / incomplete | `restaurant.controller.js` imports `../utils/image.service.js`, which is missing from `server/src/utils/` |
| **OTP Email & Password Reset** | UI only | `OTP` schema and `ForgotPasswordModal.jsx` exist, but `/auth/send-otp`, `/auth/verify-otp`, `/auth/reset-password` and Nodemailer logic do not exist |

*Table 3.3: Project Boundaries and Out-of-Scope / Pending Features.*

---

## 3.8 Measurable Success Criteria

The current Minor Project-I deliverable will be considered functionally verified once the team completes the following checks against the running application:
1. **Clean Startup:** Both `server` (`npm run dev`) and `client` (`npm run dev`) start without syntax errors, and Mongoose logs `"MongoDB Connected Successfully"`.
2. **Auth & Profile Verification:** `TC-01` through `TC-07` in Chapter 9 execute successfully (user creation with `bcrypt` hash, login verification, role routing, and profile `GET`/`PUT`).
3. **UI Rendering Confirmation:** Landing intro animation, 3D Hero scene, Login, Register, Contact, and role dashboards render cleanly in a browser without uncaught console exceptions (with verified screenshots captured).
4. **Honest Audit Closure:** All integration gaps identified in Chapter 9 are either resolved prior to final viva or explicitly demonstrated and tracked as planned Minor Project-II work.

---

# CHAPTER 4: PROBLEM ANALYSIS AND REQUIREMENT SPECIFICATION

## 4.1 Introduction

Problem analysis translates high-level project goals into explicit functional requirements, quality attributes, hardware/software specifications, and feasibility assessments. Every functional requirement below is traced directly to inspected files in `client/src/` and `server/src/` so there is zero ambiguity between designed intent and verified implementation.

---

## 4.2 Problem Statement

Users seeking food and dining venues often face fragmented menus, poor dietary visibility, and disconnected ordering channels. Meanwhile, developing a full-stack multi-role food platform requires cohesive coordination across frontend state, REST API routing, authentication middleware, media storage, and normalized/embedded database schemas. The problem addressed by this project is to build and audit the foundational **Cravings** web platform—linking React/Vite interfaces with Express/MongoDB services—while identifying and specifying every requirement needed for complete end-to-end discovery, ordering, and recommendation support.

---

## 4.3 Existing vs. Proposed System Analysis

| Comparison Dimension | Conventional / Manual Baseline | Proposed Cravings Platform (Target & Current State) |
| :--- | :--- | :--- |
| **Discovery Interface** | Static brochures, fragmented web pages, or phone calls | Unified React 19 SPA with interactive 3D/scroll-animated landing experience |
| **Account & Role Handling** | Separate portals or informal vendor tracking | Single `User` schema with 4 roles (`customer`, `restaurant`, `rider`, `admin`) and role-based routing |
| **Menu & Venue Modeling** | Unstructured text or PDF menus | Structured `Restaurant` and `Menu` Mongoose schemas (21 categories, 7 dietary types, flags) |
| **Contextual Recommendation** | Word-of-mouth or manual browsing | Structural flags (`isTopRated`, `isRecommended`, `isNew`) ready for future mood/ambience ranking |
| **API & Persistence** | Manual records or disconnected spreadsheets | Express 5 REST API connected to MongoDB via Mongoose 8 (`DB_URL`) |

*Table 4.1: Existing Manual Baseline vs. Proposed Cravings Platform.*

---

## 4.4 Functional Requirements (`FR-01` to `FR-12`)

| Req. ID | Requirement Statement | Source File Mapping | Current Integration Status |
| :--- | :--- | :--- | :--- |
| **FR-01** | The visitor can view an animated intro sequence and 3D hero landing page at `/`. | `client/src/App.jsx`, `pages/intro.jsx`, `components/HeroAnimation/HeroAnimation.jsx`, `pages/home.jsx`, `components/Hero.jsx`, `three/HeroCanvas.jsx` | **Implemented in UI**; runtime browser screenshot pending (`vite` build/run not yet executed here). Note: `App.jsx` imports `./pages/Intro` (capital `I`) vs. `intro.jsx` on disk. |
| **FR-02** | A user can register by selecting a role (`customer`, `restaurant`, `rider`) and submitting `fullName`, `email`, `phone`, and `password`. | `client/src/pages/Register.jsx`, `server/src/routes/auth.route.js`, `controllers/auth.controller.js` (`RegisterUser`), `models/user.model.js` | **Wired end-to-end.** Client validates fields and posts to `http://localhost:4500/auth/register`; server hashes password with `bcrypt` and creates `User` (`201`). |
| **FR-03** | A registered user can log in with email and password and be redirected to a role-matched dashboard. | `client/src/pages/Login.jsx`, `context/AuthContext.jsx`, `server/src/controllers/auth.controller.js` (`LoginUser`) | **Wired end-to-end** (with security caveat: `LoginUser` returns full `User` doc including `password` hash, and issues no JWT/cookie). |
| **FR-04** | Authenticated users can log out and clear client session state. | `client/src/components/Header.jsx`, `context/AuthContext.jsx`, `server/src/routes/auth.route.js` (`LogoutUser`) | **Partially wired.** `Header.jsx` calls `AuthContext.logout()` (clears `localStorage`) but does not call `POST /auth/logout`; server `LogoutUser` only returns a JSON message. |
| **FR-05** | A user can retrieve and update their profile (`fullName`, `email`, `phone`) by user ID. | `client/src/pages/dashboard/overview.jsx`, `server/src/routes/dashboard.route.js`, `controllers/dashboard.controller.js` | **Wired** for `PUT /dashboard/profile/:id` (`GET` also mounted). **Gap:** No auth/ownership middleware protects `:id`; image upload in `overview.jsx` updates local object URL only. |
| **FR-06** | Role dashboards (`/customer/dashboard`, `/restaurant/dashboard`, `/rider/dashboard`, `/admin/dashboard`) render role-specific views. | `client/src/App.jsx`, `pages/dashboard/*`, `components/*Dashboard/*` | **UI routes declared**, but **no route guards** exist in `App.jsx`. `Header.jsx` links to `/dashboard/overview` (undeclared). Several views show placeholders/hardcoded stats. |
| **FR-07** | A visitor can submit a contact inquiry (`fullName`, `email`, `phone`, `subject`, `message`). | `client/src/pages/contact.jsx`, `server/src/routes/public.route.js`, `controllers/public.controller.js` (`ContactUsForm`), `models/contact.model.js` | **Disconnected.** Server `POST /contact-us` is mounted and persists to MongoDB, but `contact.jsx` has no state, `name` attributes, or `onSubmit` handler. |
| **FR-08** | Visitors can list all restaurants and view restaurant + menu details. | `server/src/controllers/public.controller.js` (`GetAllRestaurants`, `GetRestaurantDetails`) | **Not wired.** Controller functions exist, but `public.route.js` has no `GET` routes for them and client has no restaurant browse page. |
| **FR-09** | Restaurant managers can maintain venue info, legal details, photos, and menu items (add, edit, status, toggle badges, soft delete). | `server/src/routes/restaurant.route.js`, `controllers/restaurant.controller.js`, `components/restaurantDashboard/*` | **Broken / Unmounted.** `restaurant.route.js` is not mounted in `index.js`, has broken singular import paths (`../controller/...`, `../middleware/auth.middelware.js`), misses `utils/image.service.js`, and `RestaurantMenu` is omitted from `RestaurantDashboard.jsx`. |
| **FR-10** | Customers can place and track orders, and riders/restaurants can manage order lifecycles. | `server/src/models/order.model.js`, `models/customer.model.js`, `models/rider.model.js` | **Schema-only.** Models exist on server and static tables exist in UI, but no order/rider/customer API routes or controllers exist. |
| **FR-11** | Users can reset forgotten passwords via OTP or change their current password. | `client/src/components/commonModals/ForgotPasswordModal.jsx`, `PasswordChangeModal.jsx`, `models/otp.model.js` | **Disconnected.** Modals call `/auth/send-otp`, `/auth/verify-otp`, `/auth/reset-password`, and `/common/change-password`, none of which exist on the server. `Login.jsx` "Forgot Password?" button has no `onClick`. |
| **FR-12** | Users can discover restaurants ranked by preference, mood, or ambience. | `MenuSchema` flags (`isTopRated`, `isRecommended`, `isNew`), `RestaurantSchema` (`cuisineTypes`, `averageRating`) | **Planned / Future Scope.** No ranking algorithm, mood/ambience tags, or recommendation endpoint exists. |

*Table 4.2: Source-Traced Functional Requirements (`FR-01` to `FR-12`).*

---

## 4.5 Non-Functional Requirements (`NFR-01` to `NFR-08`)

| ID | Quality Attribute | Target Requirement & Verification Criterion |
| :--- | :--- | :--- |
| **NFR-01** | **Usability** | Navigation, forms, toast feedback (`react-hot-toast`), and role dashboards must be clear and intuitive across desktop and mobile viewports. |
| **NFR-02** | **Performance** | Vite bundling, 240-frame preloading (`HeroAnimation.jsx`), and WebGL 3D scenes (`Tomato.glb`, 300 particles) must render smoothly without blocking form interactions; API responses should complete within acceptable local latency. |
| **NFR-03** | **Reliability & Error Handling** | Invalid inputs, missing fields, duplicate emails (`409`), and database failures must return structured JSON errors without crashing Express (requires adding global Express error middleware in `index.js` and fixing `next()` calls without error args). |
| **NFR-04** | **Security** | Passwords must remain hashed (`bcrypt`), password hashes must be excluded from login/register responses, `.env` secrets must never be committed, and protected routes must enforce JWT/cookie verification instead of pass-through `AuthProtect`. |
| **NFR-05** | **Maintainability** | Client (`components/`, `pages/`, `context/`, `config/`, `three/`) and server (`routes/`, `controllers/`, `models/`, `middlewares/`, `config/`) must preserve clean modular separation and consistent naming (`ApiConfig.js` used uniformly). |
| **NFR-06** | **Scalability** | Embedded `menuItems` per restaurant and referenced `ObjectId` relationships must support pagination and indexing as restaurant and order volumes grow. |
| **NFR-07** | **Portability** | Source imports must match exact file casing (e.g., `./pages/intro` vs `./pages/Intro`, `./menuitems/` vs `./menuItems/`) so the app builds identically on Windows, Linux, and macOS. |
| **NFR-08** | **Data Integrity & Privacy** | Mongoose validators (`required`, `enum`, `unique`, `min`/`max`) must enforce schema consistency, and sensitive PII/financial/KYC fields (`Restaurant`, `Rider`) must only be exposed to authorized owners/admins. |

*Table 4.3: Non-Functional Requirements (`NFR-01` to `NFR-08`).*

---

## 4.6 Hardware Requirements, Software Requirements, and Dependency Summary

### 4.6.1 Hardware Requirements (Development & Testing Recommendations)
*Note: The values below are standard project-level recommendations for running Node.js, Vite, MongoDB, and WebGL rendering in a modern browser, not hardware benchmarks certified by execution.*

| Component | Minimum Recommended Specification | Optimal Specification |
| :--- | :--- | :--- |
| **Processor (CPU)** | Dual-core 64-bit x86/ARM processor (e.g., Intel i3 / Ryzen 3) | Quad-core or higher (Intel i5/i7 or Ryzen 5/7) for smooth WebGL + Vite HMR |
| **Memory (RAM)** | 4 GB RAM | 8 GB or 16 GB RAM (IDE + Browser WebGL + Node + local MongoDB) |
| **Storage** | 2 GB free disk space (source, `node_modules`, frame/video/3D assets) | 5 GB+ SSD storage |
| **Graphics / Display** | Integrated GPU with WebGL 2.0 support; 1280×720 display | Hardware-accelerated GPU; 1920×1080 display |
| **Network** | Local loopback (`localhost`) + internet for `npm` install, Google Fonts, MongoDB Atlas (if hosted), and Cloudinary | Broadband connection |

*Table 4.4: Recommended Development Hardware Specifications.*

### 4.6.2 Software Requirements

| Software / Tool | Recommended Version / Role | Purpose in Cravings |
| :--- | :--- | :--- |
| **Operating System** | Windows 10/11, Linux (Ubuntu), or macOS | Development and execution environment |
| **Node.js & npm** | Node.js v18+ / v20+ LTS (ESM support) | JavaScript runtime for Vite client build and Express 5 server |
| **MongoDB** | MongoDB Community Server (local) or MongoDB Atlas | Document database connected via `DB_URL` |
| **Web Browser** | Chrome / Edge / Firefox (latest) | Running React SPA, WebGL 3D scenes, and DevTools inspection |
| **Code Editor & VCS** | Visual Studio Code, Git, GitHub | Source editing, version control, and collaboration |
| **API Testing Tool** | Postman / Thunder Client / `curl` | Testing REST endpoints independently of the UI |

*Table 4.5: Software Requirements and Development Tooling.*

### 4.6.3 Complete Dependency Summary (From Workspace Manifests)

| Workspace | Package | Version (`package.json`) | Category | Actual Usage Status |
| :--- | :--- | :--- | :--- | :--- |
| `client` | `react` / `react-dom` | `^19.2.7` / `^19.2.6` | UI Library | Active across all client files |
| `client` | `react-router-dom` | `^7.18.0` | Routing | Active in `main.jsx`, `App.jsx`, `Header.jsx`, `Footer.jsx`, `CustomerDashboard.jsx` |
| `client` | `vite` / `@vitejs/plugin-react` | `^8.0.12` / `^6.0.1` | Build Tool | Active in `vite.config.js` and `npm run dev`/`build` |
| `client` | `tailwindcss` / `@tailwindcss/vite` | `^4.3.0` | Styling | Active in `vite.config.js` and `index.css` |
| `client` | `daisyui` | `^5.7.0` (devDep) | UI Theme Plugin | Active `@plugin "daisyui"` & theme `"cravings"` in `index.css` |
| `client` | `three`, `@react-three/fiber`, `@react-three/drei` | `^0.185.1`, `^9.6.1`, `^10.7.7` | 3D / WebGL | Active in `Hero.jsx` and `client/src/three/*.jsx` |
| `client` | `gsap` | `^3.15.0` | Animation | Active (`ScrollTrigger`) in `HeroAnimation.jsx` |
| `client` | `axios` | `^1.18.1` | HTTP Client | Active in `ApiConfig.js`, `Register.jsx`, `overview.jsx` |
| `client` | `react-hot-toast` | `^2.6.0` | Notifications | Active in `App.jsx` and auth/dashboard components |
| `client` | `react-icons` | `^5.7.0` | Icons | Active across sidebars, headers, and modals |
| `client` | `eslint` + plugins | `^10.3.0` | Linter | Configured in `client/eslint.config.js` (`npm run lint`) |
| `client` | `cors`, `morgan`, `icons` | `^2.8.6`, `^1.11.0`, `^1.0.0` | Unused in client | Declared in `client/package.json`; not imported in `client/src/` |
| `server` | `express` | `^5.1.0` | Web Framework | Active in `server/src/index.js` and `routes/*.js` |
| `server` | `mongoose` | `^8.0.0` | MongoDB ODM | Active in `db.connection.config.js` and `models/*.js` |
| `server` | `bcrypt` | `^6.0.0` | Password Hashing | Active in `auth.controller.js` |
| `server` | `cors` | `^2.8.6` | CORS Middleware | Active in `server/src/index.js` |
| `server` | `dotenv` | `^17.2.0` | Env Config | Active in `server/src/index.js` |
| `server` | `nodemon` | `^3.1.0` (devDep) | Dev Watcher | Configured in `npm run dev` |
| `server` | `multer` | `^2.2.0` | Multipart Upload | Imported only in unmounted `restaurant.route.js` |
| `server` | `cloudinary`, `jsonwebtoken`, `cookie-parser`, `nodemailer` | `^2.10.0`, `^9.0.2`, `^1.4.7`, `^9.0.3` | Planned Services | Declared in `server/package.json`; **not imported in checked-in `server/src/` files** |

*Table 4.6: Client and Server Package Dependency Summary.*

---

## 4.7 Feasibility Study

| Dimension | Assessment Based on Inspected Codebase | Actions Required to Complete |
| :--- | :--- | :--- |
| **Technical Feasibility** | **High for foundational stack; integration incomplete.** React 19 + Vite 8 + Express 5 + Mongoose 8 are well-established, compatible technologies already structured in `client/` and `server/`. | Fix import paths & mount `restaurant.route.js`, implement `image.service.js`, implement JWT auth in `AuthProtect`, wire contact/public/order routes, and normalize case-sensitive imports. |
| **Operational Feasibility** | **Moderate.** Role dashboards and intuitive Tailwind/DaisyUI forms align with how customers, restaurants, and riders operate. | Replace placeholder customer/rider/admin views with live API-backed flows and add route guards. |
| **Economic Feasibility** | **High.** Entire stack uses open-source libraries (React, Vite, Express, MongoDB Community/Free Tier, Cloudinary Free Tier for development). | Document free-tier limits or projected hosting costs if deployed publicly. |
| **Schedule Feasibility** | **Feasible for phased academic delivery.** Minor Project-I covers architecture, schema design, UI scaffolding, and auth/profile flows; full ordering & AI recommendation fit Minor Project-II. | Maintain clear milestone plan separating integration fixes from recommendation engine implementation. |
| **Legal & Ethical** | **Attention required.** Schemas store PII (`email`, `phone`, `addressBook`) and sensitive KYC/banking fields (`panCard`, `aadharCard`, `accountNumber`, `ifscCode`). | Enforce HTTPS, JWT authentication, RBAC, password hash exclusion, and privacy consent before collecting real user/KYC data. |

*Table 4.7: Multi-Dimensional Feasibility Assessment.*

---

## 4.8 Constraints and Risks

1. **Hardcoded Local URLs:** `client/src/config/ApiConfig.js` hardcodes `http://localhost:4500`, while `Register.jsx` and `pages/dashboard/overview.jsx` bypass `ApiConfig.js` and hardcode `http://localhost:4500` directly in `axios` calls.
2. **Case-Sensitivity Risk:** `App.jsx` imports `./pages/Intro` (disk: `intro.jsx`), and `RestaurantMenu.jsx` imports `./menuItems/ConfirmModal` (disk: `menuitems/`). These compile on case-insensitive Windows filesystems but fail on Linux build servers.
3. **Unprotected Profile Endpoints:** `GET /dashboard/profile/:id` and `PUT /dashboard/profile/:id` accept arbitrary MongoDB IDs without token verification or ownership checks.
4. **No Automated Test Script:** `server/package.json` lacks a `test` script, and no unit/integration tests exist.

---

# CHAPTER 5: DETAILED SYSTEM DESIGN

## 5.1 Introduction

This chapter presents the architectural, behavioral, and data-level design of **Cravings** derived strictly from the inspected source code. It documents the three-tier component boundary, mounted versus unmounted API endpoints, Data Flow Diagrams (Level-0, Level-1, Level-2), Use Case, Activity, and Sequence diagrams, all eight Mongoose schemas, and security/error-handling design observations.

---

## 5.2 Overall System Architecture

Cravings follows a **three-tier client–server architecture** separating presentation, RESTful API business logic, and document persistence:

```mermaid
flowchart LR
    subgraph Client["Tier 1: Browser Client (React 19 + Vite 8, Port 5173/5174)"]
        UI["Public Pages & Role Dashboards\n(Intro, Home/3D, Login, Register, Contact, Dashboards)"]
        Ctx["AuthContext\n(localStorage: user, isLogin)"]
        Axios["ApiConfig.js\n(baseURL: localhost:4500, withCredentials: true)"]
        UI <--> Ctx
        UI --> Axios
    end

    subgraph Server["Tier 2: Express 5 API Server (Node.js, Port 4500)"]
        MW["CORS + express.json() + urlencoded()"]
        AuthR["/auth Router (Mounted)\nPOST /register, /login, /logout"]
        DashR["/dashboard Router (Mounted)\nGET & PUT /profile/:id"]
        PubR["/ Public Router (Mounted)\nPOST /contact-us"]
        RestR["restaurant.route.js (UNMOUNTED)\nBroken imports + missing image.service.js"]
        MW --> AuthR
        MW --> DashR
        MW --> PubR
        MW -. "Not mounted in index.js" .-> RestR
    end

    subgraph DB["Tier 3: MongoDB (Mongoose 8 via DB_URL)"]
        Users[("users")]
        Contacts[("contacts")]
        Defined[("Schemas Defined (Unreached by mounted routes):\nrestaurants, menus, orders, customers, riders, otps")]
    end

    Axios -- "HTTP / JSON" --> MW
    AuthR --> Users
    DashR --> Users
    PubR --> Contacts
    RestR -. "Intended" .-> Defined
```
*Fig. 5.1: High-Level System Architecture & Route Integration Boundary.*

### 5.2.1 Layer Breakdown
1. **Frontend Presentation Layer (`client/src/`):** Built as a React 19 Single Page Application (SPA) bundled by Vite 8. Uses React Router DOM 7 for declarative page and nested dashboard routing, Tailwind CSS 4 + DaisyUI 5 (`cravings` theme) for styling, GSAP ScrollTrigger for canvas frame animation, and React Three Fiber + Drei + Three.js for the 3D landing canvas.
2. **API & Business Logic Layer (`server/src/`):** Express 5 server configured in `server/src/index.js`. Applies credentialed CORS for `http://localhost:5173` and `http://localhost:5174`, parses JSON and URL-encoded bodies, connects to MongoDB, and mounts `/auth`, `/dashboard`, and `/` routers.
3. **Persistence Layer (`server/src/models/`):** Managed via Mongoose 8 (`connectDB` in `server/src/config/db.connection.config.js`). Defines 8 schemas; currently only `User` and `Contact` collections are mutated by mounted routes.

### 5.2.2 Mounted vs. Unmounted Endpoints and Frontend Mismatches

| Method & Full Path | Controller Handler | Mounting Status | Notes from Source Inspection |
| :--- | :--- | :--- | :--- |
| `GET /` | Inline handler (`index.js`) | **Mounted** | Returns `{ success: true, message: "Cravings Backend is Running " }` |
| `POST /auth/register` | `RegisterUser` | **Mounted** | Validates fields, checks duplicate email, hashes with `bcrypt`, returns `201` with full `User` doc |
| `POST /auth/login` | `LoginUser` | **Mounted** | Verifies `bcrypt` hash, returns `200` with full `User` doc (includes `password` hash; no JWT) |
| `POST /auth/logout` | `LogoutUser` | **Mounted** | Returns `200` `{ message: "Logged Out Successfully" }` |
| `GET /dashboard/profile/:id` | `getProfile` | **Mounted** | Finds user by ID excluding `-password`; **no auth middleware** |
| `PUT /dashboard/profile/:id` | `updateProfile` | **Mounted** | Updates `fullName`, `email`, `phone` by ID excluding `-password`; **no auth middleware** |
| `POST /contact-us` | `ContactUsForm` | **Mounted** | Persists `Contact` doc (`201`); **client `contact.jsx` does not submit to it** |
| `GetAllRestaurants`, `GetRestaurantDetails` | `public.controller.js` | **Unbound** | Controller functions exist; no routes defined in `public.route.js` |
| `/update-profile`, `/get-resturant-data` | `restaurant.controller.js` | **Unmounted & Broken** | `restaurant.route.js` not mounted in `index.js`; wrong import paths & missing `image.service.js` |
| 9 additional handlers in `restaurant.controller.js` | `RestaurantUpdateInfo`, `OpenRestaurant`, `RestaurantUpdateLegalInfo`, menu CRUD | **Unbound** | Controller functions exported, but not even referenced in `restaurant.route.js` |

*Table 5.1: Mounted vs. Unmounted Server API Endpoints.*

| Frontend Component | Endpoint Called by Client | Server Status |
| :--- | :--- | :--- |
| `ForgotPasswordModal.jsx` | `POST /auth/send-otp`, `/auth/verify-otp`, `/auth/reset-password` | **Not implemented** on server |
| `PasswordChangeModal.jsx` | `PATCH /common/change-password` | **Not implemented** on server |
| `AdminSettings.jsx`, `PresonalInformation.jsx` | `PUT /common/edit-profile` | **Not implemented** on server |
| `RiderSettings.jsx` | `PUT /user/edit-profile` | **Not implemented** on server |
| `RestaurantMenu.jsx`, `AddNewItemModal.jsx`, `EditOrViewItem.jsx`, `ConfirmModal.jsx` | `GET /restaurant/menu-items`, `POST /restaurant/add-menu-item`, `PUT/DELETE/PATCH /restaurant/menu-item/:itemId*` | `/restaurant` router **not mounted**; menu routes **not defined** in `restaurant.route.js` |
| `RestaurantInformation.jsx`, `LegalInformation.jsx` | `PUT /restaurant/update-restaurant-info`, `PUT /restaurant/update-legal-info` | `/restaurant` router **not mounted**; routes **not defined** in `restaurant.route.js` |

*Table 5.2: Frontend-to-Backend Endpoint Mismatch Audit.*

---

## 5.3 Application Workflows and Data Flow Diagrams (DFD)

### 5.3.1 Connected Authentication & Profile Workflow

```text
[User] ──► [React Client: Register/Login/Overview]
                 │
                 ├── POST /auth/register ──► Validate ──► bcrypt.hash ──► User.create() ──► 201 JSON
                 ├── POST /auth/login    ──► User.findOne ──► bcrypt.compare ──► 200 JSON ──► AuthContext (localStorage) + Role Redirect
                 └── PUT /dashboard/profile/:id ──► User.findByIdAndUpdate ──► 200 JSON ──► AuthContext.setUser()
```
*Fig. 5.2: Connected Authentication & Profile Request Workflow.*

### 5.3.2 Context-Level Data Flow Diagram (Level-0 DFD)

The Level-0 DFD models **Cravings** as a single system process interacting with external user roles for the mounted, reachable operations (`auth`, `dashboard/profile`, and `contact-us`). Discovery and order flows are excluded from reachable paths because no such endpoints are mounted.

```mermaid
flowchart LR
    User(["Platform User / Visitor\n(Customer, Restaurant, Rider, Admin)"])
    System(("0.0\nCravings Web\nPlatform"))
    MongoDB[("MongoDB\n(User, Contact)")]

    User -- "Registration / Login / Profile Update / Contact Data" --> System
    System -- "JSON Status, Profile Data, Role Navigation" --> User
    System -- "Create / Query / Update Documents" --> MongoDB
    MongoDB -- "Persisted Records / Query Results" --> System
```
*Fig. 5.3: Context-Level Data Flow Diagram (Level-0 DFD).*

### 5.3.3 Level-1 Data Flow Diagram — Registration Flow

```mermaid
flowchart TD
    U(["User"]) -- "role, fullName, email, phone, password" --> P1["1.1 Client Form Validation\n(Register.jsx)"]
    P1 -- "POST /auth/register" --> P2["1.2 Server Field Validation\n(auth.controller.js)"]
    P2 -- "email" --> P3["1.3 Duplicate Email Check\n(User.findOne)"]
    P3 <--> DB[("MongoDB: users")]
    P3 -- "Unique email" --> P4["1.4 Generate Avatar & Hash Password\n(bcrypt.genSalt(10) + bcrypt.hash)"]
    P4 -- "Hashed User doc" --> P5["1.5 Persist & Respond 201\n(User.create)"]
    P5 --> DB
    P5 -- "201 JSON + Toast + Navigate /login" --> U
    P2 -- "Missing field -> 400 Error" --> U
    P3 -- "Existing email -> 409 Error" --> U
```
*Fig. 5.4: Level-1 Data Flow Diagram — User Registration Flow.*

### 5.3.4 Level-2 Data Flow Diagram — Login Verification Flow

```mermaid
flowchart TD
    L1["2.1 Parse email & password\n(Login.jsx lowercases email)"] --> L2{"2.2 Both fields\npresent?"}
    L2 -- "No" --> E400["400: All fields are required\n(passed to next(error))"]
    L2 -- "Yes" --> L3["2.3 Query User.findOne({ email })"]
    L3 --> L4{"2.4 User\nfound?"}
    L4 -- "No" --> E404["404: Email not registered"]
    L4 -- "Yes" --> L5["2.5 bcrypt.compare(password, storedHash)"]
    L5 --> L6{"2.6 Password\nmatches?"}
    L6 -- "No" --> E401["401: Incorrect Password"]
    L6 -- "Yes" --> L7["2.7 Return 200 JSON (data: existingUser)\nClient stores in AuthContext & routes by registerAs"]
```
*Fig. 5.5: Level-2 Data Flow Diagram — User Login Verification Flow.*

---

## 5.4 Use Case, Activity, and Sequence Diagrams

### 5.4.1 System Use Case Overview

```text
+-------------------------------------------------------------------+
|                        CRAVINGS SYSTEM                            |
|                                                                   |
|  [Visitor] ----> (View Landing Intro & 3D Hero)      [UI Active]  |
|            ----> (Register with Role & Login)        [Connected]  |
|            ----> (Open Contact Page)                 [UI Only]    |
|            ----> (Browse Restaurants & Menus)        [Unbound]    |
|                                                                   |
|  [Customer] ---> (View/Edit Own Profile by ID)       [Connected*] |
|             ---> (View Orders / Wishlist / Settings) [Placeholder]|
|                                                                   |
|  [Restaurant] -> (Manage Profile, Photos & Menu)     [Unmounted]  |
|  [Rider]      -> (View Rider Metrics & Orders)       [Static UI]  |
|  [Admin]      -> (View Admin Overview & Orders)      [Static UI]  |
+-------------------------------------------------------------------+
*Connected without server-side authentication/ownership middleware.
```
*Fig. 5.6: System Use Case Overview Across Platform Actors.*

| Actor | Use Case | Source Status |
| :--- | :--- | :--- |
| **Visitor** | Open landing intro (`/`) & 3D hero | React routes and Three.js/GSAP components implemented |
| **Visitor** | Register account (`customer`/`restaurant`/`rider`) & login | Connected to `POST /auth/register` and `POST /auth/login` |
| **Visitor** | Submit Contact Us form | Server `POST /contact-us` mounted; client form lacks submit handler |
| **Customer** | Access `/customer/dashboard` and edit profile | `overview.jsx` wired to `PUT /dashboard/profile/:id`; `orders`, `wishlist`, `settings` are placeholders; no route guard |
| **Restaurant** | Manage restaurant info, photos, legal info, and menu items | UI & controller logic exist; router unmounted with broken imports & missing `image.service.js` |
| **Rider / Admin** | Manage deliveries, platform orders, and settings | Static UI scaffolds exist; `RiderSettings`/`AdminSettings` target non-existent APIs |

*Table 5.3: System Use Case Specification by Actor.*

### 5.4.2 Registration Activity Diagram

```mermaid
flowchart TD
    Start([Open /register]) --> Fill["Select role (customer/restaurant/rider)\nEnter fullName, email, phone, password\nCheck Terms & Conditions"]
    Fill --> ClientCheck{"All 5 fields\npopulated?"}
    ClientCheck -- "No" --> ClientToast["Show toast: 'Please fill all fields'"] --> Fill
    ClientCheck -- "Yes" --> PostReq["POST http://localhost:4500/auth/register"]
    PostReq --> ServerCheck{"Server validation &\nemail uniqueness OK?"}
    ServerCheck -- "No (400/409/500)" --> ErrToast["Show error toast"] --> Fill
    ServerCheck -- "Yes (201)" --> Success["Show success toast\nReset form state\nNavigate to /login"]
    Success --> End([End])
```
*Fig. 5.7: Registration Activity Flow Derived from `Register.jsx` & `auth.controller.js`.*

### 5.4.3 Sequence Diagram — Registration and Login

```mermaid
sequenceDiagram
    actor U as User
    participant R as React Client (Register / Login)
    participant C as AuthContext (localStorage)
    participant E as Express /auth Router
    participant M as MongoDB (User Model)

    Note over U,M: Registration Sequence
    U->>R: Fill role, name, email, phone, password & submit
    R->>E: POST /auth/register (JSON payload)
    E->>M: User.findOne({ email })
    M-->>E: null (not registered)
    E->>E: bcrypt.genSalt(10) + bcrypt.hash(password)
    E->>M: User.create({ ..., password: hash })
    M-->>E: Created User document
    E-->>R: 201 Created { message, data: newUser }
    R-->>U: Toast success & navigate("/login")

    Note over U,M: Login Sequence
    U->>R: Enter email & password & submit
    R->>E: POST /auth/login ({ email, password })
    E->>M: User.findOne({ email })
    M-->>E: Existing User document
    E->>E: bcrypt.compare(password, existingUser.password)
    E-->>R: 200 OK { message: "Welcome Back", data: existingUser }
    R->>C: login(user) -> localStorage.setItem("user", ...)
    R-->>U: Navigate to /{registerAs}/dashboard
```
*Fig. 5.8: Sequence Diagram — User Registration and Login Flow.*

---

## 5.5 Component Description

| Component Layer | Responsibilities Supported by Code | Open Integration / Verification Items |
| :--- | :--- | :--- |
| **Frontend (`client/src/`)** | Page routing (`App.jsx`), 3D/scroll landing (`three/`, `HeroAnimation/`), `AuthContext` state, Axios config (`ApiConfig.js`), role dashboards | Add route guards, connect `contact.jsx`, fix `Header.jsx` (`/dashboard/overview`) & `Footer.jsx` (`/contact-us`) links, mount `RestaurantMenu`, unify `ApiConfig` usage |
| **Backend (`server/src/`)** | Express 5 setup (`index.js`), CORS, body parsing, auth/dashboard/public routes, `bcrypt` hashing, Mongoose connection | Mount fixed `restaurant.route.js`, implement `image.service.js`, bind `GetAllRestaurants`/`GetRestaurantDetails`, enforce JWT in `AuthProtect`, add global error handler |
| **Database (`models/`)** | 8 Mongoose schemas (`User`, `Restaurant`, `Menu`, `Order`, `Customer`, `Rider`, `Contact`, `OTP`) with refs and enums | Verify runtime connection to MongoDB, add compound indexes (e.g. `Restaurant.managerId`, `Order.customerId`), strip `password` in auth responses |

*Table 5.4: Core Architectural Component Summary.*

---

## 5.6 Data Model and Schema Design

### 5.6.1 Entity-Relationship (ER) Diagram

```text
+------------------+       1:1 / 1:N (managerId)       +------------------------+
|       User       |<----------------------------------|       Restaurant       |
|------------------|                                   |------------------------|
| _id (ObjectId)   |       1:1 (customerId)            | _id (ObjectId)         |
| fullName         |<--------------------------+       | managerId -> User      |
| email (unique)   |                           |       | restaurantName         |
| phone            |       1:1 (riderId)       |       | cuisineTypes[]         |
| password (hash)  |<-+                        |       | restaurantType (enum)  |
| photo            |  |                        |       | servingHours {}        |
| registerAs(enum) |  |                        |       | legal {}, documents {} |
+------------------+  |                        |       | financialDetails {}    |
                      |                        |       | status (enum), isOpen  |
                      |                        |       +------------------------+
                      |                        |                  ^
                      |                        |                  | 1:1 (restaurantId)
                      |                        |       +------------------------+
                      |                        |       |          Menu          |
                      |                        |       |------------------------|
                      |                        |       | restaurantId -> Rest.  |
                      |                        |       | menuItems[] (embedded) |
                      |                        |       |  - _id, itemName, price|
                      |                        |       |  - category, foodType  |
                      |                        |       |  - isTopRated/New/Rec. |
                      |                        |       +------------------------+
                      |                        |                  ^
                      |                        |                  | itemId ref
+------------------+  |   +----------------+   |       +------------------------+
|      Rider       |--+   |    Customer    |---+       |         Order          |
|------------------|      |----------------|           |------------------------|
| riderId -> User  |      | customerId->Usr|           | restaurantId -> Rest.  |
| vehicleDetails{} |      | addressBook[]  |           | customerId -> Customer |
| documents {}     |      | status (enum)  |           | riderId -> Rider (opt) |
| financialDetails |      | isActive       |           | orderItems[{itemId,qty}]|
| isAvailable      |      +----------------+           | orderStatus (12 enums) |
| currentLocation{}|            ^                      | billDetails {}         |
+------------------+            |                      | deliveryAddress {}     |
        ^                       |                      | paymentDetails {}      |
        +-----------------------+----------------------+------------------------+

Standalone Entities:
+----------------------+       +----------------------+
|       Contact        |       |         OTP          |
|----------------------|       |----------------------|
| fullName, email      |       | email (unique)       |
| phone, subject       |       | otp                  |
| message              |       | expiresAt (+5 mins)  |
+----------------------+       +----------------------+
```
*Fig. 5.9: Entity-Relationship (ER) Diagram of Cravings Mongoose Models.*

### 5.6.2 Complete Schema Specification Matrix

| Model (`Collection`) | Fields, Types, Enums & Constraints | Relationships & Embedded Subdocuments |
| :--- | :--- | :--- |
| **`User`** (`users`) | `fullName` (String, req), `email` (String, req, **unique**), `phone` (String, req), `password` (String, req), `photo` (String, req), `registerAs` (enum `["customer","restaurant","rider","admin"]`, default `"customer"`, req), `timestamps` | Central identity referenced by `Restaurant.managerId`, `Customer.customerId`, and `Rider.riderId` |
| **`Restaurant`** (`restaurants`) | `managerId` (ObjectId, req), `restaurantName` (String, req), `address/city/state/pinCode/country` (String, default `""`), `isOpen` (Boolean, default `false`), `status` (enum `["active","inactive","blocked"]`, default `"inactive"`), `averageRating` (Number, default `0`), `cuisineTypes` ([String], req), `description` (String, req), `restaurantType` (enum `["veg","non-veg","jain","vegan","both"]`, req), `timestamps` | `managerId` $\rightarrow$ `user`; Subdocuments: `geoLocation {lat, lon}`, `legal {legalName, companyType}`, `documents {gstCertificate, fssaiCertificate, panCard}`, `financialDetails {bankName, accountNumber, ifscCode}`, `contactDetails {email, phone}`, `servingHours {openingTime, closingTime}`, `coverImage {url, publicId}`, `restaurantImage [{url, publicId}]`, `socialMediaLinks [{platform, url}]` |
| **`Menu`** (`menus`) | `restaurantId` (ObjectId, req), `menuItems` (Array of embedded item objects), `timestamps` | `restaurantId` $\rightarrow$ `restaurant`; Each embedded item: `itemName`, `description`, `price` (Number), `category` (21 enum values), `foodType` (7 enum values), `image {url, publicId}`, `status` (`["available","unavailable","discontinued"]`, default `"available"`), `isTopRated/isRecommended/isNew/isDeleted` (Booleans, default `false`) |
| **`Order`** (`orders`) | `restaurantId` (ObjectId, req), `customerId` (ObjectId, req), `riderId` (ObjectId, optional), `orderStatus` (12 enum values from `"pending"` to `"delivered"`/`"rejected"`, default `"pending"`), `rating` (Number, min `1`, max `5`), `timestamps` | Refs $\rightarrow$ `restaurant`, `customer`, `rider`; `orderItems [{ itemId -> menuItem, quantity }]`; Subdocuments: `billDetails` (7 numeric fee/amount fields), `deliveryAddress` (+ `geoLocation`), `paymentDetails { paymentMethod: ["card","upi"], paymentStatus: ["pending","completed","failed"] }` |
| **`Customer`** (`customers`) | `customerId` (ObjectId, req), `isActive` (Boolean, default `true`), `status` (enum `["pending","verified","suspended"]`, default `"pending"`), `timestamps` | `customerId` $\rightarrow$ `user`; Embedded `addressBook[]` (`name`, `address`, `city`, `state`, `pinCode`, `country`, `addressType: ["home","work","other"]`, `isDefault`, `geoLocation {lat, lon}`) |
| **`Rider`** (`riders`) | `riderId` (ObjectId, req), `status` (enum `["active","inactive","blocked"]`, default `"inactive"`), `averageRating` (Number, default `0`), `isAvailable` (Boolean, default `false`), `timestamps` | `riderId` $\rightarrow$ `user`; Subdocuments: `vehicleDetails` (4 fields), `documents` (5 KYC/vehicle fields), `currentAddress` (5 fields), `financialDetails` (3 fields), `currentLocation {lat, lon}` |
| **`Contact`** (`contacts`) | `fullName`, `email`, `phone`, `subject`, `message` (all String, req), `timestamps` | Standalone inquiry record created by `ContactUsForm` |
| **`OTP`** (`otps`) | `email` (String, req, **unique**), `otp` (String, req), `expiresAt` (Date, req, default `Date.now() + 5 * 60 * 1000`), `timestamps` | Standalone short-lived verification record (no active controller/route wired yet) |

*Table 5.5: Complete Mongoose Data Model & Relationship Matrix.*

---

## 5.7 Security, State Management, and Error-Handling Design Notes

1. **Authentication & Authorization State:**
   - `LoginUser` and `RegisterUser` return the full Mongoose `User` document—including the `password` bcrypt hash—in JSON (`data: existingUser` / `data: newUser`). Neither issues a JWT nor sets an HTTP-only cookie, even though `jsonwebtoken` and `cookie-parser` are listed in `server/package.json`.
   - `AuthContext.jsx` serializes that returned `user` object into `localStorage.getItem("user")`, deriving `isLogin = !!user`. Notably, several restaurant/admin/rider settings components instead read `sessionStorage.getItem("cravingRestaurant")` or write `sessionStorage.setItem("cravingUser", ...)` and access `user.photo.url` even though `UserSchema.photo` is a plain `String`.
   - `server/src/middlewares/auth.middleware.js` exports `AuthProtect` as an empty pass-through calling `next()` immediately. Neither `/dashboard/profile/:id` nor any other mounted route validates user identity or role ownership.
2. **CORS Policy:** `server/src/index.js` configures `cors({ origin: ["http://localhost:5173", "http://localhost:5174"], credentials: true })`, matching `ApiConfig.js` (`withCredentials: true`).
3. **Express Error Handling:** `auth.controller.js` and `public.controller.js` construct custom `Error` objects with `error.statusCode` and pass them to `next(error)`. However, `server/src/index.js` does not register a 4-argument Express error middleware `(err, req, res, next)`, so errors fall back to Express's default HTML/text error handler. Furthermore, several `catch` blocks in `restaurant.controller.js` invoke `next()` with no argument, which fails to propagate the caught exception.

---

# CHAPTER 6: HARDWARE AND SOFTWARE PLATFORM ENVIRONMENT

## 6.1 Introduction

This chapter specifies the hardware environment, programming languages, frameworks, libraries, and configuration steps required to develop, configure, and run **Cravings** locally.

---

## 6.2 Hardware Environment

| Hardware Component | Role in Development and Local Execution |
| :--- | :--- |
| **Laptop / Desktop Workstation** | Hosts Vite dev server, Node.js/Express API, browser client, and code editor |
| **Multi-Core Processor** | Executes Vite HMR bundling, ES module transpilation, Express request handling, and WebGL rendering |
| **System RAM (8 GB+ recommended)** | Supports concurrent execution of IDE, Chrome WebGL context (240 frames + 3D canvas), Node.js, and MongoDB |
| **SSD Storage** | Stores `node_modules`, 493 image frames (`foodie/`, `foodie1/`, `foodie3/`), video assets, and `Tomato.glb` |
| **GPU / Display Adapter** | Accelerates CSS `backdrop-blur`, GSAP canvas compositing, and Three.js WebGL shaders |
| **Network Adapter** | Connects to MongoDB Atlas (if hosted), Cloudinary CDN (when configured), and `npm` registry |

*Table 6.1: Hardware Environment Roles.*

### 6.2.1 Verified Machine Specification Template (To Be Completed by Team)

| Environment Item | Verified Specification (Fill Before Final Binding) |
| :--- | :--- |
| **Development Machine** | `[Insert actual CPU, RAM, GPU, and OS build used during demo]` |
| **Client Browser** | `[Insert tested browser name and version, e.g., Chrome 1xx]` |
| **Node.js & npm Versions** | `[Run: node -v ; npm -v and insert exact output]` |
| **MongoDB Service** | `[Insert Local MongoDB Community version OR MongoDB Atlas tier]` |

*Table 6.2: Hardware Verification Template (For Final Submission).*

---

## 6.3 Software Environment & Technology Breakdown

### 6.3.1 Programming Languages
- **JavaScript (ES2022+ Modules) & JSX (`client/`):** All frontend components, hooks, context providers, and Three.js scenes use modern JavaScript with ES module `import`/`export` syntax and JSX (`"type": "module"` in `client/package.json`). No TypeScript files exist in the repository.
- **JavaScript (Node.js ES Modules, `server/`):** The Express backend uses native Node.js ES modules (`"type": "module"` in `server/package.json`), async/await controllers, and `.js` extensions on relative imports.

### 6.3.2 Frontend Frameworks & UI Libraries
- **React 19 (`^19.2.7`) & React DOM (`^19.2.6`):** Powers component composition, controlled form states, `useEffect` lifecycles, and `AuthContext`.
- **Vite 8 (`^8.0.12`) & `@vitejs/plugin-react` (`^6.0.1`):** Provides instant dev server startup (`localhost:5173`), `import.meta.glob` asset bundling for animation frames, and production bundling (`dist/`).
- **React Router DOM 7 (`^7.18.0`):** Manages SPA navigation (`BrowserRouter`, `Routes`, `Route`, `Outlet`, `NavLink`, `useNavigate`).
- **Tailwind CSS 4 (`^4.3.0`) & DaisyUI 5 (`^5.7.0`):** Provides utility styling and a custom `@plugin "daisyui/theme"` block named `"cravings"` defining warm culinary color tokens (`#fffaf5`, `#f7efe6`, `#bd775c`, `#e08e42`).

### 6.3.3 3D Graphics, Animation & UX Libraries
- **Three.js (`^0.185.1`), `@react-three/fiber` (`^9.6.1`), `@react-three/drei` (`^10.7.7`):** Render interactive WebGL particle spheres (`FloatingParticles.jsx`) and floating 3D tomato meshes loaded from `/models/Tomato.glb` (`FloatingTomato.jsx`).
- **GSAP (`^3.15.0`):** Drives scroll-scrubbed playback across 240 JPG frames in `HeroAnimation.jsx` using `ScrollTrigger`.
- **Axios (`^1.18.1`), `react-hot-toast` (`^2.6.0`), `react-icons` (`^5.7.0`):** Handle HTTP communication (`withCredentials: true`), user feedback toasts, and consistent iconography.

### 6.3.4 Backend Framework, Database & Security Packages
- **Express 5 (`^5.1.0`):** Handles HTTP routing, middleware composition, and JSON/URL-encoded request parsing.
- **MongoDB & Mongoose 8 (`^8.0.0`):** Provides schema validation, enums, timestamps, `ObjectId` population, and subdocument arrays.
- **`bcrypt` (`^6.0.0`):** Performs salted password hashing (`genSalt(10)`) and constant-time hash comparison during registration and login.
- **`cors` (`^2.8.6`) & `dotenv` (`^17.2.0`):** Restrict browser cross-origin access to `localhost:5173`/`5174` and load environment variables from `server/.env`.
- **Additional Manifest Packages (`multer`, `cloudinary`, `jsonwebtoken`, `cookie-parser`, `nodemailer`):** Installed in `server/package.json` for future/incomplete file upload, media hosting, token authentication, and OTP emailing.

### 6.3.5 Development & Code Quality Tools
- **Nodemon (`^3.1.0`):** Restarts the Express server automatically during development (`npm run dev`).
- **ESLint (`^10.3.0`):** Configured in `client/eslint.config.js` with `@eslint/js`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh`.

---

## 6.4 Step-by-Step Development Environment Setup

Follow these steps from the project root (`cravings/`) to configure a clean local development environment:

1. **Verify Prerequisites:** Ensure **Node.js (v18/v20+ LTS)**, **npm**, **Git**, and **MongoDB** (local service or Atlas URI) are installed.
2. **Install Server Dependencies:**
   ```powershell
   cd server
   npm install
   ```
3. **Configure Server Environment Variables:** Create `server/.env` (never commit this file; `server/.gitignore` already excludes `.env`).
4. **Install Client Dependencies:**
   ```powershell
   cd ../client
   npm install
   ```
5. **Verify Static Assets:** Confirm `client/public/models/Tomato.glb` and `client/src/assets/frames/foodie3/*.jpg` are present.

---

## 6.5 Environment Variable Configuration

Create `server/.env` with placeholder values replaced by your private local configuration. **Never expose real connection strings, passwords, or API keys in documentation, screenshots, or Git commits.**

```env
# Server Port (defaults to 4500 in server/src/index.js if omitted)
PORT=4500

# MongoDB Connection String (replace with your local or Atlas URI)
DB_URL=your_db_url_here
```

| Variable Name | Read In | Required? | Purpose |
| :--- | :--- | :--- | :--- |
| `PORT` | `server/src/index.js` | Optional (defaults to `4500`) | TCP port on which Express listens |
| `DB_URL` | `server/src/config/db.connection.config.js` | **Required** | MongoDB connection string passed to `mongoose.connect()` |

*Table 6.3: Server Environment Variables Template.*

*(Note: If `utils/image.service.js`, JWT auth, or Nodemailer OTP services are implemented later, corresponding variables such as `JWT_SECRET`, `CLOUDINARY_*`, and SMTP credentials should be documented in a `.env.example` template.)*

---

## 6.6 Application Execution Commands

Open two separate terminals—one for the backend API and one for the Vite frontend:

**Terminal 1 — Start Backend API Server (`server/`):**
```powershell
cd server
npm run dev       # Development mode with nodemon (runs src/index.js)
# OR
npm start         # Production-style execution with node src/index.js
```
Expected console output on success:
- `Server started on port 4500`
- `MongoDB Connected Successfully`

**Terminal 2 — Start Frontend Client (`client/`):**
```powershell
cd client
npm run dev       # Starts Vite dev server (typically http://localhost:5173)
```

**Additional Client Scripts (`client/package.json`):**
```powershell
npm run build     # Bundles production assets into client/dist/
npm run lint      # Runs ESLint across client/src/
npm run preview   # Serves the built dist/ bundle locally
```

---

# CHAPTER 7: SNAPSHOTS OF INPUT AND OUTPUT

## 7.1 Introduction

This chapter documents every major screen, form, and role dashboard present in `client/src/`. Because the running application has not been launched and captured in this documentation environment, **no fabricated screenshots are included**. Each screen below includes structured `[INSERT VERIFIED SCREENSHOT: ...]` placeholders specifying the exact route, UI controls, inputs/outputs, and capture instructions (ensuring no `.env` values, credentials, or browser DevTools secrets are visible).

---

## 7.2 Role-Oriented Frontend vs. Server Integration Overview

| Area | Frontend Source Modules | Server-Side Connection in Mounted App |
| :--- | :--- | :--- |
| **Public Landing & Contact** | `pages/intro.jsx`, `pages/home.jsx`, `components/Hero.jsx`, `pages/contact.jsx` | `GET /` health check only; `POST /contact-us` mounted on server, **not wired** in `contact.jsx` |
| **Authentication** | `pages/Register.jsx`, `pages/Login.jsx`, `context/AuthContext.jsx` | **Connected** to `POST /auth/register` and `POST /auth/login`; `LogoutUser` not called by `Header.jsx` |
| **Customer Dashboard** | `pages/dashboard/CustomerDashboard.jsx`, `overview.jsx`, `orders.jsx`, `wishlist.jsx`, `settings.jsx` (+ unmounted `components/customerdashboard/*`) | `overview.jsx` wired to `PUT /dashboard/profile/:id` (unauthenticated); `orders`/`wishlist`/`settings` are static placeholders |
| **Restaurant Dashboard** | `components/restaurantDashboard/*` (`RestaurantDashboard.jsx`, `RestaurantMenu.jsx`, `RestaurantSettings.jsx`, `settings/*`, `menuitems/*`) | **Disconnected.** `RestaurantMenu` not rendered in `RestaurantDashboard.jsx`; server `/restaurant` router unmounted with broken imports & missing `image.service.js` |
| **Rider Dashboard** | `components/riderDashboard/*` (`RiderDashboard.jsx`, `RiderOverview.jsx`, `RiderOrders.jsx`, `RiderSettings.jsx`) | **Disconnected.** `RiderOverview`/`RiderOrders` show hardcoded data; `RiderSettings` calls non-existent `PUT /user/edit-profile` |
| **Admin Dashboard** | `components/adminDashboard/*` (`AdminDashboard.jsx`, `AdminOverview.jsx`, `AdminOrders.jsx`, `AdminSettings.jsx`) | **Disconnected.** `AdminOverview`/`AdminOrders` show static mock metrics; `AdminSettings` calls non-existent `PUT /common/edit-profile` |

*Table 7.1: Role-Oriented Frontend Areas and Server Integration Matrix.*

---

## 7.3 Screen-by-Screen UI & Flow Documentation

### 7.3.1 Landing Page — Intro Scroll Animation & Home 3D Hero (`/`)
- **Source Files:** `client/src/pages/intro.jsx`, `components/HeroAnimation/HeroAnimation.jsx`, `components/Header.jsx`, `pages/home.jsx`, `components/Hero.jsx`, `three/HeroCanvas.jsx`, `three/HomeScene.jsx`, `three/FloatingTomato.jsx`, `three/FloatingParticles.jsx`, `components/FloatingVeggies.jsx`, `components/Footer.jsx`.
- **UI Controls & Visual Behavior:**
  - `Intro` renders a `300vh` sticky container hosting `HeroAnimation`, which preloads 240 JPG frames (`assets/frames/foodie3/*.jpg`), displays a loading bar until 100%, and scrubs frames on scroll via GSAP `ScrollTrigger` while drawing `"Your Favorite Food, Delivered Fast"`, `"Sign Up"`, `"Order Now"`, and `"Scroll to explore"` directly onto an HTML5 `<canvas>`.
  - `Header` provides sticky navigation (`Home`, `Contact`, `Login`, and `Register`, switching to `Dashboard` + logout icon when `isLogin` is true—note `Dashboard` links to `/dashboard/overview`, which is not declared in `App.jsx`).
  - `Home` renders `HeroCanvas` (Three.js scene with `Lights`, `FloatingParticles`, and 6 rotating `Tomato.glb` 3D primitives) behind `Hero` (which layers `bg.png`, its own Three.js `FloatingParticles` canvas, `FloatingVeggies` PNGs, headline text, and static `"Sign Up"` / `"Order Now"` buttons).
- **Input / Action / Output:**
  - *Input:* Page load + vertical mouse scroll.
  - *Output:* Smooth frame progression through the culinary intro followed by the interactive 3D Hero section and Footer.

> **[INSERT VERIFIED SCREENSHOT: Fig. 7.1 — Landing Intro Animation (`/` top)]**  
> **Capture Instructions:** Run both client and server, open `http://localhost:5173/`, wait for `Loading 100%` to complete, and capture the full viewport showing the canvas frame, headline overlay, and scroll indicator.

> **[INSERT VERIFIED SCREENSHOT: Fig. 7.2 — Home Hero & 3D Floating Scene (`/` scrolled)]**  
> **Capture Instructions:** Scroll past the intro section to `Home`, confirming the sticky orange `Header`, `FloatingVeggies`, 3D particles/tomatoes, and `"Your Favorite Food, Delivered Fast"` hero banner are visible.

---

### 7.3.2 Login Page (`/login`)
- **Source Files:** `client/src/pages/Login.jsx`, `client/src/config/ApiConfig.js`, `client/src/context/AuthContext.jsx`.
- **UI Controls:** Glassmorphic dark card over `login.png` with `email` input, `password` input, `"Remember me"` checkbox (visual only), `"Forgot Password?"` button (no `onClick` handler), `"Login"` submit button, and `"Create an Account"` link to `/register`.
- **Input / Action / Output:**
  - *Input:* Valid registered `email` (lowercased by client) and `password`.
  - *Action:* Form `onSubmit` invokes `api.post("/auth/login", payload)`.
  - *Output:* Displays `react-hot-toast` welcome message, stores returned user object in `AuthContext` (`localStorage`), and navigates to `/customer/dashboard`, `/restaurant/dashboard`, `/rider/dashboard`, or `/admin/dashboard` depending on `user.registerAs`. Invalid credentials display toast errors (`400`/`404`/`401`).

> **[INSERT VERIFIED SCREENSHOT: Fig. 7.3 — Login Page (`/login`)]**  
> **Capture Instructions:** Navigate to `http://localhost:5173/login`. Capture the login card and a non-sensitive toast notification (e.g., successful login or validation error) without exposing real personal passwords.

---

### 7.3.3 Registration Page (`/register`)
- **Source Files:** `client/src/pages/Register.jsx`.
- **UI Controls:** Full-bleed looping `register.mp4` background video with a right-aligned glassmorphic card containing role radio buttons (`customer`, `restaurant`, `rider`), inputs for `fullName`, `email`, `phone`, `password`, a required `"Terms & Conditions"` checkbox, `"Register"` button, and `"Login Here"` link.
- **Input / Action / Output:**
  - *Input:* Selected role + `fullName`, `email`, `phone`, `password`, and checked Terms box.
  - *Action:* Validates all 5 fields on client, then posts directly via `axios.post("http://localhost:4500/auth/register", registerData)`.
  - *Output:* On `201`, displays `"User Created Successfully"` toast, resets form fields, and navigates to `/login`. Duplicate email returns `409` error toast.

> **[INSERT VERIFIED SCREENSHOT: Fig. 7.4 — Multi-Role Registration Page (`/register`)]**  
> **Capture Instructions:** Navigate to `http://localhost:5173/register`. Show the role selector (`Customer`, `Restaurant`, `Rider`), filled sample test data (non-personal), and success toast upon submission.

---

### 7.3.4 Contact Us Page (`/contact`)
- **Source Files:** `client/src/pages/contact.jsx` (note `Footer.jsx` links to `/contact-us`, whereas `App.jsx` declares `/contact`).
- **UI Controls:** Split layout with `bg.png` backdrop, a frosted-glass form (`name`, `email`, `phone`, `subject`, `message` textarea, `"Send Message"` button), and a slowly rotating `pizza.png` illustration.
- **Integration Status:** **UI Only (Not Wired).** The `<form>` has no `onSubmit` handler and inputs have no `name`/`value`/`onChange` props; clicking `"Send Message"` triggers a default browser page reload rather than calling `POST /contact-us`.

> **[INSERT VERIFIED SCREENSHOT: Fig. 7.5 — Contact Us Page (`/contact`)]**  
> **Capture Instructions:** Navigate to `http://localhost:5173/contact` via the Header `"Contact"` link and capture the glassmorphic contact form alongside the rotating pizza visual.

---

### 7.3.5 Customer Dashboard (`/customer/dashboard/*`)
- **Source Files:** `client/src/pages/dashboard/CustomerDashboard.jsx`, `overview.jsx`, `orders.jsx`, `wishlist.jsx`, `settings.jsx` (separate from unused `client/src/components/customerdashboard/*`).
- **UI Controls & Behavior:**
  - Sidebar with `NavLink` items: `Overview`, `Orders`, `Wishlist`, `Settings` rendering nested `<Outlet />` routes.
  - `overview.jsx`: Displays user avatar (with local preview file picker using `URL.createObjectURL`), `fullName`, `email`, `phone`, and an `"Edit Profile"` toggle. Clicking `"Save Changes"` sends `axios.put("http://localhost:4500/dashboard/profile/${user._id}", formData)` and updates `AuthContext`.
  - `orders.jsx`, `wishlist.jsx`, `settings.jsx`: Render static placeholder text (`"No Orders Yet."`, `"No Products Added."`, `"Profile Settings will appear here."`).

> **[INSERT VERIFIED SCREENSHOT: Fig. 7.6 — Customer Dashboard Overview & Edit Profile (`/customer/dashboard/overview`)]**  
> **Capture Instructions:** Log in as a test `customer` user, verify redirection to `/customer/dashboard`, switch to Edit mode or save a sample update, and capture the profile card + sidebar.

---

### 7.3.6 Restaurant, Rider, and Admin Dashboards
- **Restaurant Dashboard (`/restaurant/dashboard`):** `RestaurantDashboard.jsx` renders `Header`, `RestaurantSidebar` (`Overview`, `Orders`, `Settings`), and switches tabs. `RestaurantOverview` (`12`, `$245`) and `RestaurantOrders` (`No orders yet`) are static templates. `RestaurantSettings` hosts three rich sub-tabs: `Information` (`PresonalInformation`, `RestaurantInformation`, `LegalInformation`), `Core Details` (`RestaurantAddress` with browser Geolocation API, `RestaurantBankingDocument`, `RestaurantSocialMediaLinks`), and `Photos` (`RestaurantPhotos` with 1 MB validation and up to 8 gallery previews). `RestaurantMenu.jsx` and its modals (`AddNewItemModal`, `EditOrViewItem`, `ConfirmModal`) exist in code but are not mounted in `RestaurantDashboard.jsx`.
- **Rider Dashboard (`/rider/dashboard`):** `RiderDashboard.jsx` renders `RiderSidebar`, `RiderOverview` (hardcoded sample rider profile `"Atif Khan"`, `"RID-2026-001"`, `"24 Deliveries Today"`, `"₹2,480"`), `RiderOrders` (empty table), and `RiderSettings` (calls unimplemented `PUT /user/edit-profile`).
- **Admin Dashboard (`/admin/dashboard`):** `AdminDashboard.jsx` renders `AdminSidebar`, `AdminOverview` (hardcoded `12` orders / `$245`), `AdminOrders` (empty table), and `AdminSettings` (calls unimplemented `PUT /common/edit-profile`).

> **[INSERT VERIFIED SCREENSHOT: Fig. 7.7 — Restaurant Dashboard Settings (`/restaurant/dashboard`)]**  
> **Capture Instructions:** Log in as a `restaurant` user, open `/restaurant/dashboard`, click `Settings`, and capture the Information/Core Details/Photos tabs.

> **[INSERT VERIFIED SCREENSHOT: Fig. 7.8 — Rider & Admin Dashboards (`/rider/dashboard` & `/admin/dashboard`)]**  
> **Capture Instructions:** Navigate to `/rider/dashboard` and `/admin/dashboard` using test accounts and capture the overview and settings tabs.

---

# CHAPTER 8: IMPLEMENTATION & CODING WALKTHROUGH

## 8.1 Introduction

This chapter documents the directory organization and key source files of **Cravings**. All paths, symbol names, and code snippets below are taken directly from the inspected `client/` and `server/` files, with all secrets omitted.

---

## 8.2 Complete Project File Organization

| Directory / File Path | Layer | Responsibility & Integration Notes |
| :--- | :--- | :--- |
| `client/package.json` | Client Config | Declares React 19, Vite 8, Router 7, Tailwind 4, DaisyUI 5, Three/R3F/Drei, GSAP, Axios |
| `client/vite.config.js` | Client Config | Configures `@vitejs/plugin-react` and `@tailwindcss/vite` plugins |
| `client/eslint.config.js` | Client Config | ESLint flat config with React Hooks and React Refresh rules |
| `client/index.html` | Client Entry | Root HTML shell mounting `/src/main.jsx` |
| `client/public/models/Tomato.glb` | Client Asset | 3D GLB tomato asset loaded by `FloatingTomato.jsx` |
| `client/src/main.jsx` | Client Entry | Wraps `<App />` in `<BrowserRouter>` and `<AuthProvider>` |
| `client/src/App.jsx` | Client Routing | Defines public routes and 4 role dashboards; mounts `<Toaster />`; lacks route guards |
| `client/src/index.css` | Styling | Imports fonts, Tailwind CSS 4, DaisyUI `"cravings"` theme, and veggie float keyframes |
| `client/src/config/ApiConfig.js` | API Client | Axios instance targeting `http://localhost:4500` with `withCredentials: true` |
| `client/src/context/AuthContext.jsx` | State Mgmt | Persists `user` and `isLogin` in `localStorage`; exposes `login`, `logout`, `setUser` |
| `client/src/pages/` | Client Pages | `intro.jsx`, `home.jsx`, `Login.jsx`, `Register.jsx`, `contact.jsx`, `dashboard/*` |
| `client/src/components/` | Client UI | `Header`, `Footer`, `Hero`, `FloatingVeggies`, `Loader`, `HeroAnimation/`, `commonModals/`, and role dashboard folders |
| `client/src/three/` | 3D Scene | `HeroCanvas`, `HomeScene`, `Lights`, `FloatingParticles`, `FloatingTomato`, `Background` (`null`) |
| `client/src/assets/` | Media Assets | 493 animation frames (`foodie/`, `foodie1/`, `foodie3/`), `ingredients/` (5), `login_assests/` (4), root videos/images (11) |
| `server/package.json` | Server Config | Declares Express 5, Mongoose 8, bcrypt, cors, dotenv, multer, cloudinary, jwt, cookie-parser, nodemailer |
| `server/.gitignore` | Server Config | Ignores `node_modules/`, `.env`, and `npm-debug.log*` |
| `server/src/index.js` | Server Entry | Configures CORS, body parsers, DB connection, mounts `/auth`, `/dashboard`, `/` |
| `server/src/config/db.connection.config.js` | DB Config | Connects Mongoose to `process.env.DB_URL`; exits process on failure |
| `server/src/routes/` | API Routers | `auth.route.js`, `dashboard.route.js`, `public.route.js`, `restaurant.route.js` (unmounted/broken) |
| `server/src/controllers/` | Controllers | `auth.controller.js`, `dashboard.controller.js`, `public.controller.js`, `restaurant.controller.js` |
| `server/src/middlewares/auth.middleware.js` | Middleware | `AuthProtect` pass-through stub calling `next()` |
| `server/src/models/` | Data Models | `user`, `restaurant`, `menu`, `order`, `customer`, `rider`, `contact`, `otp` Mongoose schemas |
| `server/src/utils/` | Utilities | **Empty directory** (expected `image.service.js` is absent) |

*Table 8.1: Complete Project File Organization (`client/` and `server/`).*

---

## 8.3 Backend Implementation Walkthrough

### 8.3.1 Server Entry Point (`server/src/index.js`) & Database Config (`db.connection.config.js`)
`server/src/index.js` initializes Express 5, loads environment variables via `dotenv.config()`, enforces credentialed CORS for Vite dev origins (`5173` and `5174`), parses JSON/form payloads, invokes `connectDB()`, and mounts three routers:

```javascript
// server/src/index.js (excerpt)
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.use("/auth", authRouter);
app.use("/dashboard", dashboardRoutes);
app.use("/", publicRoutes);

const PORT = process.env.PORT || 4500;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
```

In `server/src/config/db.connection.config.js`, `connectDB` awaits `mongoose.connect(process.env.DB_URL)` and calls `process.exit(1)` if connection fails, ensuring the server does not serve requests without database connectivity.

### 8.3.2 Authentication Router & Controller (`auth.route.js`, `auth.controller.js`)
`auth.route.js` binds `POST /register`, `POST /login`, and `POST /logout`:
- **`RegisterUser`:** Validates `fullName`, `email`, `password`, and `phone` (400 if missing); checks `User.findOne({ email })` (409 if duplicate); generates a `placehold.co` initial avatar URL; hashes the password using `bcrypt.genSalt(10)` and `bcrypt.hash()`; creates the `User` document; and returns `201` JSON.
- **`LoginUser`:** Validates `email` and `password` (400); looks up `User.findOne({ email })` (404 if absent); compares plaintext vs. stored hash with `bcrypt.compare()` (401 if invalid); and returns `200` JSON with `data: existingUser`. *(Implementation note: `existingUser.password` is not stripped from the returned object, and no JWT is generated.)*
- **`LogoutUser`:** Returns `200` `{ message: "Logged Out Successfully" }`.

```javascript
// server/src/controllers/auth.controller.js (RegisterUser & LoginUser core logic)
const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);

const newUser = await User.create({
  fullName,
  email,
  password: hashedPassword,
  phone,
  photo,
  registerAs,
});
res.status(201).json({ message: "User Created Successfully", data: newUser });
```

### 8.3.3 Dashboard Profile Router & Controller (`dashboard.route.js`, `dashboard.controller.js`)
`dashboard.route.js` exposes `GET /profile/:id` and `PUT /profile/:id` (mounted at `/dashboard`):
- **`getProfile`:** Queries `User.findById(id).select("-password")`, returning `404` if missing or `200` `{ success: true, user }`.
- **`updateProfile`:** Updates `fullName`, `email`, and `phone` via `User.findByIdAndUpdate(id, { fullName, email, phone }, { new: true, runValidators: true }).select("-password")`.

```javascript
// server/src/controllers/dashboard.controller.js (excerpt)
const updatedUser = await User.findByIdAndUpdate(
  id,
  { fullName, email, phone },
  { new: true, runValidators: true }
).select("-password");
```

### 8.3.4 Core Account Schema (`server/src/models/user.model.js`)
The central `User` model links across `Restaurant.managerId`, `Customer.customerId`, and `Rider.riderId`:

```javascript
// server/src/models/user.model.js
const UserSchema = mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    password: { type: String, required: true },
    photo: { type: String, required: true },
    registerAs: {
      type: String,
      enum: ["customer", "restaurant", "rider", "admin"],
      default: "customer",
      required: true,
    },
  },
  { timestamps: true }
);
```

### 8.3.5 Public & Restaurant Modules (`public.*` and `restaurant.*`)
- **`public.route.js` & `public.controller.js`:** `public.route.js` mounts only `POST /contact-us` $\rightarrow$ `ContactUsForm` (validates 5 fields and calls `Contact.create()`). `public.controller.js` also exports `GetAllRestaurants` (`Restaurant.find()`) and `GetRestaurantDetails` (`Menu.findOne({ restaurantId }).populate(...)`), neither of which is bound to a route.
- **`restaurant.route.js` & `restaurant.controller.js`:** `restaurant.controller.js` implements 11 handlers covering restaurant profile fetch/upsert, opening status toggle, legal info updates, and full menu item CRUD (add, list active, edit, status change, toggle `isTopRated`/`isRecommended`/`isNew`, soft delete). However, `restaurant.route.js` is not mounted in `index.js`, imports `../controller/restaurant.controller.js` (singular) and `RestaurantAuthProtect` from `../middleware/auth.middelware.js` (misspelled), and `restaurant.controller.js` imports missing image helpers from `../utils/image.service.js`.

---

## 8.4 Frontend Implementation Walkthrough

### 8.4.1 Client Entry, Routing & API Configuration (`main.jsx`, `App.jsx`, `ApiConfig.js`, `AuthContext.jsx`)
- `main.jsx` wraps `<App />` with `<BrowserRouter>` and `<AuthProvider>`.
- `ApiConfig.js` creates a shared Axios client:
  ```javascript
  const api = axios.create({
    baseURL: "http://localhost:4500",
    withCredentials: true,
  });
  ```
- `AuthContext.jsx` initializes `user` synchronously from `localStorage.getItem("user")`, synchronizes changes via `useEffect`, and exposes `{ user, setUser, isLogin, login, logout }`:
  ```javascript
  // client/src/context/AuthContext.jsx (excerpt)
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [isLogin, setIsLogin] = useState(!!user);
  ```
- `App.jsx` declares `/` (`Intro`, `Header`, `Home`, `Footer`), `/login`, `/register`, `/contact`, nested `/customer/dashboard` (`overview`, `orders`, `wishlist`, `settings`), `/admin/dashboard`, `/restaurant/dashboard`, and `/rider/dashboard`:
  ```jsx
  // client/src/App.jsx (dashboard routes excerpt)
  <Route path="/customer/dashboard" element={<CustomerDashboard />}>
    <Route index element={<Overview />} />
    <Route path="overview" element={<Overview />} />
    <Route path="orders" element={<Orders />} />
    <Route path="wishlist" element={<Wishlist />} />
    <Route path="settings" element={<Settings />} />
  </Route>
  <Route path="/admin/dashboard" element={<AdminDashboard />} />
  <Route path="/restaurant/dashboard" element={<RestaurantDashboard />} />
  <Route path="/rider/dashboard" element={<RiderDashboard />} />
  ```

### 8.4.2 Landing Animation & 3D Scene (`HeroAnimation.jsx`, `HeroCanvas.jsx`, `FloatingTomato.jsx`)
`HeroAnimation.jsx` imports all frames in `client/src/assets/frames/foodie3/*.jpg` eagerly via `import.meta.glob`, sorts them numerically, tracks preload completion percentage, and binds a GSAP `ScrollTrigger` (`scrub: 1`) to draw the current frame and overlay typography/buttons onto a DPR-scaled HTML5 canvas. `Home.jsx` pairs `Hero.jsx` with `HeroCanvas.jsx`, which mounts `HomeScene` (`Lights`, `FloatingParticles` with 300 animated spheres, and 6 `FloatingTomato` instances cloned from `/models/Tomato.glb`).

### 8.4.3 Authentication & Profile Components (`Login.jsx`, `Register.jsx`, `overview.jsx`)
- `Login.jsx` lowercases the entered email, calls `api.post("/auth/login", payload)`, invokes `login(user)`, and branches via `user.registerAs` to redirect to the matching dashboard.
- `Register.jsx` manages controlled radio/text inputs for `registerAs`, `fullName`, `email`, `phone`, and `password`, validates non-empty fields, posts via `axios.post("http://localhost:4500/auth/register", registerData)`, and navigates to `/login`.
- `pages/dashboard/overview.jsx` populates `formData` from `useAuth()`, toggles edit mode, and calls `axios.put("http://localhost:4500/dashboard/profile/${user._id}", formData)`, updating `AuthContext` on success.

---

# CHAPTER 9: TESTING, VALIDATION, LIMITATIONS & FUTURE SCOPE

## 9.1 Testing Methodology

A rigorous validation strategy requires executing end-to-end tests against a running backend, MongoDB database, and browser client, and recording observed outputs. **At the time of this report, no automated test suite exists in `client/` or `server/`, and no runtime tests have been executed.** Every test case in Table 9.1 is therefore explicitly marked **`Not Run Yet`** to preserve academic honesty.

### 9.1.1 How to Execute the Validation Plan Locally
1. Start MongoDB and verify `server/.env` contains `PORT=4500` and a valid `DB_URL`.
2. Start the backend (`cd server ; npm run dev`) and confirm `"MongoDB Connected Successfully"`.
3. Start the frontend (`cd client ; npm run dev`) and run `npm run lint` / `npm run build` in `client/` to verify static build health.
4. Execute `TC-01` through `TC-16` using the browser UI, Browser DevTools Network tab, and Postman/`curl` (for backend-only/negative cases), recording actual HTTP status codes and screenshots.

---

## 9.2 Comprehensive Test Case Plan (`TC-01` to `TC-16`)

| ID | Category | Test Scenario & Input | Expected Observation | Current Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Auth / API+UI | Register new `customer` via `/register` with valid `fullName`, `email`, `phone`, `password` | `POST /auth/register` returns `201`; password stored as `bcrypt` hash in MongoDB; redirects to `/login` | **Not Run Yet** |
| **TC-02** | Auth / Validation | Submit `/register` with any empty field (or direct `POST /auth/register` missing `phone`) | Client shows `"Please fill all fields"` toast; server returns `400` error | **Not Run Yet** |
| **TC-03** | Auth / Boundary | Register with an email that already exists in `users` collection | Server `User.findOne` detects duplicate and returns `409 Conflict` (`"Email already registered"`) | **Not Run Yet** |
| **TC-04** | Auth / API+UI | Log in at `/login` with valid `customer`, `restaurant`, or `rider` credentials | `POST /auth/login` returns `200`; `AuthContext` persists `user` in `localStorage`; navigates to matching `/{role}/dashboard` | **Not Run Yet** |
| **TC-05** | Auth / Negative | Log in with unregistered email or incorrect password | Server returns `404` (`"Email not registered"`) or `401` (`"Incorrect Password"`); no redirect occurs | **Not Run Yet** |
| **TC-06** | Profile / API | Send `GET /dashboard/profile/:id` with a valid MongoDB User `_id` | Returns `200` `{ success: true, user }` with `password` field excluded | **Not Run Yet** |
| **TC-07** | Profile / API+UI | Edit `fullName` / `phone` in `/customer/dashboard/overview` and click `"Save Changes"` | `PUT /dashboard/profile/:id` returns `200`; `AuthContext` updates; DB reflects new values | **Not Run Yet** |
| **TC-08** | Profile / Boundary | Send `GET`/`PUT /dashboard/profile/invalid_id` or non-existent ObjectId | CastError returns `500` or missing user returns `404`; no unhandled server crash | **Not Run Yet** |
| **TC-09** | Contact / API | Submit valid JSON (`fullName`, `email`, `phone`, `subject`, `message`) directly to `POST /contact-us` via Postman/`curl` | Returns `201`; document saved in `contacts` collection | **Not Run Yet** |
| **TC-10** | Contact / UI | Fill `/contact` form in browser and click `"Send Message"` | **Expected Failure until fixed:** Form lacks `onSubmit` handler; no `POST /contact-us` request is fired | **Not Run Yet** (UI handler absent) |
| **TC-11** | Navigation / UI | Click `Footer` `"Contact"` link (`/contact-us`) and `Header` `"Dashboard"` link (`/dashboard/overview`) when logged in | **Expected Failure until fixed:** Routes are undeclared in `App.jsx`, resulting in empty/unmatched view | **Not Run Yet** (route mismatch) |
| **TC-12** | Auth / Security | Open `/customer/dashboard` or `/admin/dashboard` in an incognito browser without logging in | **Expected Gap:** No route guard in `App.jsx`; dashboard shell renders without redirect to `/login` | **Not Run Yet** (guard absent) |
| **TC-13** | Restaurant / API | Call `/restaurant/get-resturant-data` or `/restaurant/menu-items` | **Expected Failure until fixed:** `404 Cannot GET/POST` because `restaurant.route.js` is unmounted | **Not Run Yet** (unmounted/broken) |
| **TC-14** | Orders / API | Attempt to create or fetch an order from UI or API | **Expected Gap:** No order endpoint exists; customer orders page displays `"No Orders Yet."` | **Not Run Yet** (no order API) |
| **TC-15** | Build / Lint | Run `npm run lint` and `npm run build` inside `client/` | Reports any ESLint violations and verifies Vite production bundle succeeds | **Not Run Yet** |
| **TC-16** | Landing / 3D | Open `/` and scroll from top to bottom in Chrome/Edge | All 240 `foodie3` frames load to 100%, GSAP scrubs smoothly, and Three.js `Tomato.glb` renders | **Not Run Yet** |

*Table 9.1: Comprehensive Validation & Test Case Plan (`TC-01` to `TC-16`).*

---

## 9.3 Boundary and Error-Handling Checklist

When executing tests, the team must verify the following boundary conditions:
1. **Empty & Whitespace Inputs:** Ensure `Register`, `Login`, and `ContactUsForm` reject whitespace-only strings and malformed email formats.
2. **Invalid MongoDB ObjectIds:** `getProfile` and `updateProfile` currently catch `CastError` as a generic `500 Server Error`; validate `mongoose.Types.ObjectId.isValid(id)` to return `400 Bad Request`.
3. **Database Unavailable:** Verify `connectDB` logs `"Database Connection Failed"` and exits cleanly when `DB_URL` is unreachable.
4. **Global Express Error Middleware:** Add `(err, req, res, next)` middleware in `server/src/index.js` so `error.statusCode` (`400`, `401`, `404`, `409`) returns clean JSON rather than Express's default HTML stack trace.

---

## 9.4 Current Limitations

| Category | Specific Limitation Observed in Codebase | Severity |
| :--- | :--- | :---: |
| **Security** | `AuthProtect` in `auth.middleware.js` calls `next()` without checking JWT/cookies; `/dashboard/profile/:id` has no auth or ownership verification. | **Critical** |
| **Security** | `RegisterUser` and `LoginUser` return the full Mongoose `User` document—including the `password` bcrypt hash—to the client, which stores it in `localStorage`. | **Critical** |
| **Security** | `App.jsx` has no protected route wrapper (`PrivateRoute` / role guard) for customer, restaurant, rider, or admin dashboards. | **High** |
| **Integration** | `restaurant.route.js` is not mounted in `index.js`, uses broken singular paths (`../controller/...`, `../middleware/auth.middelware.js`), and `restaurant.controller.js` requires missing `utils/image.service.js`. | **High** |
| **Integration** | `GetAllRestaurants` and `GetRestaurantDetails` exist in `public.controller.js` with no route bindings; no restaurant browse/menu UI exists for customers. | **High** |
| **Integration** | `contact.jsx` has no `onSubmit` handler; `ForgotPasswordModal` and `PasswordChangeModal` call unimplemented server endpoints; `AdminSettings`/`RiderSettings` call non-existent endpoints and read `user.photo.url` on a String field. | **Medium** |
| **Navigation / Build** | `Header.jsx` links to `/dashboard/overview` and `Footer.jsx` links to `/contact-us` (both undeclared); case-mismatched imports (`./pages/Intro`, `./menuItems/ConfirmModal`) will break on Linux. | **Medium** |
| **Functionality** | No order placement/cart/payment/tracking controllers or routes; no mood/ambience tagging or recommendation ranking algorithm. | **Medium** |

*Table 9.2: Summary of Current Codebase Limitations and Severity.*

---

## 9.5 Future Scope

To evolve **Cravings** from its current Minor Project-I foundation into a production-ready **Restaurant Recommendation & Food Delivery Platform** (Minor Project-II roadmap):

1. **Resolve Wiring, Imports & Path Mismatches:**
   - Standardize file/import casing (`intro.jsx`, `menuitems/`), fix `Header.jsx` role-based dashboard links and `Footer.jsx` `/contact` link, and route all client requests through `ApiConfig.js` using `import.meta.env.VITE_API_URL`.
   - Fix imports in `restaurant.route.js`, use `upload.fields([{ name: "coverImage", maxCount: 1 }, { name: "restaurantImage", maxCount: 10 }])`, mount `/restaurant` in `index.js`, and bind `GET /restaurants` and `GET /restaurants/:restaurantId` in `public.route.js`.
2. **Harden Authentication, Authorization & Error Handling:**
   - Issue HTTP-only signed JWT cookies via `jsonwebtoken` and `cookie-parser`, strip `password` from all auth responses, implement real token verification + role-based authorization in `AuthProtect`, add global Express error middleware, and protect frontend dashboard routes.
3. **Implement Cloudinary Media & Nodemailer OTP Services:**
   - Implement `server/src/utils/image.service.js` using `cloudinary` for cover, gallery, menu item, and user avatar uploads, and wire `/auth/send-otp`, `/auth/verify-otp`, and `/auth/reset-password` using `OTP` model and `nodemailer`.
4. **Build End-to-End Ordering & Rider Dispatch Workflows:**
   - Implement cart state, `Order` creation/status transition APIs (`pending` $\rightarrow$ `delivered`), rider assignment/availability endpoints, and live customer/restaurant/rider dashboard data fetching.
5. **Develop Contextual Recommendation & Mood/Ambience Engine:**
   - Extend `Restaurant` and `Menu` schemas with structured ambience/mood tags (e.g., *Quick Bite*, *Family Dining*, *Late Night*, *Healthy*, *Celebration*), collect interaction/rating signals, implement hybrid content + collaborative/contextual ranking algorithms, and evaluate recommendation relevance quantitatively.
6. **Automated Testing & Deployment:**
   - Add Vitest/React Testing Library tests for client components, Jest/Supertest integration tests for API routes, and deploy frontend (Vercel/Netlify) and backend (Render/Railway + MongoDB Atlas).

---

# CHAPTER 10: CONCLUSION AND REFERENCES

## 10.1 Conclusion

**Cravings** establishes a structured MERN-stack foundation for a multi-role food discovery, restaurant recommendation, and delivery platform. By separating the React 19 / Vite 8 client from the Express 5 / Mongoose 8 REST API, the project provides an engaging visual landing experience (combining GSAP scroll-scrubbed frame animation and Three.js WebGL scenes), working user registration and login with `bcrypt` hashing, role-based client routing, mounted user profile read/update handlers, and eight richly modeled MongoDB schemas (`User`, `Restaurant`, `Menu`, `Order`, `Customer`, `Rider`, `Contact`, and `OTP`).

Equally important, an honest source-level audit identified concrete integration, security, and completeness gaps—including unmounted restaurant routes, missing image utility services, disconnected contact/OTP forms, pass-through auth middleware, and unimplemented order and recommendation workflows. Documenting both verified capabilities and exact gaps provides a transparent academic baseline and a clear engineering roadmap for Minor Project-II.

---

## 10.2 Key Achievements

1. Designed and structured a decoupled full-stack React + Express + MongoDB repository (`client/` and `server/`).
2. Implemented interactive landing visuals using 240 preloaded animation frames (`HeroAnimation.jsx`) and Three.js / React Three Fiber (`HeroCanvas.jsx`, `Tomato.glb`).
3. Built connected account registration (`POST /auth/register`), login (`POST /auth/login`), and profile management (`GET/PUT /dashboard/profile/:id`) with `bcrypt` password hashing and `AuthContext` persistence.
4. Modeled complete domain entities across 8 Mongoose schemas covering users, restaurants, nested menus, multi-state orders, customer address books, rider KYC/vehicles, contact inquiries, and OTPs.
5. Produced a source-traced codebase audit mapping every route, controller, component, and integration gap without fabricating unexecuted test claims.

---

## 10.3 Learning Outcomes

Through designing, building, and auditing **Cravings**, the project team gained practical experience in:
- Structuring modern React 19 + Vite 8 SPAs with React Router DOM 7 nested routes, Context API state management, and Tailwind CSS 4 / DaisyUI 5 theming.
- Integrating WebGL 3D scenes (`@react-three/fiber`, `@react-three/drei`) and scroll-driven HTML5 canvas animations (`gsap/ScrollTrigger`).
- Designing RESTful Express 5 APIs, Mongoose 8 schemas with `ObjectId` references and embedded subdocuments, and `bcrypt` password security.
- Conducting disciplined full-stack verification—recognizing why schema definitions, standalone UI components, controller functions, and mounted reachable routes must be tested independently.

---

## 10.4 References

### Institutional & Project References
1. **RGPV / LNCT Minor Project-I Format:** *Department of CSE-AIDS Minor Project-I Report Guidelines*, Lakshmi Narain College of Technology, Bhopal (M.P.), Session 2026–27.
2. **Cravings Source Repository:** Local workspace source tree (`client/` and `server/`), Department of CSE-AIDS Minor Project-I codebase.

### Academic Literature (Contextual & Food Recommendation Concepts)
3. W. Min, S. Jiang, and R. Jain, *"Food Recommendation: Framework, Existing Solutions, and Challenges,"* IEEE Transactions on Multimedia, vol. 22, no. 10, pp. 2659–2671, 2020. DOI: `10.1109/TMM.2019.2958761`. Available: https://arxiv.org/abs/1905.06269
4. W.-T. Kuo, Y.-L. Kuo, J. Y.-j. Hsu, and R. T.-H. Tsai, *"Contextual Restaurant Recommendation Utilizing Implicit Feedback,"* Proceedings of the 26th Annual Conference of the Japanese Society for Artificial Intelligence (JSAI), 2012. DOI: `10.11517/pjsai.JSAI2012.0_3M2IOS3b6`.

### Official Technical Documentation
5. **React Documentation:** *Learn React*, Meta Open Source. Available: https://react.dev/learn
6. **Vite Documentation:** *Getting Started & Asset Handling*. Available: https://vite.dev/guide/
7. **React Router Documentation:** *React Router v7*. Available: https://reactrouter.com/
8. **Tailwind CSS & DaisyUI Documentation:** Available: https://tailwindcss.com/docs and https://daisyui.com/docs/
9. **Three.js & React Three Fiber Documentation:** Available: https://threejs.org/docs/ and https://r3f.docs.pmnd.rs/
10. **Express.js Documentation:** *Routing & Error Handling in Express 5*. Available: https://expressjs.com/en/guide/routing.html
11. **MongoDB & Mongoose Documentation:** *Data Modeling & Schemas*. Available: https://www.mongodb.com/docs/manual/data-modeling/ and https://mongoosejs.com/docs/guide.html

---

## PRE-SUBMISSION CHECKLIST FOR YOUR TEAM

Before printing, binding, and submitting your final Minor Project-I report to the Department of CSE-AIDS (LNCT Bhopal), complete these exact items:

1. **Insert Institutional Logos & Campus Photo:** If converting this Markdown to `.docx` / PDF using the LNCT template (`Cravings_Minor_Project_I_Report.pdf`), add the RGPV emblem, LNCT emblem, and LNCT campus photograph on the Title Page and Certificate.
2. **Verify Local Build & Capture Screenshots:**
   - Install packages if not already present (`npm install` in `server/` and `client/`), start MongoDB, and launch both `server` (`npm run dev`) and `client` (`npm run dev`).
   - Capture genuine screenshots from the running app (no exposed `.env` files, API keys, or real personal passwords) and replace all `[INSERT VERIFIED SCREENSHOT: ...]` blocks (`Fig. 7.1` through `Fig. 7.8`).
3. **Execute Test Cases & Update Chapter 9:**
   - Run `npm run lint` and `npm run build` in `client/`.
   - Execute `TC-01` through `TC-16` using the browser + Postman/`curl`, then update the **Current Status** column in `Table 9.1` with actual observed results and timestamps.
4. **Decide on Quick Code Fixes vs. As-Is Documentation:**
   - *Option A (Recommended before Viva):* Fix the high-visibility bugs (add `onSubmit` in `contact.jsx` calling `POST /contact-us`, fix `Header.jsx` dashboard link and `Footer.jsx` `/contact` link, strip `password` in `auth.controller.js`, add global error handler in `index.js`, and fix `Intro`/`menuItems` casing). Then update the corresponding status rows in Chapters 4, 5, 7, and 9.
   - *Option B (Audit As-Is):* Keep the report exactly as documented here, which honestly explains every discrepancy between defined files and wired routes.
5. **Fill Hardware Table (`Table 6.2`):** Record the exact CPU, RAM, OS, Node.js version (`node -v`), browser version, and MongoDB setup used during your demonstration.
6. **Refresh TOC, List of Figures, List of Tables & Page Numbers:** After exporting to `.docx`/PDF, update Word's automatic table fields (`F9`) so all page numbers match final pagination.
