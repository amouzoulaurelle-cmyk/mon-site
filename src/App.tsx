import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

type MenuItem = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  popular?: boolean;
};

type CartLine = MenuItem & { quantity: number };

type Track = {
  id: number;
  name: string;
  mood: string;
  source: string;
};

type ReservationDetails = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  area: string;
  note: string;
};

type SiteConfig = {
  brandName: string;
  subtitle: string;
  heroText: string;
  logo: string;
  heroImage: string;
  aboutImage: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
  mapsUrl: string;
  whatsappNumber: string;
  primaryColor: string;
};

const CONFIG_STORAGE_KEY = "magnificat-tao-site-config";
const MENU_STORAGE_KEY = "magnificat-tao-menu-items";
const MUSIC_STORAGE_KEY = "magnificat-tao-music-tracks";
const CATEGORY_STORAGE_KEY = "magnificat-tao-categories";

const defaultCategories = ["Plats", "Boissons", "Desserts"];

const defaultSiteConfig: SiteConfig = {
  brandName: "Magnificat-Tao",
  subtitle: "Resto Bar lavage",
  heroText: "Parcourez le menu, ajoutez vos plats au panier et envoyez votre commande directement par WhatsApp.",
  logo: "/logo.svg",
  heroImage: "/images/magnificat-tao-hero.jpg",
  aboutImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
  phone: "+225 00 00 00 00 00",
  email: "contact@magnificat-tao.com",
  address: "Votre adresse, quartier, ville",
  hours: "Ouvert tous les jours de 10h a 23h",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Magnificat-Tao%20Resto%20Bar%20lavage",
  whatsappNumber: "",
  primaryColor: "#ff7900",
};

const defaultMenu: MenuItem[] = [
  {
    id: 1,
    name: "Poulet braise Magnificat",
    category: "Plats",
    description: "Marinade maison, attieke ou frites, sauce pimentee au choix.",
    price: 4500,
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80",
    popular: true,
  },
  {
    id: 2,
    name: "Poisson capitaine grille",
    category: "Plats",
    description: "Poisson entier, oignons confits, citron vert et accompagnement.",
    price: 6500,
    image: "https://images.unsplash.com/photo-1535400255456-984241443b29?auto=format&fit=crop&w=900&q=80",
    popular: true,
  },
  {
    id: 3,
    name: "Brochettes boeuf Tao",
    category: "Plats",
    description: "Trois brochettes juteuses, alloco, crudites et sauce verte.",
    price: 3800,
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Riz au gras complet",
    category: "Plats",
    description: "Riz parfume, legumes mijotes et morceau de poulet tendre.",
    price: 3200,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Attieke poisson frit",
    category: "Plats",
    description: "Attieke frais, poisson croustillant, tomate, oignon et piment.",
    price: 4200,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Burger resto bar",
    category: "Plats",
    description: "Steak, fromage, salade croquante, sauce maison et frites.",
    price: 3500,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    name: "Cocktail hibiscus frais",
    category: "Boissons",
    description: "Bissap maison, menthe, citron et glace pilee.",
    price: 1500,
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    name: "Jus ananas gingembre",
    category: "Boissons",
    description: "Ananas presse, gingembre doux et touche de citron.",
    price: 1800,
    image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    name: "Fondant chocolat maison",
    category: "Desserts",
    description: "Gateau fondant, sauce chocolat et touche de creme.",
    price: 2200,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
    popular: true,
  },
  {
    id: 10,
    name: "Salade de fruits frais",
    category: "Desserts",
    description: "Fruits de saison, citron vert et sirop leger maison.",
    price: 1800,
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 11,
    name: "Crepe caramel banane",
    category: "Desserts",
    description: "Crepe moelleuse, banane doree et caramel doux.",
    price: 2500,
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=900&q=80",
  },
];

const defaultTracks: Track[] = [
  {
    id: 1,
    name: "Lounge doux",
    mood: "Calme pour diner",
    source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    name: "Jazz resto",
    mood: "Ambiance bar",
    source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    name: "Soiree relax",
    mood: "Accueil client",
    source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(price) + " FCFA";

function readStoredValue<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const stored = window.localStorage.getItem(key);
    return stored ? ({ ...fallback, ...JSON.parse(stored) } as T) : fallback;
  } catch {
    return fallback;
  }
}

function readStoredMenu() {
  if (typeof window === "undefined") return defaultMenu;

  try {
    const stored = window.localStorage.getItem(MENU_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as MenuItem[]) : defaultMenu;
  } catch {
    return defaultMenu;
  }
}

function readStoredTracks() {
  if (typeof window === "undefined") return defaultTracks;

  try {
    const stored = window.localStorage.getItem(MUSIC_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Track[]) : defaultTracks;
  } catch {
    return defaultTracks;
  }
}

function readStoredCategories() {
  if (typeof window === "undefined") return defaultCategories;

  try {
    const stored = window.localStorage.getItem(CATEGORY_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as string[]) : defaultCategories;
  } catch {
    return defaultCategories;
  }
}

function getWhatsAppBase(number: string) {
  const cleanedNumber = number.replace(/\D/g, "");
  return cleanedNumber ? `https://wa.me/${cleanedNumber}` : "https://wa.me/";
}

function createWhatsAppLink(cart: CartLine[], total: number, site: SiteConfig) {
  const lines = cart.map(
    (item) => `- ${item.quantity} x ${item.name} : ${formatPrice(item.price * item.quantity)}`,
  );
  const message = [
    `Bonjour ${site.brandName}, je souhaite passer cette commande :`,
    ...lines,
    `Total : ${formatPrice(total)}`,
    "Nom :",
    "Adresse ou retrait :",
  ].join("\n");

  return `${getWhatsAppBase(site.whatsappNumber)}?text=${encodeURIComponent(message)}`;
}

function createContactLink(name: string, phone: string, message: string, site: SiteConfig) {
  const text = [
    `Bonjour ${site.brandName}, je souhaite avoir des informations.`,
    name ? `Nom : ${name}` : "Nom :",
    phone ? `Telephone : ${phone}` : "Telephone :",
    message ? `Message : ${message}` : "Message :",
  ].join("\n");

  return `${getWhatsAppBase(site.whatsappNumber)}?text=${encodeURIComponent(text)}`;
}

function createReservationLink(details: ReservationDetails, site: SiteConfig) {
  const text = [
    `Bonjour ${site.brandName}, je souhaite reserver une table.`,
    `Nom : ${details.name || ""}`,
    `Telephone : ${details.phone || ""}`,
    `Date : ${details.date || ""}`,
    `Heure : ${details.time || ""}`,
    `Nombre de personnes : ${details.guests || ""}`,
    `Espace souhaite : ${details.area || ""}`,
    details.note ? `Precision : ${details.note}` : "Precision :",
  ].join("\n");

  return `${getWhatsAppBase(site.whatsappNumber)}?text=${encodeURIComponent(text)}`;
}

export default function App() {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() =>
    readStoredValue(CONFIG_STORAGE_KEY, defaultSiteConfig),
  );
  const [menuItems, setMenuItems] = useState<MenuItem[]>(readStoredMenu);
  const [musicTracks, setMusicTracks] = useState<Track[]>(readStoredTracks);
  const [customCategories, setCustomCategories] = useState<string[]>(readStoredCategories);
  const [newCategory, setNewCategory] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [selectedTrackId, setSelectedTrackId] = useState(() => readStoredTracks()[0]?.id ?? defaultTracks[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [reservation, setReservation] = useState<ReservationDetails>({
    name: "",
    phone: "",
    date: "",
    time: "19:30",
    guests: "2",
    area: "Salle principale",
    note: "",
  });
  const audioRef = useRef<HTMLAudioElement>(null);
  const siteVars = { "--brand": siteConfig.primaryColor } as CSSProperties;
  const inputClass = "rounded-2xl border border-stone-200 px-4 py-3 font-normal outline-none transition focus:border-[var(--brand)]";
  const labelClass = "grid gap-2 text-sm font-bold text-stone-700";

  const availableCategories = useMemo(
    () => Array.from(new Set([...customCategories, ...menuItems.map((item) => item.category)])).filter(Boolean),
    [customCategories, menuItems],
  );

  const categories = useMemo(() => ["Tous", ...availableCategories], [availableCategories]);

  const selectedTrack = useMemo(
    () => musicTracks.find((track) => track.id === selectedTrackId) ?? musicTracks[0] ?? defaultTracks[0],
    [musicTracks, selectedTrackId],
  );

  const visibleMenu = useMemo(() => {
    if (activeCategory === "Tous") return menuItems;
    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, menuItems]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const minReservationDate = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const reservationReady = Boolean(
    reservation.name.trim() && reservation.phone.trim() && reservation.date && reservation.time,
  );

  useEffect(() => {
    window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(siteConfig));
  }, [siteConfig]);

  useEffect(() => {
    window.localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    window.localStorage.setItem(MUSIC_STORAGE_KEY, JSON.stringify(musicTracks));
  }, [musicTracks]);

  useEffect(() => {
    window.localStorage.setItem(CATEGORY_STORAGE_KEY, JSON.stringify(customCategories));
  }, [customCategories]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35;
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }
  }, [selectedTrack, isPlaying]);

  function addToCart(item: MenuItem) {
    setCart((current) => {
      const existing = current.find((line) => line.id === item.id);
      if (existing) {
        return current.map((line) =>
          line.id === item.id ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }
      return [...current, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  }

  function updateQuantity(id: number, delta: number) {
    setCart((current) =>
      current
        .map((line) => (line.id === id ? { ...line, quantity: line.quantity + delta } : line))
        .filter((line) => line.quantity > 0),
    );
  }

  function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  }

  function updateReservation(field: keyof ReservationDetails, value: string) {
    setReservation((current) => ({ ...current, [field]: value }));
  }

  function updateSiteConfig(field: keyof SiteConfig, value: string) {
    setSiteConfig((current) => ({ ...current, [field]: value }));
  }

  function uploadSiteImage(field: "logo" | "heroImage" | "aboutImage", file?: File) {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => updateSiteConfig(field, String(reader.result));
    reader.readAsDataURL(file);
  }

  function uploadMenuImage(id: number, file?: File) {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => updateMenuItem(id, "image", String(reader.result));
    reader.readAsDataURL(file);
  }

  function updateMenuItem(id: number, field: keyof MenuItem, value: string | boolean) {
    setMenuItems((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        if (field === "price") return { ...item, price: Number(value) || 0 };
        if (field === "popular") return { ...item, popular: Boolean(value) };
        return { ...item, [field]: String(value) };
      }),
    );
  }

  function addMenuItem() {
    setMenuItems((current) => [
      ...current,
      {
        id: Date.now(),
        name: "Nouveau plat",
        category: availableCategories[0] ?? "Plats",
        description: "Description du plat a personnaliser.",
        price: 2500,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
      },
    ]);
    setActiveCategory("Tous");
  }

  function removeMenuItem(id: number) {
    setMenuItems((current) => current.filter((item) => item.id !== id));
    setCart((current) => current.filter((item) => item.id !== id));
  }

  function addCategory() {
    const category = newCategory.trim();
    if (!category || availableCategories.includes(category)) return;

    setCustomCategories((current) => [...current, category]);
    setNewCategory("");
  }

  function removeCategory(category: string) {
    setCustomCategories((current) => current.filter((item) => item !== category));
    if (activeCategory === category) setActiveCategory("Tous");
  }

  function updateTrack(id: number, field: keyof Track, value: string) {
    setMusicTracks((current) =>
      current.map((track) => (track.id === id ? { ...track, [field]: field === "id" ? Number(value) : value } : track)),
    );
  }

  function removeTrack(id: number) {
    setMusicTracks((current) => {
      if (current.length <= 1) return current;
      const nextTracks = current.filter((track) => track.id !== id);
      if (selectedTrackId === id) setSelectedTrackId(nextTracks[0].id);
      return nextTracks;
    });
  }

  function addTracksFromFiles(files?: FileList | null) {
    if (!files?.length) return;

    Array.from(files).forEach((file, index) => {
      const nextId = Date.now() + index;
      const reader = new FileReader();

      reader.onload = () => {
        setMusicTracks((current) => [
          ...current,
          {
            id: nextId,
            name: file.name.replace(/\.[^/.]+$/, "") || "Musique importee",
            mood: "Ambiance restaurant",
            source: String(reader.result),
          },
        ]);
        setSelectedTrackId(nextId);
      };

      reader.readAsDataURL(file);
    });
  }

  function uploadTrackAudio(id: number, file?: File) {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => updateTrack(id, "source", String(reader.result));
    reader.readAsDataURL(file);
  }

  function resetSiteContent() {
    setSiteConfig(defaultSiteConfig);
    setMenuItems(defaultMenu);
    setMusicTracks(defaultTracks);
    setCustomCategories(defaultCategories);
    setNewCategory("");
    setSelectedTrackId(defaultTracks[0].id);
    setActiveCategory("Tous");
    window.localStorage.removeItem(CONFIG_STORAGE_KEY);
    window.localStorage.removeItem(MENU_STORAGE_KEY);
    window.localStorage.removeItem(MUSIC_STORAGE_KEY);
    window.localStorage.removeItem(CATEGORY_STORAGE_KEY);
  }

  return (
    <div className="min-h-screen bg-[#120b08] text-stone-50" style={siteVars}>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#120b08]/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#accueil" className="flex items-center gap-3" aria-label={`Accueil ${siteConfig.brandName}`}>
            <img src={siteConfig.logo} alt={`Logo ${siteConfig.brandName}`} className="h-12 w-12 rounded-full bg-white object-contain p-1" />
            <span className="font-serif text-xl font-semibold tracking-wide text-white">{siteConfig.brandName}</span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-stone-200 lg:flex">
            <a href="#menu" className="transition hover:text-[var(--brand)]">Menu</a>
            <a href="#apropos" className="transition hover:text-[var(--brand)]">A propos</a>
            <a href="#ambiance" className="transition hover:text-[var(--brand)]">Ambiance</a>
            <a href="#reservation" className="transition hover:text-[var(--brand)]">Reservation</a>
            <a href="#contact" className="transition hover:text-[var(--brand)]">Contact</a>
            <a href="#commande" className="transition hover:text-[var(--brand)]">Commande</a>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsConfigOpen(true)}
              className="rounded-full border border-white/20 px-3 py-2 text-xs font-bold text-white transition hover:border-[var(--brand)] hover:text-[var(--brand)] sm:px-4 sm:text-sm"
            >
              <span className="hidden sm:inline">Configurer</span>
              <span className="sm:hidden">Config</span>
            </button>
            <button
              onClick={() => setIsCartOpen(true)}
              className="animate-glow-pulse rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-bold text-black transition hover:bg-white"
            >
              Panier ({itemCount})
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section id="accueil" className="relative isolate flex min-h-screen items-center overflow-hidden">
          <img
            src={siteConfig.heroImage}
            alt="Table chaleureuse de restaurant avec plats servis"
            className="absolute inset-0 -z-20 h-full w-full object-cover animate-hero-zoom"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/70 to-black/20" />
          <div className="mx-auto w-full max-w-7xl px-4 pt-28 sm:px-6 lg:px-8">
            <div className="max-w-3xl animate-rise-in">
              <img src={siteConfig.logo} alt={`${siteConfig.brandName} ${siteConfig.subtitle}`} className="mb-8 h-28 w-28 rounded-full bg-white object-contain p-2 shadow-2xl shadow-black/30" />
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-[var(--brand)]">{siteConfig.subtitle}</p>
              <h1 className="font-serif text-5xl font-black leading-none text-white sm:text-7xl lg:text-8xl">
                {siteConfig.brandName}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-200 sm:text-xl">
                {siteConfig.heroText}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#menu" className="rounded-full bg-[var(--brand)] px-7 py-4 text-center font-bold text-black transition hover:bg-white">
                  Voir le menu
                </a>
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="rounded-full border border-white/50 px-7 py-4 font-bold text-white transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
                >
                  Commander maintenant
                </button>
                <a href="#reservation" className="rounded-full border border-white/50 px-7 py-4 text-center font-bold text-white transition hover:border-[var(--brand)] hover:text-[var(--brand)]">
                  Reserver une table
                </a>
              </div>
              <div className="mt-10 flex flex-col gap-3 text-sm text-stone-300 sm:flex-row sm:gap-8">
                <span>{siteConfig.hours}</span>
                <span>{siteConfig.phone}</span>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="bg-stone-50 px-4 py-20 text-stone-950 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="font-bold uppercase tracking-[0.25em] text-[var(--brand)]">A la carte</p>
              <h2 className="mt-3 font-serif text-4xl font-black sm:text-6xl">Menu du restaurant</h2>
              <p className="mt-4 text-lg text-stone-600">
                Choisissez vos plats, ajustez les quantites dans le panier, puis validez sur WhatsApp.
              </p>
            </div>

            <div className="mt-10 flex gap-3 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-full px-5 py-3 text-sm font-bold transition ${
                    activeCategory === category
                      ? "bg-[#120b08] text-white"
                      : "bg-white text-stone-700 hover:bg-[var(--brand)] hover:text-black"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleMenu.map((item) => (
                <article key={item.id} className="group overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-stone-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-56 overflow-hidden">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    {item.popular ? (
                      <span className="absolute left-4 top-4 rounded-full bg-[var(--brand)] px-3 py-1 text-xs font-black uppercase tracking-wide text-black">
                        Favori
                      </span>
                    ) : null}
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-2xl font-black">{item.name}</h3>
                      <p className="shrink-0 font-black text-[#d56500]">{formatPrice(item.price)}</p>
                    </div>
                    <p className="mt-3 min-h-12 text-sm leading-6 text-stone-600">{item.description}</p>
                    <button
                      onClick={() => addToCart(item)}
                      className="mt-6 w-full rounded-full bg-[#120b08] px-5 py-3 font-bold text-white transition hover:bg-[var(--brand)] hover:text-black"
                    >
                      Ajouter au panier
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="apropos" className="bg-white px-4 py-20 text-stone-950 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div className="overflow-hidden rounded-[2.5rem]">
              <img
                src={siteConfig.aboutImage}
                alt="Salle professionnelle de restaurant"
                className="h-[420px] w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
            <div>
              <p className="font-bold uppercase tracking-[0.25em] text-[var(--brand)]">A propos</p>
              <h2 className="mt-3 font-serif text-4xl font-black sm:text-6xl">Une adresse conviviale et soignee</h2>
              <p className="mt-6 text-lg leading-8 text-stone-600">
                {siteConfig.brandName} reunit restauration, bar et service lavage dans un cadre simple, chaleureux et efficace. Le site met en avant vos plats, facilite la prise de commande et donne aux clients une experience claire avant meme leur arrivee.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                <div>
                  <p className="text-3xl font-black text-[#d56500]">Menu</p>
                  <p className="mt-2 text-sm leading-6 text-stone-600">Plats populaires, boissons fraiches et suggestions a personnaliser.</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-[#d56500]">WhatsApp</p>
                  <p className="mt-2 text-sm leading-6 text-stone-600">Commande rapide avec recapitulatif automatique du panier.</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-[#d56500]">Ambiance</p>
                  <p className="mt-2 text-sm leading-6 text-stone-600">Musique de fond selectable pour renforcer l'identite du restaurant.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="ambiance" className="bg-[#1b100b] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="font-bold uppercase tracking-[0.25em] text-[var(--brand)]">Musique libre de droit</p>
              <h2 className="mt-3 font-serif text-4xl font-black sm:text-6xl">Ambiance de salle</h2>
              <p className="mt-4 text-lg leading-8 text-stone-300">
                Lancez une musique de fond instrumentale et changez de style selon le moment. La lecture demarre seulement apres votre clic, comme le demandent les navigateurs.
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
              <audio ref={audioRef} src={selectedTrack.source} loop preload="none" />
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-[var(--brand)]">En lecture</p>
                  <h3 className="mt-2 text-2xl font-black">{selectedTrack.name}</h3>
                  <p className="text-stone-300">{selectedTrack.mood}</p>
                </div>
                <button
                  onClick={toggleMusic}
                  className="rounded-full bg-[var(--brand)] px-7 py-4 font-bold text-black transition hover:bg-white"
                >
                  {isPlaying ? "Mettre en pause" : "Ecouter"}
                </button>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {musicTracks.map((track) => (
                  <button
                    key={track.id}
                    onClick={() => setSelectedTrackId(track.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      selectedTrack.id === track.id
                        ? "border-[var(--brand)] bg-[var(--brand)] text-black"
                        : "border-white/10 bg-black/20 text-white hover:border-[var(--brand)]"
                    }`}
                  >
                    <span className="block font-black">{track.name}</span>
                    <span className="mt-1 block text-sm opacity-75">{track.mood}</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xs text-stone-400">
                Sources audio externes libres de droit SoundHelix. Vous pouvez remplacer les liens par vos propres fichiers MP3 dans public/audio.
              </p>
            </div>
          </div>
        </section>

        <section id="reservation" className="bg-[#120b08] px-4 py-20 text-white sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="font-bold uppercase tracking-[0.25em] text-[var(--brand)]">Reservation</p>
              <h2 className="mt-3 font-serif text-4xl font-black sm:text-6xl">Reserver votre table</h2>
              <p className="mt-5 text-lg leading-8 text-stone-300">
                Envoyez une demande de reservation claire par WhatsApp avec la date, l'heure, le nombre de personnes et vos preferences. L'equipe vous confirme ensuite la disponibilite.
              </p>
              <div className="mt-10 grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
                <div className="border-l-2 border-[var(--brand)] pl-5">
                  <p className="font-black text-white">1. Choisissez</p>
                  <p className="mt-2 text-sm leading-6 text-stone-400">Indiquez la date, l'heure et le nombre de couverts.</p>
                </div>
                <div className="border-l-2 border-[var(--brand)] pl-5">
                  <p className="font-black text-white">2. Envoyez</p>
                  <p className="mt-2 text-sm leading-6 text-stone-400">Le message est prepare automatiquement dans WhatsApp.</p>
                </div>
                <div className="border-l-2 border-[var(--brand)] pl-5">
                  <p className="font-black text-white">3. Confirmez</p>
                  <p className="mt-2 text-sm leading-6 text-stone-400">{siteConfig.brandName} vous repond pour confirmer la table.</p>
                </div>
              </div>
            </div>

            <form className="rounded-[2rem] border border-white/10 bg-white p-6 text-stone-950 shadow-2xl shadow-black/20" onSubmit={(event) => event.preventDefault()}>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.25em] text-[var(--brand)]">Table</p>
                  <h3 className="mt-2 font-serif text-3xl font-black">Demande de reservation</h3>
                </div>
                <p className="text-sm font-bold text-stone-500">Confirmation par WhatsApp</p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-stone-700">
                  Nom complet
                  <input
                    value={reservation.name}
                    onChange={(event) => updateReservation("name", event.target.value)}
                    className="rounded-2xl border border-stone-200 px-4 py-3 font-normal outline-none transition focus:border-[var(--brand)]"
                    placeholder="Votre nom"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold text-stone-700">
                  Telephone
                  <input
                    value={reservation.phone}
                    onChange={(event) => updateReservation("phone", event.target.value)}
                    className="rounded-2xl border border-stone-200 px-4 py-3 font-normal outline-none transition focus:border-[var(--brand)]"
                    placeholder="Votre numero WhatsApp"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold text-stone-700">
                  Date
                  <input
                    type="date"
                    min={minReservationDate}
                    value={reservation.date}
                    onChange={(event) => updateReservation("date", event.target.value)}
                    className="rounded-2xl border border-stone-200 px-4 py-3 font-normal outline-none transition focus:border-[var(--brand)]"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold text-stone-700">
                  Heure
                  <input
                    type="time"
                    value={reservation.time}
                    onChange={(event) => updateReservation("time", event.target.value)}
                    className="rounded-2xl border border-stone-200 px-4 py-3 font-normal outline-none transition focus:border-[var(--brand)]"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold text-stone-700">
                  Nombre de personnes
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={reservation.guests}
                    onChange={(event) => updateReservation("guests", event.target.value)}
                    className="rounded-2xl border border-stone-200 px-4 py-3 font-normal outline-none transition focus:border-[var(--brand)]"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold text-stone-700">
                  Espace souhaite
                  <select
                    value={reservation.area}
                    onChange={(event) => updateReservation("area", event.target.value)}
                    className="rounded-2xl border border-stone-200 px-4 py-3 font-normal outline-none transition focus:border-[var(--brand)]"
                  >
                    <option>Salle principale</option>
                    <option>Bar</option>
                    <option>Terrasse</option>
                    <option>Anniversaire ou groupe</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-bold text-stone-700 sm:col-span-2">
                  Precision
                  <textarea
                    value={reservation.note}
                    onChange={(event) => updateReservation("note", event.target.value)}
                    className="min-h-28 rounded-2xl border border-stone-200 px-4 py-3 font-normal outline-none transition focus:border-[var(--brand)]"
                    placeholder="Exemple : table calme, anniversaire, chaise enfant, arrivee avec retard..."
                  />
                </label>
              </div>

              <a
                href={reservationReady ? createReservationLink(reservation, siteConfig) : undefined}
                target="_blank"
                rel="noreferrer"
                aria-disabled={!reservationReady}
                className={`mt-6 block rounded-full px-7 py-4 text-center font-black transition ${
                  reservationReady
                    ? "bg-[var(--brand)] text-black hover:bg-[#120b08] hover:text-white"
                    : "pointer-events-none bg-stone-200 text-stone-400"
                }`}
              >
                Envoyer la reservation sur WhatsApp
              </a>
              <p className="mt-3 text-xs leading-5 text-stone-500">
                Les champs nom, telephone, date et heure sont necessaires pour preparer une reservation exploitable.
              </p>
            </form>
          </div>
        </section>

        <section id="contact" className="bg-stone-50 px-4 py-20 text-stone-950 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="font-bold uppercase tracking-[0.25em] text-[var(--brand)]">Contact</p>
              <h2 className="mt-3 font-serif text-4xl font-black sm:text-6xl">Nous trouver et nous joindre</h2>
              <p className="mt-5 text-lg leading-8 text-stone-600">
                Remplacez ces informations par vos coordonnees exactes pour recevoir les appels, les demandes et les commandes au bon endroit.
              </p>
              <div className="mt-8 space-y-5 text-stone-700">
                <p><span className="font-black text-stone-950">Telephone :</span> {siteConfig.phone}</p>
                <p><span className="font-black text-stone-950">Email :</span> {siteConfig.email}</p>
                <p><span className="font-black text-stone-950">Adresse :</span> {siteConfig.address}</p>
                <p><span className="font-black text-stone-950">Horaires :</span> {siteConfig.hours}</p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="rounded-full bg-[#120b08] px-7 py-4 text-center font-bold text-white transition hover:bg-[var(--brand)] hover:text-black">
                  Appeler
                </a>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[var(--brand)] px-7 py-4 text-center font-bold text-black transition hover:bg-[#120b08] hover:text-white"
                >
                  Voir sur Google Maps
                </a>
                <a href="#menu" className="rounded-full border border-stone-300 px-7 py-4 text-center font-bold text-stone-950 transition hover:border-[var(--brand)] hover:text-[#d56500]">
                  Commander depuis le menu
                </a>
              </div>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 block overflow-hidden rounded-[2rem] bg-[#120b08] text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 bg-[radial-gradient(circle_at_20%_20%,rgba(255,121,0,0.45),transparent_28%),linear-gradient(135deg,#24140d,#070403)]">
                  <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[var(--brand)] bg-white shadow-2xl shadow-black/40">
                    <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand)]" />
                  </div>
                  <div className="absolute inset-x-6 bottom-6">
                    <p className="text-sm font-bold uppercase tracking-[0.25em] text-[var(--brand)]">Google Maps</p>
                    <p className="mt-2 text-2xl font-black">Ouvrir l'itineraire</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="font-bold">{siteConfig.address}</p>
                  <p className="mt-2 text-sm text-stone-300">Cliquez pour ouvrir la position dans Google Maps.</p>
                </div>
              </a>
            </div>

            <form className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-stone-200" onSubmit={(event) => event.preventDefault()}>
              <h3 className="font-serif text-3xl font-black">Message rapide</h3>
              <p className="mt-2 text-sm leading-6 text-stone-500">
                Ce formulaire prepare un message WhatsApp. Aucun serveur n'est necessaire.
              </p>
              <div className="mt-6 grid gap-4">
                <label className="grid gap-2 text-sm font-bold text-stone-700">
                  Nom
                  <input
                    value={contactName}
                    onChange={(event) => setContactName(event.target.value)}
                    className="rounded-2xl border border-stone-200 px-4 py-3 font-normal outline-none transition focus:border-[var(--brand)]"
                    placeholder="Votre nom"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold text-stone-700">
                  Telephone
                  <input
                    value={contactPhone}
                    onChange={(event) => setContactPhone(event.target.value)}
                    className="rounded-2xl border border-stone-200 px-4 py-3 font-normal outline-none transition focus:border-[var(--brand)]"
                    placeholder="Votre numero"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold text-stone-700">
                  Message
                  <textarea
                    value={contactMessage}
                    onChange={(event) => setContactMessage(event.target.value)}
                    className="min-h-32 rounded-2xl border border-stone-200 px-4 py-3 font-normal outline-none transition focus:border-[var(--brand)]"
                    placeholder="Votre demande"
                  />
                </label>
                <a
                  href={createContactLink(contactName, contactPhone, contactMessage, siteConfig)}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[var(--brand)] px-7 py-4 text-center font-black text-black transition hover:bg-[#120b08] hover:text-white"
                >
                  Envoyer sur WhatsApp
                </a>
              </div>
            </form>
          </div>
        </section>

        <section id="commande" className="bg-[var(--brand)] px-4 py-16 text-black sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-serif text-4xl font-black sm:text-5xl">Pret a commander ?</h2>
              <p className="mt-3 max-w-2xl text-lg">
                Votre panier sera transforme en message WhatsApp clair avec les plats, les quantites et le total.
              </p>
            </div>
            <button
              onClick={() => setIsCartOpen(true)}
              className="rounded-full bg-black px-8 py-4 font-bold text-white transition hover:bg-white hover:text-black"
            >
              Ouvrir le panier
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-[#120b08] px-4 py-10 text-stone-300 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <img src={siteConfig.logo} alt={`Logo ${siteConfig.brandName}`} className="h-12 w-12 rounded-full bg-white object-contain p-1" />
            <div>
              <p className="font-serif text-xl font-bold text-white">{siteConfig.brandName}</p>
              <p className="text-sm">{siteConfig.subtitle}</p>
            </div>
          </div>
          <p className="text-sm">Menu digital avec commande WhatsApp.</p>
        </div>
      </footer>

      {isConfigOpen ? (
        <div className="fixed inset-0 z-[60] flex justify-end bg-black/60 backdrop-blur-sm" role="dialog" aria-modal="true">
          <button className="absolute inset-0 cursor-default" aria-label="Fermer la configuration" onClick={() => setIsConfigOpen(false)} />
          <aside className="relative h-full w-full max-w-4xl overflow-y-auto bg-stone-50 text-stone-950 shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-200 bg-stone-50/95 p-5 backdrop-blur">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-[var(--brand)]">Mode edition</p>
                <h2 className="font-serif text-3xl font-black">Configurer le site</h2>
              </div>
              <button onClick={() => setIsConfigOpen(false)} className="rounded-full bg-stone-200 px-4 py-2 font-bold hover:bg-stone-300">
                Fermer
              </button>
            </div>

            <div className="space-y-8 p-5">
              <section className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-stone-200">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-black">Identite visuelle</h3>
                    <p className="mt-1 text-sm leading-6 text-stone-500">Changez le nom, le logo et les images en important directement les fichiers depuis votre ordinateur.</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <img src={siteConfig.logo} alt="Apercu logo" className="h-16 w-16 rounded-full border border-stone-200 bg-white object-contain p-1" />
                    <div className="h-12 w-12 rounded-full border border-stone-200" style={{ backgroundColor: siteConfig.primaryColor }} />
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <label className={labelClass}>
                    Nom du restaurant
                    <input value={siteConfig.brandName} onChange={(event) => updateSiteConfig("brandName", event.target.value)} className={inputClass} />
                  </label>
                  <label className={labelClass}>
                    Slogan ou activite
                    <input value={siteConfig.subtitle} onChange={(event) => updateSiteConfig("subtitle", event.target.value)} className={inputClass} />
                  </label>
                  <label className={`${labelClass} md:col-span-2`}>
                    Texte d'accueil
                    <textarea value={siteConfig.heroText} onChange={(event) => updateSiteConfig("heroText", event.target.value)} className={`${inputClass} min-h-24`} />
                  </label>
                  <label className={labelClass}>
                    Couleur principale
                    <input type="color" value={siteConfig.primaryColor} onChange={(event) => updateSiteConfig("primaryColor", event.target.value)} className="h-12 w-24 rounded-2xl border border-stone-200 bg-white p-1" />
                  </label>
                  <label className={labelClass}>
                    Logo depuis la galerie
                    <input type="file" accept="image/*" onChange={(event) => uploadSiteImage("logo", event.target.files?.[0])} className="rounded-2xl border border-stone-200 bg-white px-4 py-3 font-normal" />
                  </label>
                  <label className={labelClass}>
                    Image d'accueil depuis la galerie
                    <input type="file" accept="image/*" onChange={(event) => uploadSiteImage("heroImage", event.target.files?.[0])} className="rounded-2xl border border-stone-200 bg-white px-4 py-3 font-normal" />
                  </label>
                  <label className={labelClass}>
                    Image A propos depuis la galerie
                    <input type="file" accept="image/*" onChange={(event) => uploadSiteImage("aboutImage", event.target.files?.[0])} className="rounded-2xl border border-stone-200 bg-white px-4 py-3 font-normal" />
                  </label>
                </div>
              </section>

              <section className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-stone-200">
                <h3 className="font-serif text-2xl font-black">Coordonnees et liens</h3>
                <p className="mt-1 text-sm leading-6 text-stone-500">Renseignez vos informations publiques, votre lien Google Maps et votre numero WhatsApp.</p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <label className={labelClass}>
                    Telephone
                    <input value={siteConfig.phone} onChange={(event) => updateSiteConfig("phone", event.target.value)} className={inputClass} />
                  </label>
                  <label className={labelClass}>
                    Email
                    <input value={siteConfig.email} onChange={(event) => updateSiteConfig("email", event.target.value)} className={inputClass} />
                  </label>
                  <label className={`${labelClass} md:col-span-2`}>
                    Adresse
                    <input value={siteConfig.address} onChange={(event) => updateSiteConfig("address", event.target.value)} className={inputClass} />
                  </label>
                  <label className={labelClass}>
                    Horaires
                    <input value={siteConfig.hours} onChange={(event) => updateSiteConfig("hours", event.target.value)} className={inputClass} />
                  </label>
                  <label className={labelClass}>
                    Numero WhatsApp
                    <input value={siteConfig.whatsappNumber} onChange={(event) => updateSiteConfig("whatsappNumber", event.target.value)} className={inputClass} placeholder="Exemple : 2250700000000" />
                  </label>
                  <label className={`${labelClass} md:col-span-2`}>
                    Lien Google Maps
                    <input value={siteConfig.mapsUrl} onChange={(event) => updateSiteConfig("mapsUrl", event.target.value)} className={inputClass} placeholder="https://maps.app.goo.gl/..." />
                  </label>
                </div>
              </section>

              <section className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-stone-200">
                <h3 className="font-serif text-2xl font-black">Categories</h3>
                <p className="mt-1 text-sm leading-6 text-stone-500">Ajoutez les grandes familles du menu comme Plats, Boissons, Desserts ou vos propres categories.</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <input
                    value={newCategory}
                    onChange={(event) => setNewCategory(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        addCategory();
                      }
                    }}
                    className={`${inputClass} flex-1`}
                    placeholder="Exemple : Desserts, Cocktails, Petit dejeuner"
                  />
                  <button onClick={addCategory} className="rounded-full bg-[#120b08] px-5 py-3 font-bold text-white transition hover:bg-[var(--brand)] hover:text-black">
                    Ajouter la categorie
                  </button>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {availableCategories.map((category) => (
                    <span key={category} className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2 text-sm font-bold text-stone-700">
                      {category}
                      <button onClick={() => removeCategory(category)} className="rounded-full bg-white px-2 py-1 text-xs text-red-700 hover:bg-red-50">
                        Retirer
                      </button>
                    </span>
                  ))}
                </div>
              </section>

              <section className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-stone-200">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-black">Menu du restaurant</h3>
                    <p className="mt-1 text-sm leading-6 text-stone-500">Modifiez les plats, prix, categories, descriptions et importez les photos depuis votre galerie.</p>
                  </div>
                  <button onClick={addMenuItem} className="rounded-full bg-[#120b08] px-5 py-3 font-bold text-white transition hover:bg-[var(--brand)] hover:text-black">
                    Ajouter un plat
                  </button>
                </div>

                <div className="mt-6 space-y-5">
                  {menuItems.map((item) => (
                    <div key={item.id} className="rounded-[1.5rem] border border-stone-200 p-4">
                      <div className="mb-4 flex items-start gap-4">
                        <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
                        <div className="flex-1">
                          <p className="font-black">{item.name}</p>
                          <p className="text-sm text-stone-500">{item.category} - {formatPrice(item.price)}</p>
                        </div>
                        <button onClick={() => removeMenuItem(item.id)} className="rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-100">
                          Supprimer
                        </button>
                      </div>

                      <div className="grid gap-3 md:grid-cols-2">
                        <label className={labelClass}>
                          Nom du plat
                          <input value={item.name} onChange={(event) => updateMenuItem(item.id, "name", event.target.value)} className={inputClass} />
                        </label>
                        <label className={labelClass}>
                          Categorie
                          <select value={item.category} onChange={(event) => updateMenuItem(item.id, "category", event.target.value)} className={inputClass}>
                            {availableCategories.map((category) => (
                              <option key={category} value={category}>{category}</option>
                            ))}
                          </select>
                        </label>
                        <label className={labelClass}>
                          Prix FCFA
                          <input type="number" min="0" value={item.price} onChange={(event) => updateMenuItem(item.id, "price", event.target.value)} className={inputClass} />
                        </label>
                        <label className={labelClass}>
                          Image du plat depuis la galerie
                          <input type="file" accept="image/*" onChange={(event) => uploadMenuImage(item.id, event.target.files?.[0])} className="rounded-2xl border border-stone-200 bg-white px-4 py-3 font-normal" />
                        </label>
                        <label className={`${labelClass} md:col-span-2`}>
                          Description
                          <textarea value={item.description} onChange={(event) => updateMenuItem(item.id, "description", event.target.value)} className={`${inputClass} min-h-24`} />
                        </label>
                        <label className="flex items-center gap-3 text-sm font-bold text-stone-700">
                          <input type="checkbox" checked={Boolean(item.popular)} onChange={(event) => updateMenuItem(item.id, "popular", event.target.checked)} className="h-5 w-5" style={{ accentColor: siteConfig.primaryColor }} />
                          Marquer comme favori
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-stone-200">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-black">Musiques de fond</h3>
                    <p className="mt-1 text-sm leading-6 text-stone-500">Ajoutez vos musiques en important directement des fichiers audio depuis votre ordinateur.</p>
                  </div>
                  <label className="cursor-pointer rounded-full bg-[#120b08] px-5 py-3 text-center font-bold text-white transition hover:bg-[var(--brand)] hover:text-black">
                    Importer depuis mon PC
                    <input type="file" accept="audio/*" multiple onChange={(event) => addTracksFromFiles(event.target.files)} className="sr-only" />
                  </label>
                </div>

                <div className="mt-6 space-y-5">
                  {musicTracks.map((track) => (
                    <div key={track.id} className="rounded-[1.5rem] border border-stone-200 p-4">
                      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-black">{track.name}</p>
                          <p className="text-sm text-stone-500">{track.mood}</p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => setSelectedTrackId(track.id)} className="rounded-full bg-stone-100 px-4 py-2 text-sm font-bold text-stone-700 hover:bg-stone-200">
                            Tester
                          </button>
                          <button onClick={() => removeTrack(track.id)} className="rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-100">
                            Supprimer
                          </button>
                        </div>
                      </div>

                      <div className="grid gap-3 md:grid-cols-2">
                        <label className={labelClass}>
                          Nom
                          <input value={track.name} onChange={(event) => updateTrack(track.id, "name", event.target.value)} className={inputClass} />
                        </label>
                        <label className={labelClass}>
                          Ambiance
                          <input value={track.mood} onChange={(event) => updateTrack(track.id, "mood", event.target.value)} className={inputClass} />
                        </label>
                        <label className={labelClass}>
                          Remplacer par un audio de mon PC
                          <input type="file" accept="audio/*" onChange={(event) => uploadTrackAudio(track.id, event.target.files?.[0])} className="rounded-2xl border border-stone-200 bg-white px-4 py-3 font-normal" />
                        </label>
                        <audio src={track.source} controls className="w-full self-end" />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <div className="flex flex-col gap-3 rounded-[2rem] bg-[#120b08] p-5 text-white sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-6 text-stone-300">
                  Les changements sont sauvegardes dans ce navigateur. Pour une mise en ligne definitive, gardez vos textes, images et liens finaux.
                </p>
                <button onClick={resetSiteContent} className="rounded-full border border-white/20 px-5 py-3 font-bold text-white transition hover:border-[var(--brand)] hover:text-[var(--brand)]">
                  Reinitialiser
                </button>
              </div>
            </div>
          </aside>
        </div>
      ) : null}

      {isCartOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm" role="dialog" aria-modal="true">
          <button className="absolute inset-0 cursor-default" aria-label="Fermer le panier" onClick={() => setIsCartOpen(false)} />
          <aside className="relative flex h-full w-full max-w-md animate-rise-in flex-col bg-stone-50 text-stone-950 shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 p-5">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-[var(--brand)]">Commande</p>
                <h2 className="font-serif text-3xl font-black">Votre panier</h2>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="rounded-full bg-stone-200 px-4 py-2 font-bold hover:bg-stone-300">
                Fermer
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-stone-500">
                  <p className="text-xl font-bold text-stone-900">Panier vide</p>
                  <p className="mt-2">Ajoutez un plat depuis le menu pour commencer.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
                      <div className="flex gap-4">
                        <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold">{item.name}</h3>
                          <p className="text-sm text-stone-500">{formatPrice(item.price)}</p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <button onClick={() => updateQuantity(item.id, -1)} className="h-9 w-9 rounded-full bg-stone-100 font-black hover:bg-stone-200">-</button>
                              <span className="w-8 text-center font-black">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="h-9 w-9 rounded-full bg-stone-100 font-black hover:bg-stone-200">+</button>
                            </div>
                            <p className="font-black text-[#d56500]">{formatPrice(item.price * item.quantity)}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-stone-200 p-5">
              <div className="mb-4 flex items-center justify-between text-xl font-black">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <a
                href={cart.length ? createWhatsAppLink(cart, total, siteConfig) : undefined}
                target="_blank"
                rel="noreferrer"
                aria-disabled={!cart.length}
                className={`block rounded-full px-6 py-4 text-center font-black transition ${
                  cart.length
                    ? "bg-[var(--brand)] text-black hover:bg-[#120b08] hover:text-white"
                    : "pointer-events-none bg-stone-200 text-stone-400"
                }`}
              >
                Commander par WhatsApp
              </a>
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}