// src/components/WhatsAppButton.jsx
import React from "react";
import { usePhoneNumber } from "../hooks/usePhoneNumber";
 
const WhatsAppButton = ({
  message = "Hi, I'm interested in getting a quote.",
  className = "",
}) => {
  const phoneNumber = usePhoneNumber(); // dynamic phone number from hook
 
  const handleClick = () => {
    if (!phoneNumber) return;
    const cleanNumber = phoneNumber.replace(/\D/g, ""); // remove +, -, spaces, etc.
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${cleanNumber}?text=${encodedMessage}`, "_blank");
  };
 
  return (
    <>
      <button
        type="button"
        className={`btn btn-whatsapp w-full ${className}`}
        onClick={handleClick}
      >
        <svg
          className="whatsapp-icon w-5 h-5 flex-shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Connect on WhatsApp
      </button>
 
      <style jsx>{`
        .btn {
          border: none;
          border-radius: 4px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 40px;
        }
 
        .btn:disabled {
          background: #c2c2c2;
          cursor: not-allowed;
          opacity: 0.6;
        }
 
        .btn-whatsapp {
          background: rgba(234, 254, 238, 1);
          color: rgba(19, 175, 47, 1);
          border: 3px solid rgba(19, 175, 47, 1);
        }
 
        .btn-whatsapp:hover {
          background: rgba(19, 175, 47, 1);
          border: 3px solid rgba(19, 175, 47, 1);
          box-shadow: 0px 1px 12px 0px rgba(0, 0, 0, 0.3);
          color: #ffffff;
          transform: translateY(-2px);
        }
 
        .btn-whatsapp:active {
          background: rgba(19, 175, 47, 1);
          border: 3px solid rgba(0, 160, 28, 1);
          box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.5) inset;
        }
      `}</style>
    </>
  );
};
 
export default WhatsAppButton;