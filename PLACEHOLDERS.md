# Unconfirmed & Optional Fields

All verified business facts provided for PSR Equipment are now filled in on [About.tsx](file:///c:/Users/priya/psr/src/pages/About.tsx). No bracketed `[PLACEHOLDER]` text remains on `/about`.

Optional items currently omitted (add only once confirmed):

1. **Social Profile URLs (`Organization` JSON-LD `sameAs`)**: No official social media URLs were provided, so `sameAs` is omitted from JSON-LD on `/about`.
2. **Certifications**: None provided; left out across page copy and structured data.
3. **Business Operating Hours**: Omitted in [site.ts](file:///c:/Users/priya/psr/src/config/site.ts) until confirmed.
4. **Sitewide Contact Email Consistency**: On `/about`, `info@psrequipment.com` is used as specified. Note that [site.ts](file:///c:/Users/priya/psr/src/config/site.ts) still uses `psrequipments@gmail.com` for Footer and Contact pages; confirm if you would like `site.ts` updated to `info@psrequipment.com` as well.
5. **Stats Strip Figures ([StatsStrip.tsx](file:///c:/Users/priya/psr/src/components/StatsStrip.tsx))**: Displays `20+` Years of Experience, `150+` Kitchens Installed, `100+` Happy Clients, and `Pan India` Delivery as configured.
