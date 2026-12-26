# PublikaQR — Product Overview

## 1. Product Description

PublikaQR is an open-source full-stack web application designed to simplify the creation, customization, management, and publication of digital content through QR codes and shareable links.

The platform enables individuals, entrepreneurs, and businesses to create digital product catalogs, restaurant menus, business cards, and, in future releases, personal and pet identification profiles using a customizable visual editor.

Registered users can manage their own projects, personalize their appearance, incorporate icons from external APIs, preview changes in real time, and control the publication status of their content.

Published projects can be accessed through a public URL or QR code without requiring visitors to create an account. Editing and management permissions remain restricted to the project owner.

## 2. Problem Statement

Small businesses, independent professionals, and entrepreneurs often lack the technical knowledge, resources, or budget required to create and maintain their own digital catalogs and websites.

Traditional printed catalogs, menus, and business cards can become outdated whenever prices, products, or contact information change, resulting in additional printing costs and unnecessary waste.

PublikaQR aims to address these challenges by providing an accessible, customizable, and centralized platform for creating digital content that can be updated without replacing its associated QR code.

## 3. Product Vision

To become an accessible, open-source digital publishing platform that connects physical products, businesses, and individuals with customizable digital experiences through QR technology.

## 4. Mission

Empower businesses and individuals to create, manage, and share digital content without requiring advanced technical knowledge or proprietary software.

## 5. General Objective

Develop a functional, scalable, responsive, and open-source full-stack application that enables users to create, customize, publish, and share digital content through QR codes and public URLs.

## 6. Specific Objectives

### Functional Objectives

- Provide an intuitive interface for creating and customizing digital catalogs and menus.
- Allow users to manage products, categories, prices, descriptions, and images.
- Implement a visual editor with real-time previews.
- Integrate an external API to retrieve and display customizable visual resources.
- Enable QR code generation and download.
- Allow registered users to securely manage their own projects.
- Implement publishing and unpublishing functionality.
- Provide public read-only access to published content.
- Maintain stable public URLs when published content is updated.

### Technical Objectives

- Develop a responsive frontend using React, Vite, and TypeScript.
- Implement reusable, modular, and maintainable components.
- Integrate the Iconify API for icon search and selection.
- Develop a custom REST API using Node.js, Express, and TypeScript.
- Implement persistent data storage using MongoDB.
- Implement secure authentication and ownership-based authorization.
- Validate user inputs and handle application errors appropriately.
- Follow accessibility and responsive design best practices.
- Maintain clear technical documentation and an organized Git workflow.
- Establish automated testing and continuous integration as the project evolves.

### Business Objectives

- Reduce the technical barriers to digital publishing.
- Reduce dependency on printed catalogs, menus, and business cards.
- Provide a flexible and customizable solution for small businesses.
- Establish a foundation for future integration with physical QR products, laser engraving, and NFC technology.
- Enable future commercial opportunities while maintaining an open-source codebase.

## 7. Target Audience

- Small and medium-sized businesses.
- Restaurants, cafés, and food vendors.
- Independent professionals and freelancers.
- Entrepreneurs and local market vendors.
- Artisans and personalized product businesses.
- Individuals who need to share digital contact information.
- Pet owners and users of emergency identification products in future releases.

## 8. Value Proposition

PublikaQR provides a centralized and customizable solution for creating digital content connected to physical products through QR codes.

Unlike static printed materials, published content can be updated while maintaining the same public URL and QR code.

Its open-source approach promotes transparency, extensibility, and independence from proprietary platforms.

## 9. Core Product Principles

- **Accessibility:** Content creation should not require programming knowledge.
- **Privacy:** Private projects must remain accessible only to their owners.
- **Simplicity:** The creation and publication process should be intuitive.
- **Customization:** Users should have control over the appearance and content of their projects.
- **Maintainability:** The application should use modular and reusable components.
- **Open Source:** The source code should be publicly available under an open-source license.
- **Scalability:** The architecture should support additional project types and future integrations.

## 10. Project Success Criteria

The initial project will be considered successful when:

- Users can create and customize digital catalogs and menus.
- External API data is successfully retrieved and displayed.
- The application provides real-time content previews.
- Users can generate and download functional QR codes.
- Registered users can securely manage their own projects.
- Published catalogs can be accessed through public URLs in read-only mode.
- Unauthorized users cannot modify or delete projects belonging to other users.
- The application works across desktop, tablet, and mobile devices.
- The application satisfies the applicable TripleTen project requirements.
- The source code and documentation are publicly available on GitHub.
