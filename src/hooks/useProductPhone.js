// src/hooks/useProductPhone.js

import { CATEGORY_PHONE_MAP, PHONE_LOOKUP_PRIORITY } from "../config/categoryPhoneMap";

export const useProductPhone = (product) => {
  // Main function to get contact info
  const getContactInfo = () => {
    // Agar product nahi hai to default return karo
    if (!product || !product.attributes) {
      return CATEGORY_PHONE_MAP.DEFAULT;
    }

    // Priority order mein iterate karo
    for (const attributeKey of PHONE_LOOKUP_PRIORITY) {
      const attributeValue = product.attributes[attributeKey];

      // Agar array hai (WooCommerce API returns arrays)
      if (Array.isArray(attributeValue) && attributeValue.length > 0) {
        const contactInfo = CATEGORY_PHONE_MAP[attributeValue[0]];
        if (contactInfo) {
          return contactInfo;
        }
      }
      // Agar string hai
      else if (typeof attributeValue === "string") {
        const contactInfo = CATEGORY_PHONE_MAP[attributeValue];
        if (contactInfo) {
          return contactInfo;
        }
      }
    }

    // Kuch match nahi hua to default return karo
    return CATEGORY_PHONE_MAP.DEFAULT;
  };

  const info = getContactInfo();

  // WhatsApp URL generate karo
  const getWhatsAppLink = (customMessage = "") => {
    const phoneClean = info.whatsapp.replace(/[^\d+]/g, "");
    const defaultMessage = `Hi! I'm interested in this ${product?.name || "product"}. Can you provide more details?`;
    const encodedMessage = encodeURIComponent(customMessage || defaultMessage);
    return `https://wa.me/${phoneClean}?text=${encodedMessage}`;
  };

  // Phone call link generate karo
  const getPhoneLink = () => {
    return `tel:${info.phone.replace(/[^\d+]/g, "")}`;
  };

  return {
    phone: info.phone,
    whatsapp: info.whatsapp,
    getWhatsAppLink,
    getPhoneLink,
    getDebugInfo: () => ({
      phone: info.phone,
      whatsapp: info.whatsapp,
      detectedFrom: product?.attributes,
    })
  };
};