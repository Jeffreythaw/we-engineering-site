/**
 * Verified company facts for the public site (live we-engineering.net, 16 Dec 2026).
 * Never change phone, address, or UEN without matching live verified values.
 */
export const COMPANY = {
  legalName: "WE Engineering Pte Ltd",
  uen: "202447757M",
  phoneDisplay: "+65 8366 8738",
  phoneTel: "+6583668738",
  // Company email is not published on the live site footer — omit rather than invent.
  email: null,
  address: {
    line1: "WCEGA Tower, 21 Bukit Batok Crescent #29-81",
    city: "Singapore",
    postalCode: "658065",
    country: "SG",
  },
  addressDisplay:
    "WCEGA Tower, 21 Bukit Batok Crescent #29-81, Singapore 658065",
  hoursDisplay: "Mon–Fri 9:00 AM–6:00 PM",
  siteUrl: "https://we-engineering.net",
  bcaDirectoryUrl:
    "https://www.bca.gov.sg/eBACS/BCA_DIRECTORY/Company/CompanyDetails?uenNo=202447757M",
  // Verified against the BCA directory for UEN 202447757M (expiry 1 May 2028).
  bcaWorkheads: [
    {
      code: "ME01",
      grade: "L1",
      description: "Air-Conditioning, Refrigeration & Ventilation Works",
      expiry: "2028-05-01",
      expiryDisplay: "1 May 2028",
    },
    {
      code: "CR06",
      grade: "L1",
      description: "Interior Decoration & Finishing Works",
      expiry: "2028-05-01",
      expiryDisplay: "1 May 2028",
    },
    {
      code: "ME05",
      grade: "L1",
      description: "Electrical Engineering",
      expiry: "2028-05-01",
      expiryDisplay: "1 May 2028",
    },
  ],
  // bizSAFE level unknown — omit rather than guess.
};

export const mapsSearchUrl =
  "https://www.google.com/maps/search/?api=1&query=WCEGA%20Tower%2C%2021%20Bukit%20Batok%20Crescent%20%2329-81%2C%20Singapore%20658065";
