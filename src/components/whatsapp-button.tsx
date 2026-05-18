export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919833717707"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed z-[999] flex items-center justify-center"
      style={{
        bottom: "20px",
        right: "20px",
        width: "56px",
        height: "56px",
        backgroundColor: "#25D366",
        borderRadius: "50%",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.1)";
        e.currentTarget.style.boxShadow = "0 6px 20px rgba(37, 211, 102, 0.5)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.25)";
      }}
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="28" height="28" fill="white">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.926 15.926 0 0016.004 32C24.826 32 32 24.826 32 16.004 32 7.176 24.826 0 16.004 0zm9.32 22.616c-.39 1.1-1.932 2.014-3.164 2.282-.844.18-1.944.324-5.652-1.214-4.746-1.968-7.8-6.79-8.034-7.104-.226-.314-1.886-2.512-1.886-4.792s1.194-3.402 1.618-3.868c.39-.43.85-.538 1.134-.538.284 0 .568.002.816.016.262.012.614-.1.962.734.358.856 1.214 2.962 1.32 3.176.106.214.178.466.034.748-.142.284-.214.46-.426.712-.214.25-.45.558-.642.748-.214.214-.436.446-.188.876.25.43 1.11 1.83 2.382 2.966 1.636 1.462 3.016 1.916 3.446 2.128.43.214.682.178.932-.106.25-.284 1.072-1.25 1.358-1.68.284-.43.57-.358.962-.214.392.142 2.496 1.178 2.924 1.392.43.214.714.322.82.5.106.178.106 1.034-.284 2.032z" />
      </svg>
    </a>
  );
}
