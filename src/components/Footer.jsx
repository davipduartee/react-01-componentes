function Footer({ texto }) {
  const ano = new Date().getFullYear()
  return (
    <footer className="footer">
      <p>© {ano} {texto}</p>
    </footer>
  )
}

export default Footer
