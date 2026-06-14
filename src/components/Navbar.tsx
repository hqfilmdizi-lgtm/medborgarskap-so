import { Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import { Menu, X, Shield } from "lucide-react";

export function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-background/95 backdrop-blur border-b border-border">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 font-bold text-primary text-lg tracking-tight">
          <img
            src="/logo-mark.png"
            alt="MedborgarskapTR Logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-cover drop-shadow-sm"
          />
          <span>MedborgarskapTR</span>
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-sm">
          <Link to="/nasil-calisir" className="hover:text-primary text-foreground/70">Nasıl Çalışır</Link>
          <Link to="/paketler" className="hover:text-primary text-foreground/70">Paketler</Link>
          <Link to="/sss" className="hover:text-primary text-foreground/70">SSS</Link>
          <Link to="/ucretsiz-dene" className="hover:text-primary text-foreground/70">Ücretsiz Dene</Link>
          {user ? (
            <>
              <Link to="/panel" className="hover:text-primary text-foreground/70">Panel</Link>
              {isAdmin && (
                <Link to="/admin" className="hover:text-primary text-gold font-semibold inline-flex items-center gap-1">
                  <Shield size={14} /> Admin
                </Link>
              )}
              <button onClick={logout} className="text-foreground/70 hover:text-primary">Çıkış</button>
            </>
          ) : (
            <>
              <Link to="/giris" className="hover:text-primary text-foreground/70">Giriş</Link>
              <Link to="/kayit" className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90">Kayıt Ol</Link>
            </>
          )}
        </nav>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menü">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="flex flex-col px-4 py-3 gap-3 text-sm">
            <Link to="/nasil-calisir" onClick={() => setOpen(false)}>Nasıl Çalışır</Link>
            <Link to="/paketler" onClick={() => setOpen(false)}>Paketler</Link>
            <Link to="/sss" onClick={() => setOpen(false)}>SSS</Link>
            <Link to="/ucretsiz-dene" onClick={() => setOpen(false)}>Ücretsiz Dene</Link>
            {user ? (
              <>
                <Link to="/panel" onClick={() => setOpen(false)}>Panel</Link>
                {isAdmin && (
                  <Link to="/admin" onClick={() => setOpen(false)} className="text-gold font-semibold">Admin</Link>
                )}
                <Link to="/profil" onClick={() => setOpen(false)}>Profil</Link>
                <button onClick={() => { logout(); setOpen(false); }} className="text-left">Çıkış</button>
              </>
            ) : (
              <>
                <Link to="/giris" onClick={() => setOpen(false)}>Giriş</Link>
                <Link to="/kayit" onClick={() => setOpen(false)} className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-center">Kayıt Ol</Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
