# vCard Landing Page with EmDash CMS

A complete, modern landing page for promoting and selling vCard/Linktree alternative services built on WordPress, with Cloudflare EmDash CMS integration.

## Architecture

- **Frontend**: Astro v4 with EmDash CMS integration
- **Backend**: Cloudflare Worker (via `worker.ts`)
- **Database**: Cloudflare D1 (for content and orders)
- **Storage**: Cloudflare R2 (for media)
- **Deployment**: Cloudflare Workers

## Features

- ✅ Hero section with CTA
- ✅ Features showcase
- ✅ Theme examples display (6 themes)
- ✅ Pricing cards
- ✅ Testimonials
- ✅ Order form with validation
- ✅ EmDash CMS integration for content management
- ✅ Responsive design
- ✅ Modern styling with CSS variables

## Pricing Structure

- **Setup Fee**: €35 (one-time, includes WordPress site)
- **First Year**: €3.50/month (hosting)
- **After First Year**: €2.25/month (hosting)
- **Free**: Self-edits (no extra costs for changes)

## Project Structure

```
vcard-landing-emdash/
├── src/
│   ├── components/          # Astro components
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── Features.astro
│   │   ├── Showcase.astro
│   │   ├── Pricing.astro
│   │   ├── Testimonials.astro
│   │   ├── CTA.astro
│   │   └── OrderForm.astro
│   ├── layouts/             # Layouts
│   │   └── Base.astro
│   ├── pages/               # Pages
│   │   └── index.astro
│   ├── styles/              # CSS
│   │   ├── variables.css
│   │   └── global.css
│   ├── utils/               # Utilities
│   └── worker.ts            # Cloudflare Worker entry point
├── functions/
│   └── api/
│       └── submit.ts        # Form submission handler
├── database/
│   └── schema.sql           # D1 database schema
├── seed/
│   └── seed.json            # Initial content for EmDash
├── public/
│   ├── images/
│   └── favicon.ico
├── package.json
├── astro.config.mjs
├── wrangler.jsonc
├── tsconfig.json
└── README.md
```

## Setup Instructions

### 1. Prerequisites

- Node.js v22+ (required for EmDash)
- Cloudflare account
- Cloudflare CLI (`wrangler`)
- npm or yarn

### 2. Clone and Install

```bash
# Clone the repository
git clone https://github.com/BBsSolutions-Hosting-FreemiumApps/vcard-landing.git
cd vcard-landing

# Install dependencies
npm install
```

### 3. Create D1 Databases

You need **two D1 databases**:

1. **vcard-emdash-content** - For EmDash content storage
2. **vcard_orders** - For order form submissions (already exists: `8e2464e3-1c5f-426e-b06b-9f5db0f02f4e`)

Create the content database:

```bash
# Create the content database
wrangler d1 create vcard-emdash-content

# Note the database ID and update wrangler.jsonc
```

### 4. Create R2 Bucket

```bash
wrangler r2 bucket create vcard-emdash-media
```

### 5. Configure wrangler.jsonc

Update the `wrangler.jsonc` file with your actual database IDs:

```json
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "vcard-emdash-content",
      "database_id": "YOUR_CONTENT_DB_ID"
    },
    {
      "binding": "ORDERS_DB",
      "database_name": "vcard_orders",
      "database_id": "8e2464e3-1c5f-426e-b06b-9f5db0f02f4e"
    }
  ],
  "r2_buckets": [
    {
      "binding": "MEDIA",
      "bucket_name": "vcard-emdash-media"
    }
  ]
}
```

### 6. Seed the Database

Import the initial content:

```bash
# First, run the schema for the orders database
wrangler d1 execute vcard_orders --file=./database/schema.sql

# Then seed EmDash content (this happens automatically on first deploy)
```

### 7. Configure Site URL

Update the `EMDASH_SITE_URL` in `wrangler.jsonc`:

```json
{
  "vars": {
    "EMDASH_SITE_URL": "https://your-domain.workers.dev",
    "EMDASH_ENABLE_SIGNUP": "false"
  }
}
```

### 8. Deploy

```bash
# Build and deploy
npm run deploy
```

### 9. Complete Setup

After deployment:

1. Visit your Worker URL (e.g., `https://vcard-landing-emdash.YOUR_ACCOUNT.workers.dev`)
2. Go to `/_emdash/admin/` to complete the EmDash setup
3. The first person to complete setup becomes the administrator
4. Create content models and import the seed data

## Using EmDash CMS

### Access the Admin Panel

Visit: `https://your-domain.workers.dev/_emdash/admin/`

### Content Models

The project includes these content models:

1. **Site Settings** - Global site configuration
2. **Pages** - Page content (including home page)
3. **Pricing** - Pricing card information
4. **Showcase** - Theme examples
5. **Testimonials** - Customer testimonials

### Editing Content

1. Log in to the EmDash admin panel
2. Navigate to the content type you want to edit
3. Create or edit entries
4. Publish changes
5. Changes are live immediately

## Order Form

The order form at the bottom of the page:

- Validates all required fields
- Sanitizes inputs to prevent XSS
- Uses prepared statements to prevent SQL injection
- Writes to the `vcard_orders` D1 database
- Shows success message on submission

### Form Fields

- First Name (required)
- Last Name (required)
- Email (required)
- Phone (optional)
- Company (optional)
- Package Type (required)
- Domain Name (optional)
- Domain Provider (optional)
- Use Existing Domain (radio)
- Message (optional)
- Accept Terms (required)
- Accept Privacy (optional)

## Customization

### Styling

Edit the CSS variables in `src/styles/variables.css` to change colors, fonts, and spacing.

### Content

Edit content through the EmDash admin panel or modify the seed data in `seed/seed.json`.

### Themes

Add more theme examples by:
1. Adding images to `public/images/`
2. Adding entries to the `showcase` collection in EmDash

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `EMDASH_SITE_URL` | Your site's URL | Yes |
| `EMDASH_ENABLE_SIGNUP` | Allow user signup | No |

## Deployment Options

### Cloudflare Workers (Recommended)

This is the default deployment method using `wrangler`.

### Cloudflare Pages

To deploy to Pages instead:

1. Change `output` in `astro.config.mjs` to `"static"`
2. Update the adapter configuration
3. Use `wrangler.toml` instead of `wrangler.jsonc`
4. Note: EmDash requires Worker bindings, so this may not work fully

## Troubleshooting

### Error: Database not found

Make sure you've created both D1 databases and updated the IDs in `wrangler.jsonc`.

### Error: Binding not found

Check that all bindings (DB, ORDERS_DB, MEDIA) are correctly configured in `wrangler.jsonc`.

### EmDash admin not loading

Ensure you've completed the setup at `/_emdash/admin/` after the first deployment.

### Form submissions not working

Verify that:
1. The ORDERS_DB binding is correct
2. The orders table exists (run the schema)
3. The API endpoint is accessible at `/api/submit`

## License

MIT License - Feel free to use and modify this project for your own purposes.

## Support

For questions or issues, please refer to:
- [EmDash Documentation](https://developers.cloudflare.com/workers/framework-guides/web-apps/emdash/)
- [Astro Documentation](https://docs.astro.build/)
- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
