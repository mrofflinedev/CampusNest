export const toWhatsApp = (phone) => {
  if (!phone) return "";
  let p = phone.replace(/\s+/g, "").replace("+", "");
  if (p.startsWith("0")) p = "254" + p.slice(1);
  return p;
};
export const waLink = (house) => `https://wa.me/${toWhatsApp(house.phone)}?text=${encodeURIComponent(`Hi, I saw your house on CampusNest - ${house.title} in ${house.location} for KSh ${house.rent}. Is it still available?`)}`;