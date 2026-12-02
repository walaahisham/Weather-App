const Footer = () => (
  <footer className="mt-12 border-t border-line/80">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-7 text-center text-xs text-muted sm:flex-row sm:px-6 sm:text-left">
      <p>
        © {new Date().getFullYear()} Weatherly. Developed by Walaa Hisham.
      </p>
      
      <p>
        Weather data by{" "}
        <a href="https://open-meteo.com/" target="_blank"rel="noreferrer"className="font-semibold text-accent transition hover:underline">
          Open-Meteo
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;