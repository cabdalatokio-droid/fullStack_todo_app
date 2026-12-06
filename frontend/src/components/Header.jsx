const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border/60 backdrop-blur-sm backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-6 py-3.5">
        {/* Image part + Diwan brand part */}
        <div className="flex items-center gap-3">
          <img
            src="/images/Diiwaan Teal Leaf Logo.png"
            alt="Diiwaan logo"
            className="h-10 w-10 rounded-xl object-cover drop-shadow-sm"
          />
          {/* <span className="font-heading text-xl font-bold tracking-tight text-brand">
            Diiwaan
          </span> */}
        </div>

      </div>
    </header>
  )
}

export default Header
