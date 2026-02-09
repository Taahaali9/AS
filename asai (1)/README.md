
# ASai - AI Super Prompt Generator

ASai is a professional, single-page web application designed to transform simple user ideas into complex, high-performance prompts for generative AI models. It uses a multi-step "alchemy" process to refine, critique, and enhance a user's vision, resulting in a detailed and optimized prompt ready for use.

## ✨ Core Features

- **Multi-Step Prompt Alchemy:** A unique relay system that progressively builds a super prompt through stages like Architect, Critic, and Master.
- **Multiple Output Types:** Tailor prompts for different modalities, including Images, PDFs, and Scripts.
- **Tiered User Plans:** Free trial, Pro, and Plus (Master) tiers with different features and usage limits, managed via local storage.
- **Advanced Controls:** Pro and Plus users can access features like aspect ratio control, negative prompts, and creativity sliders.
- **Interactive Questioning:** The AI asks clarifying questions to better understand the user's vision before finalizing the prompt.
- **Prompt Library:** Users can save their favorite generated prompts for later use.
- **Stripe Integration Ready:** Pre-configured to easily add Stripe Payment Links for subscriptions.
- **Sleek, Modern UI:** Built with React and Tailwind CSS, featuring smooth animations with Framer Motion for a premium user experience.

## 🚀 Getting Started & Deployment

This project is built as a modern, single-page application without a traditional build step, using ES Modules and an `importmap`.

### Deployment with Vercel

The easiest way to deploy this application is with Vercel.

1.  **Fork/Clone this repository.**
2.  **Create a new project on Vercel** and import your repository from GitHub.
3.  **Configure Environment Variables:** Before deploying, you MUST add your Google Gemini API Key.
    - Go to your Vercel project's **Settings > Environment Variables**.
    - Create a new variable:
        - **Name:** `API_KEY`
        - **Value:** `YOUR_GEMINI_API_KEY_HERE`
4.  **Deploy!** Vercel will handle the rest.

### Setting up Payments

To enable paid plans, you need to create payment links in Stripe:

1.  Log in to your **Stripe Dashboard**.
2.  Go to **Products** and create two products: "PRO VESSEL" ($7/mo) and "MASTER VESSEL" ($15/mo).
3.  For each product, create a **Payment Link**.
4.  In the payment link settings, add a **confirmation message** and set the **Redirect URL** after payment. For example:
    - For the Pro plan, redirect to: `https://your-domain.com/?status=success&plan=pro`
5.  Open `constants.ts` and paste your generated links into `STRIPE_PRO_LINK` and `STRIPE_PLUS_LINK`.
6.  Redeploy your application on Vercel.
