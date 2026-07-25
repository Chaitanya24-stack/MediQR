function Footer() {
  return (
    <footer
      className="bg-dark text-white text-center py-3 mt-auto"
      style={{
        width: "100%",
      }}
    >
      <small>
        © {new Date().getFullYear()} MediQR - Health in a Scan |
        Developed using React, Node.js, Express & MongoDB
      </small>
    </footer>
  );
}

export default Footer;