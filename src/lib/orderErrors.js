// Messages for orders that can't be sent. Used by the forms, and by /api/order through ?error=<key>.
const EMAIL = "orders@iniziosolutions.com";

export const ORDER_ERRORS = {
  missing: "Some details were missing. Please fill in every field and upload your design.",
  type: `We couldn’t accept that file type. Please upload a JPG, PNG, WEBP or PDF, or email other files to ${EMAIL}.`,
  size: `That file is too large. The limit is 5 MB. Please send larger files to ${EMAIL}.`,
  failed: `Your order wasn’t sent because of a problem on our side. Please try again, or email ${EMAIL}.`,
};
