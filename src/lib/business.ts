// The business's legal name and contact details, shown on the Contact page and in the
// site footer. Change them here and both places update.
export const BUSINESS_NAME = "Herbs Search, LLC";

// General enquiries, privacy requests and replies to our emails.
export const BUSINESS_EMAIL = "support@herbssearch.com";

// 67HERBS on a phone keypad is 674-3727.
export const BUSINESS_PHONE = {
  display: "1-800-674-3727",
  vanity: "1-800-67HERBS",
  tel: "+18006743727",
};

export const BUSINESS_ADDRESS = {
  street: "1601 Willow Lawn Drive",
  suite: "Suite 304",
  city: "Henrico",
  region: "VA",
  postalCode: "23230",
};

export const BUSINESS_ADDRESS_ONE_LINE = `${BUSINESS_ADDRESS.street}, ${BUSINESS_ADDRESS.suite}, ${BUSINESS_ADDRESS.city}, ${BUSINESS_ADDRESS.region} ${BUSINESS_ADDRESS.postalCode}`;

export const BUSINESS_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_ADDRESS_ONE_LINE)}`;
