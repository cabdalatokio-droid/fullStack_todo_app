const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border/60 backdrop-blur-sm backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-6 py-3.5">
        {/* Image part + Diwan brand part */}
        <div className="flex items-center gap-3">
          <img
            src="/images/Diiwaan Teal Leaf Logo.png"
            alt="Diiwaan logo"
            className="h-16 w-auto max-w-[240px] object-contain drop-shadow-sm"
          />
       
        </div>

      </div>
    </header>
  )
}

export default Header
