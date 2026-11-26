# Trinity Calculator (Prototype)

A prototype by [Trinity Tech](https://trinity-tech.vercel.app) that explains **why businesses add calculator tools to their websites** and shows **6 working calculators**.

## Home page

- What calculator tools are, with an example of a visitor checking their EMI and leaving their number
- Why businesses add them: found on Google, visitors come back, turn into enquiries, shared on WhatsApp
- Cards for each calculator and who uses it
- What every calculator includes

## The 6 calculators

| Calculator | Used by | Extras |
|---|---|---|
| EMI / Loan | Loan agents, banks, car dealers, builders | Principal vs interest chart, year-by-year schedule |
| BMI | Gyms, dietitians, clinics | cm or feet + inches, BMI scale, healthy weight range |
| GST | CA firms, shops, freelancers | Add or remove GST, 5 / 18 / 40% or custom, CGST + SGST or IGST |
| SIP | Mutual fund distributors, advisors | Year-by-year growth chart |
| Age | Schools, coaching, passport agents | Age on any date, next birthday |
| Discount & percentage | Shops, e-commerce, students | Stacked discounts, % of, % change |

Every calculator page has results that update as you type, input checks, the formula explained, copy and WhatsApp share, and a sample "get a callback" box showing how a business collects enquiries (saved only in the browser).

The maths lives in `src/math.ts`. Sample businesses are made up.

## Run locally

```
npm install
npm run dev
```

Opens on http://127.0.0.1:3500.

## Deploy on Vercel

Import this repository as a new Vercel project (framework: Vite). Build command `npm run build`, output folder `dist`. No environment variables needed.
