import { useState, useMemo, useEffect, FormEvent } from "react";
import {
  Wrench,
  Phone,
  MessageSquare,
  Users,
  Settings,
  Database,
  Home,
  CheckCircle2,
  XCircle,
  Star,
  TrendingUp,
  AlertTriangle,
  Search,
  PlusCircle,
  RotateCcw,
  Send,
  Sparkles,
  Info,
  MapPin,
  Clock,
  Briefcase,
  ChevronRight,
  ShieldCheck,
  Check,
  X,
  CreditCard,
  Building
} from "lucide-react";

// Initial static dataset of artisans in Burkina Faso
const initialArtisans = [
  { id: 1, nom: "Ibrahim SAWADOGO", metier: "plombier", secteur: "Gounghin", tel: "70 12 34 56", note: 5, dispo: true, statut: "valide" },
  { id: 2, nom: "Moussa DIALLO", metier: "plombier", secteur: "Karpala", tel: "76 54 32 10", note: 4, dispo: true, statut: "valide" },
  { id: 3, nom: "Fatima KONÉ", metier: "electricien", secteur: "Cissin", tel: "65 11 22 33", note: 4, dispo: false, statut: "valide" },
  { id: 4, nom: "Adama COMPAORÉ", metier: "electricien", secteur: "Ouaga 2000", tel: "70 98 76 54", note: 3, dispo: true, statut: "en_attente" },
  { id: 5, nom: "Mariam OUÉDRAOGO", metier: "couturier", secteur: "Gounghin", tel: "76 23 45 67", note: 5, dispo: true, statut: "valide" },
  { id: 6, nom: "Souleymane BARRY", metier: "macon", secteur: "Nongremassom", tel: "65 87 65 43", note: 4, dispo: true, statut: "valide" },
  { id: 7, nom: "Aïssata TAPSOBA", metier: "couturier", secteur: "Karpala", tel: "70 34 56 78", note: 3, dispo: false, statut: "valide" },
  { id: 8, nom: "Rasmané ZONGO", metier: "macon", secteur: "Cissin", tel: "76 12 34 56", note: 2, dispo: true, statut: "suspendu" },
  { id: 9, nom: "Kanta TRAORÉ", metier: "electricien", secteur: "Gounghin", tel: "65 99 88 77", note: 4, dispo: true, statut: "valide" },
  { id: 10, nom: "Sylvie NANA", metier: "couturier", secteur: "Ouaga 2000", tel: "70 55 44 33", note: 5, dispo: true, statut: "valide" },
  { id: 11, nom: "Honoré OUÉDRAOGO", metier: "macon", secteur: "Karpala", tel: "76 66 77 88", note: 4, dispo: false, statut: "valide" },
  { id: 12, nom: "Bintou SAWADOGO", metier: "plombier", secteur: "Cissin", tel: "65 22 33 44", note: 1, dispo: true, statut: "suspendu" },
];

// Composant de diagramme circulaire (Donut / Pie Chart) d'artisans
function ArtisansPieChart({ artisans }: { artisans: any[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const grouped = useMemo(() => {
    const map: Record<string, { count: number; color: string; label: string; icon: string }> = {
      plombier: { count: 0, color: "#0D9488", label: "Plomberie", icon: "🔧" },
      electricien: { count: 0, color: "#F39C12", label: "Électricité", icon: "⚡" },
      macon: { count: 0, color: "#7C3AED", label: "Maçonnerie", icon: "🧱" },
      couturier: { count: 0, color: "#27AE60", label: "Couturier & Design", icon: "✂️" },
    };
    
    artisans.forEach(a => {
      const key = a.metier.toLowerCase();
      if (map[key]) {
        map[key].count += 1;
      } else {
        map[key] = { count: 1, color: "#6B7280", label: a.metier, icon: "🛠️" };
      }
    });

    return Object.entries(map)
      .filter(([_, data]) => data.count > 0)
      .map(([metier, data]) => ({
        metier,
        ...data
      }));
  }, [artisans]);

  const total = useMemo(() => {
    return grouped.reduce((sum, item) => sum + item.count, 0);
  }, [grouped]);

  const circumference = 2 * Math.PI * 50; // Approximativement 314.159
  let accumulatedPercentage = 0;

  return (
    <div className="flex flex-col items-center justify-center p-2" id="artisans-piechart-container">
      {total === 0 ? (
        <div className="text-center py-8 text-gray-400 text-xs animate-pulse" id="piechart-empty">
          Aucun artisan enregistré de disponible.
        </div>
      ) : (
        <div className="w-full flex flex-col items-center gap-6" id="piechart-wrapper">
          {/* Graphe circulaire interactif (Donut HTML/SVG) */}
          <div className="relative w-44 h-44" id="piechart-svg-container">
            <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90" id="piechart-svg">
              {grouped.map((item, idx) => {
                const slicePercentage = item.count / total;
                const strokeLength = slicePercentage * circumference;
                const strokeOffset = circumference - (accumulatedPercentage * circumference);
                accumulatedPercentage += slicePercentage;

                const isHovered = hoveredIdx === idx;

                return (
                  <circle
                    key={item.metier}
                    cx="100"
                    cy="100"
                    r="50"
                    fill="transparent"
                    stroke={item.color}
                    strokeWidth={isHovered ? 26 : 22}
                    strokeDasharray={`${strokeLength} ${circumference}`}
                    strokeDashoffset={strokeOffset}
                    className="transition-all duration-300 cursor-pointer origin-center"
                    style={{
                      transform: isHovered ? "scale(1.03)" : "scale(1)",
                    }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    id={`pie-segment-${item.metier}`}
                  />
                );
              })}
            </svg>

            {/* Zone de texte dynamique au centre du donut */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center" id="piechart-center-display">
              {hoveredIdx !== null && hoveredIdx < grouped.length ? (
                <>
                  <span className="text-[14px]" id="centered-icon">{grouped[hoveredIdx].icon}</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider leading-none mt-1" id="centered-label">
                    {grouped[hoveredIdx].label}
                  </span>
                  <span className="text-lg font-mono font-extrabold text-gray-900 leading-none mt-1" id="centered-count">
                    {grouped[hoveredIdx].count}
                  </span>
                  <span className="text-[10px] text-gray-500 font-medium" id="centered-pct">
                    ({Math.round((grouped[hoveredIdx].count / total) * 100)}%)
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">
                    ARTISANS
                  </span>
                  <span className="text-2xl font-mono font-extrabold text-gray-900 leading-none mt-1.5" id="total-center-count">
                    {total}
                  </span>
                  <span className="text-[9px] text-[#27AE60] bg-[#E8F8EF] font-bold py-0.5 px-2 rounded-full mt-1.5 leading-none" id="total-badge-active">
                    100% ACTIFS
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Légendes interactives */}
          <div className="w-full flex flex-col gap-1.5" id="piechart-legend-stack">
            {grouped.map((item, idx) => {
              const isHovered = hoveredIdx === idx;
              const percentage = Math.round((item.count / total) * 100);
              return (
                <div
                  key={item.metier}
                  className={`flex items-center justify-between p-2 px-3 rounded-xl border transition-all duration-150 cursor-pointer ${
                    isHovered 
                      ? "bg-gray-50 border-gray-300 shadow-xs" 
                      : "bg-white border-gray-100 hover:border-gray-200"
                  }`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  id={`pie-legend-item-${item.metier}`}
                >
                  <div className="flex items-center gap-2" id={`pie-legend-left-${item.metier}`}>
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                      id={`pie-color-dot-${item.metier}`}
                    ></span>
                    <span className="text-xs font-bold text-gray-800 font-display" id={`pie-label-text-${item.metier}`}>
                      {item.label}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-500" id={`pie-pct-val-${item.metier}`}>
                    {item.count} ({percentage}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<"accueil" | "ussd" | "artisans" | "sms" | "admin" | "archi">("accueil");
  const [artisans, setArtisans] = useState(initialArtisans);

  // Search and tabs state on "Artisans" screen
  const [artisanFilter, setArtisanFilter] = useState("tous");
  const [searchTerm, setSearchTerm] = useState("");

  // Modal State for registering an artisan via UI
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newArtisan, setNewArtisan] = useState({
    nom: "",
    metier: "plombier",
    secteur: "Gounghin",
    tel: "",
  });

  // USSD Simulator States
  const [ussdStep, setUssdStep] = useState(0); 
  const [ussdInput, setUssdInput] = useState("");
  const [selectedMetier, setSelectedMetier] = useState<string | null>(null);
  const [selectedSecteur, setSelectedSecteur] = useState<string | null>(null);
  const [filteredUSSDArtisans, setFilteredUSSDArtisans] = useState<typeof initialArtisans>([]);
  const [chosenUSSDArtisan, setChosenUSSDArtisan] = useState<typeof initialArtisans[0] | null>(null);

  // SMS Simulator States
  const [smsInput, setSmsInput] = useState("");
  const [smsMessages, setSmsMessages] = useState([
    { id: 1, sender: "Ibrahim", time: "07:22", text: "INSCRIRE Plombier Gounghin Ibrahim SAWADOGO", isUser: true },
    { id: 2, sender: "1234", time: "07:22", text: "✅ Inscription reçue ! Votre profil est en attente de validation. Vous recevrez un SMS de confirmation sous 24h. Bienvenue Ibrahim ! ID d'inscription : 13", isUser: false },
    { id: 3, sender: "Ibrahim", time: "14:10", text: "DISPO NON", isUser: true },
    { id: 4, sender: "1234", time: "14:10", text: "⏸️ Votre profil est maintenant masqué. Les clients ne vous verront plus dans les résultats. Envoyez DISPO OUI quand vous êtes prêt.", isUser: false },
  ]);

  // Handle adding an artisan from UI modal
  const handleCreateArtisanFromModal = (e: FormEvent) => {
    e.preventDefault();
    if (!newArtisan.nom || !newArtisan.tel) return;

    const added = {
      id: Date.now(),
      nom: newArtisan.nom,
      metier: newArtisan.metier,
      secteur: newArtisan.secteur,
      tel: newArtisan.tel,
      note: 5, // Default maximum score upon registry registration
      dispo: true,
      statut: "en_attente",
    };

    setArtisans([added, ...artisans]);
    setNewArtisan({ nom: "", metier: "plombier", secteur: "Gounghin", tel: "" });
    setIsModalOpen(false);

    // Also trigger system notification in SMS log or admin feedback
    setSmsMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        sender: added.nom.split(" ")[0],
        time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
        text: `INSCRIRE ${added.metier.charAt(0).toUpperCase() + added.metier.slice(1)} ${added.secteur} ${added.nom}`,
        isUser: true
      },
      {
        id: Date.now() + 1,
        sender: "1234",
        time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
        text: `✅ Inscription reçue ! L'artisan ${added.nom} (${added.metier}) est enregistré avec statut En Attente de validation.`,
        isUser: false
      }
    ]);
  };

  // SMS Simulator Input Processing Engine
  const handleSendSMS = () => {
    if (!smsInput.trim()) return;
    const currentInput = smsInput.trim();
    const cleanInput = currentInput.toUpperCase();
    const timeNow = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

    const userMsg = {
      id: Date.now(),
      sender: "Vous",
      time: timeNow,
      text: currentInput,
      isUser: true,
    };

    setSmsMessages(prev => [...prev, userMsg]);
    setSmsInput("");

    // Processing response delay
    setTimeout(() => {
      let replyText = "";
      
      if (cleanInput.startsWith("INSCRIRE")) {
        // Parse "INSCRIRE [Métier] [Secteur] [Prénom NOM]"
        const parts = currentInput.split(/\s+/);
        if (parts.length >= 5) {
          const rawMetier = parts[1].toLowerCase();
          const pSecteur = parts[2];
          // Join the rest as name
          const pNom = parts.slice(3).join(" ");
          
          let validatedMetier = "plombier";
          if (["plombier", "plomberie"].includes(rawMetier)) validatedMetier = "plombier";
          else if (["electricien", "électricien", "electricite", "électricité"].includes(rawMetier)) validatedMetier = "electricien";
          else if (["macon", "maçon", "maconnerie", "maçonnerie"].includes(rawMetier)) validatedMetier = "macon";
          else if (["couturier", "couturiere", "couturière", "couture"].includes(rawMetier)) validatedMetier = "couturier";

          const newArt = {
            id: Date.now(),
            nom: pNom,
            metier: validatedMetier,
            secteur: pSecteur,
            tel: "7" + Math.floor(1000000 + Math.random() * 9000000),
            note: 4,
            dispo: true,
            statut: "en_attente"
          };
          setArtisans(prev => [newArt, ...prev]);
          replyText = `✅ Inscription reçue ! Votre profil (${newArt.nom} - ${newArt.metier} à ${newArt.secteur}) est en attente de validation. Vous recevrez un SMS de confirmation sous 24h.`;
        } else {
          replyText = "⚠️ Format incorrect. Veuillez utiliser : INSCRIRE [Métier] [Secteur] [Prénom NOM]. Exemple : INSCRIRE Plombier Gounghin Amadou SANO";
        }
      } else if (cleanInput === "DISPO OUI") {
        replyText = "✅ Votre profil est maintenant visible ! Les clients peuvent vous trouver dans les résultats USSD.";
      } else if (cleanInput === "DISPO NON") {
        replyText = "⏸️ Votre profil est maintenant masqué. Les clients ne vous verront plus dans les résultats. Envoyez DISPO OUI pour réactiver.";
      } else if (cleanInput.startsWith("EVAL")) {
        // Parse EVAL [Prénom] [1-5]
        const parts = cleanInput.split(/\s+/);
        if (parts.length >= 3) {
          const targetFirstName = parts[1].toUpperCase();
          const rawScore = parseInt(parts[2]);

          if (isNaN(rawScore) || rawScore < 1 || rawScore > 5) {
            replyText = "⚠️ La note spécifiée doit être un chiffre entier compris entre 1 et 5. Exemple : EVAL Ibrahim 5";
          } else {
            // Find artisan and update score
            let found = false;
            setArtisans(prev => prev.map(art => {
              if (art.nom.toUpperCase().includes(targetFirstName)) {
                found = true;
                return { ...art, note: rawScore };
              }
              return art;
            }));

            if (found) {
              replyText = `⭐ Merci ! L'évaluation pour l'artisan contenant "${parts[1]}" a été enregistrée avec succès à une note de ${rawScore}/5.`;
            } else {
              replyText = `⚠️ Aucun artisan trouvé avec le prénom ou nom "${parts[1]}". Veuillez verifier l'orthographe.`;
            }
          }
        } else {
          replyText = "⚠️ Format incorrect. Veuillez utiliser : EVAL [NomArtisan] [Note de 1 à 5]. Exemple : EVAL Ibrahim 5";
        }
      } else if (cleanInput === "MONPROFIL") {
        replyText = "📊 Analyse de votre profil :\nArtisan : Prestataire Enregistré\nNote Globale : ★★★★☆ (4.0/5)\nTaux de dispo : Actif\nOpérateur : Orange BF";
      } else {
        replyText = "⚠️ Commande non reconnue.\nCommandes disponibles par SMS :\n- INSCRIRE [Métier] [Secteur] [Nom]\n- DISPO OUI / DISPO NON\n- EVAL [Nom] [Note]\n- MONPROFIL";
      }

      setSmsMessages(prev => [
        ...prev,
        {
          id: Date.now() + 10,
          sender: "1234",
          time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
          text: replyText,
          isUser: false,
        }
      ]);
    }, 600);
  };

  // Admin Dashboard - Action to approve or reject pending artisans
  const handleApprove = (id: number) => {
    setArtisans(prev => prev.map(a => a.id === id ? { ...a, statut: "valide" } : a));
  };

  const handleReject = (id: number) => {
    setArtisans(prev => prev.filter(a => a.id !== id));
  };

  // USSD logical interpreter
  const processUSSDCommand = () => {
    const inputVal = ussdInput.trim();
    if (ussdStep === 0) {
      if (inputVal === "*123#") {
        setUssdStep(1);
      } else {
        // Stay on step 0 with warning
        setUssdInput("");
      }
      return;
    }

    if (ussdStep === 1) {
      // Choose métier
      if (inputVal === "1") {
        setSelectedMetier("plombier");
        setUssdStep(2);
      } else if (inputVal === "2") {
        setSelectedMetier("electricien");
        setUssdStep(2);
      } else if (inputVal === "3") {
        setSelectedMetier("macon");
        setUssdStep(2);
      } else if (inputVal === "4") {
        setSelectedMetier("couturier");
        setUssdStep(2);
      } else if (inputVal === "0") {
        setSelectedMetier("autre");
        setUssdStep(2);
      }
      setUssdInput("");
      return;
    }

    if (ussdStep === 2) {
      // Choose sector
      let sectorName = "";
      if (inputVal === "1") sectorName = "Ouaga 2000";
      else if (inputVal === "2") sectorName = "Gounghin";
      else if (inputVal === "3") sectorName = "Karpala";
      else if (inputVal === "4") sectorName = "Cissin";
      else if (inputVal === "5") sectorName = "Nongremassom";
      else if (inputVal === "0") {
        // Go back
        setUssdStep(1);
        setSelectedMetier(null);
        setUssdInput("");
        return;
      }

      if (sectorName) {
        setSelectedSecteur(sectorName);
        // We filter valid and available artisans for this section!
        const matching = artisans
          .filter(a => a.metier === selectedMetier && a.secteur === sectorName && a.statut === "valide" && a.dispo)
          .sort((a, b) => b.note - a.note)
          .slice(0, 3);
        setFilteredUSSDArtisans(matching);
        setUssdStep(3);
      }
      setUssdInput("");
      return;
    }

    if (ussdStep === 3) {
      // Select the artisan results
      if (inputVal === "0") {
        // Go back to sector choice
        setUssdStep(2);
        setSelectedSecteur(null);
      } else {
        const index = parseInt(inputVal) - 1;
        if (filteredUSSDArtisans[index]) {
          setChosenUSSDArtisan(filteredUSSDArtisans[index]);
          setUssdStep(4);
        }
      }
      setUssdInput("");
      return;
    }

    if (ussdStep === 4) {
      if (inputVal === "1") {
        // Confirm SMS sending
        if (chosenUSSDArtisan) {
          // Send automatic notification in the background
          const messageText = `SMS de ArtisanConnect BF (1234):\nArtisan: ${chosenUSSDArtisan.nom}\nSpécialité: ${chosenUSSDArtisan.metier.toUpperCase()}\nTél: ${chosenUSSDArtisan.tel}\nNote Globale: ${chosenUSSDArtisan.note}/5\n\nMerci de l'évaluer après la prestation en envoyant :\nEVAL ${chosenUSSDArtisan.nom.split(" ")[0]} [note de 1 à 5] au 1234.`;
          
          setSmsMessages(prev => [
            ...prev,
            {
              id: Date.now(),
              sender: "1234",
              time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
              text: messageText,
              isUser: false
            }
          ]);
        }
        setUssdStep(5);
      } else if (inputVal === "2") {
        // Cancel, return to top result
        setUssdStep(3);
        setChosenUSSDArtisan(null);
      }
      setUssdInput("");
      return;
    }

    if (ussdStep === 5) {
      // Finished
      setUssdStep(0);
      setSelectedMetier(null);
      setSelectedSecteur(null);
      setFilteredUSSDArtisans([]);
      setChosenUSSDArtisan(null);
      setUssdInput("");
    }
  };

  // Fast set step for clicking manual steps on the right panel
  const handleJumpToStep = (stepIdx: number) => {
    setUssdStep(stepIdx);
    if (stepIdx === 0) {
      setSelectedMetier(null);
      setSelectedSecteur(null);
      setChosenUSSDArtisan(null);
    } else if (stepIdx === 1) {
      setSelectedMetier(null);
      setSelectedSecteur(null);
    } else if (stepIdx === 2) {
      if (!selectedMetier) setSelectedMetier("plombier");
      setSelectedSecteur(null);
    } else if (stepIdx === 3) {
      if (!selectedMetier) setSelectedMetier("plombier");
      if (!selectedSecteur) setSelectedSecteur("Gounghin");
      const matching = artisans
        .filter(a => a.metier === (selectedMetier || "plombier") && a.secteur === (selectedSecteur || "Gounghin") && a.statut === "valide" && a.dispo)
        .sort((a, b) => b.note - a.note);
      setFilteredUSSDArtisans(matching.length > 0 ? matching : [artisans[0]]);
    } else if (stepIdx === 4) {
      if (!chosenUSSDArtisan) {
        setChosenUSSDArtisan(artisans[0]);
      }
    }
  };

  // Helper values for Admin KPI cards
  const stats = useMemo(() => {
    const total = artisans.length;
    const valides = artisans.filter(a => a.statut === "valide").length;
    const enAttente = artisans.filter(a => a.statut === "en_attente").length;
    
    // Weighted rating
    const validWithRatings = artisans.filter(a => a.statut === "valide");
    const avgScore = validWithRatings.length > 0
      ? (validWithRatings.reduce((sum, item) => sum + item.note, 0) / validWithRatings.length).toFixed(1)
      : "4.5";

    return {
      total,
      valides,
      enAttente,
      avgScore,
      revenus: valides * 750 // dynamic multiplication of standard FCFA packages
    };
  }, [artisans]);

  // Filter and search on Artisans screen
  const filteredList = useMemo(() => {
    return artisans.filter(art => {
      const matchTab = artisanFilter === "tous" || art.metier === artisanFilter;
      const matchSearch = art.nom.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          art.secteur.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          art.tel.includes(searchTerm);
      return matchTab && matchSearch;
    });
  }, [artisans, artisanFilter, searchTerm]);

  // Handle validating in a click
  const pendingArtisans = useMemo(() => {
    return artisans.filter(a => a.statut === "en_attente");
  }, [artisans]);

  const renderStars = (note: number) => {
    return (
      <div className="flex items-center gap-0.5" id={`stars-container-${note}`}>
        {[1, 2, 3, 4, 5].map((starValue) => {
          const isFilled = starValue <= note;
          return (
            <Star
              key={starValue}
              size={14}
              className={isFilled ? "fill-amber-500 text-amber-500" : "text-gray-300"}
              id={`star-icon-${starValue}-${note}`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-gray-900" id="main-root">
      {/* === NAVBAR === */}
      <nav className="bg-[#111827] text-white px-4 md:px-8 flex items-center justify-between h-16 sticky top-0 z-[100] border-b border-gray-800 shadow-md" id="app-navbar">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("accueil")} id="nav-logo-wrapper">
          <div className="w-9 h-9 bg-[#C0392B] rounded-lg flex items-center justify-center shadow-inner" id="nav-logo-box">
            <Wrench className="w-5 h-5 text-white" id="nav-logo-icon" />
          </div>
          <div className="flex flex-col md:flex-row md:items-baseline md:gap-1.5" id="nav-brand-text">
            <span className="font-display font-extrabold text-[17px] tracking-tight text-white leading-none">ArtisanConnect</span>
            <span className="font-mono text-xs font-semibold uppercase text-teal-accent leading-none">BF</span>
          </div>
        </div>

        {/* Navigation tabs with rounded fluid pill styled design */}
        <div className="hidden lg:flex items-center gap-1.5 bg-[#1F2937]/50 p-1 rounded-xl border border-gray-800" id="nav-desktop-tabs">
          {[
            { id: "accueil", label: "Accueil", icon: Home },
            { id: "ussd", label: "Démo USSD", icon: Phone },
            { id: "artisans", label: "Artisans", icon: Users },
            { id: "sms", label: "SMS Commandes", icon: MessageSquare },
            { id: "admin", label: "Back-office", icon: Settings },
            { id: "archi", label: "Architecture", icon: Database },
          ].map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-180 cursor-pointer ${
                  isActive
                    ? "bg-white text-[#111827] shadow-sm font-semibold"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
                id={`tab-button-${tab.id}`}
              >
                <IconComponent size={14} id={`tab-icon-${tab.id}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Small Screen Tab Switcher */}
        <div className="lg:hidden flex items-center" id="nav-mobile-wrapper">
          <select
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value as any)}
            className="bg-[#1F2937] text-white text-xs font-semibold font-display py-1.5 px-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#C0392B]"
            id="nav-mobile-select"
          >
            <option value="accueil">🏠 Accueil</option>
            <option value="ussd">📱 Démo USSD</option>
            <option value="artisans">👥 Artisans</option>
            <option value="sms">💬 SMS Commandes</option>
            <option value="admin">⚙️ Back-office</option>
            <option value="archi">💾 Architecture</option>
          </select>
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 md:py-8" id="main-content-wrapper">
        
        {/* === SCREEN 1 : ACCUEIL === */}
        {activeTab === "accueil" && (
          <div className="space-y-8 animate-fade-in" id="screen-accueil">
            {/* HERO SECTION - Immersive Gradient from deep slate to forest dark emerald green with a flag badge */}
            <div className="bg-gradient-to-r from-[#111827] via-[#111827] to-[#1C2E1C] rounded-3xl py-12 px-6 md:px-12 text-center text-white relative overflow-hidden shadow-xl border border-gray-800" id="hero-block">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(13,148,136,0.1),transparent_50%)] pointer-events-none"></div>
              
              {/* Country Badge */}
              <div className="inline-flex items-center gap-2 bg-emerald-950/40 border border-[#27AE60]/30 rounded-full px-4 py-1.5 text-[12px] font-medium text-[#27AE60] mb-6 tracking-wide" id="hero-badge">
                <span className="text-sm">🇧🇫</span> Burkina Faso · Zéro Internet requis · 100% Hors-ligne
              </div>

              {/* Title 2 lines max with keyword colored */}
              <h1 className="text-3xl md:text-5xl lg:text-5xl font-display font-extrabold leading-tight tracking-tight mb-4 max-w-3xl mx-auto" id="hero-title">
                Votre artisan de confiance, <br />
                <span className="text-teal-accent text-gradient bg-clip-text">accessible en un code.</span>
              </h1>

              {/* Description */}
              <p className="font-sans text-gray-300 text-sm md:text-[16px] max-w-2xl mx-auto leading-relaxed mb-8" id="hero-description">
                Connectez peintres, plombiers, électriciens et maçons du Burkina à leurs clients via un simple code USSD gratuit. Conçu sur-mesure pour les zones à faible connectivité.
              </p>

              {/* Big USSD Code Display Card */}
              <div className="inline-flex flex-col md:flex-row items-center gap-4 bg-black/50 border border-white/10 rounded-2xl p-4 px-6 mb-10 shadow-lg backdrop-blur-sm" id="hero-ussd-container">
                <div className="font-mono text-3xl md:text-4xl font-extrabold text-[#F39C12] tracking-wide" id="hero-ussd-code">
                  *123#
                </div>
                <div className="h-px md:h-8 w-12 md:w-px bg-white/20"></div>
                <div className="text-left text-[11px] md:text-xs text-gray-400 space-y-0.5" id="hero-ussd-meta">
                  <p className="font-bold text-gray-300">Code USSD National</p>
                  <p>Disponible sur : Orange · Moov · Telecel</p>
                </div>
              </div>

              {/* Divider vertical styled statistics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-white/10 max-w-4xl mx-auto" id="hero-stats-row">
                <div className="text-center" id="stat-col-1">
                  <div className="font-mono text-2xl md:text-3xl font-bold text-white leading-none">0 FCFA</div>
                  <div className="text-[11px] uppercase tracking-wider text-gray-400 mt-2 font-medium">Frais Client</div>
                </div>
                <div className="hidden md:block w-px h-10 bg-white/10 self-center"></div>
                <div className="text-center" id="stat-col-2">
                  <div className="font-mono text-2xl md:text-3xl font-bold text-[#F39C12] leading-none">72%</div>
                  <div className="text-[11px] uppercase tracking-wider text-gray-400 mt-2 font-medium">Sans Smartphone</div>
                </div>
                <div className="hidden md:block w-px h-10 bg-white/10 self-center"></div>
                <div className="text-center" id="stat-col-3">
                  <div className="font-mono text-2xl md:text-3xl font-bold text-[#27AE60] leading-none">65%</div>
                  <div className="text-[11px] uppercase tracking-wider text-gray-400 mt-2 font-medium">Secteur Informel</div>
                </div>
                <div className="hidden md:block w-px h-10 bg-white/10 self-center"></div>
                <div className="text-center" id="stat-col-4">
                  <div className="font-mono text-2xl md:text-3xl font-bold text-white leading-none">2,5M+</div>
                  <div className="text-[11px] uppercase tracking-wider text-gray-400 mt-2 font-medium">Personnes Visées</div>
                </div>
              </div>
            </div>

            {/* Custom 4-Column Feature Cards with custom-colored top borders */}
            <div id="feature-cards-grid">
              <div className="flex flex-col items-center mb-6">
                <h2 className="text-2xl font-display font-extrabold text-gray-900" id="section-title-features">
                  Fonctionnalités Clés du Service
                </h2>
                <p className="text-xs text-gray-500 mt-1" id="section-subtitle-features">
                  Une architecture légère de mise en relation de bout en bout
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5" id="feature-container">
                {/* 1. Trouver un artisan */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200 border-t-4 border-t-[#0D9488] hover:shadow-md transition-all duration-180" id="card-feature-1">
                  <div className="text-3xl mb-4" id="fea-icon-1">🔍</div>
                  <h3 className="font-display font-bold text-base text-gray-900 mb-2" id="fea-title-1">Trouver un artisan</h3>
                  <p className="font-sans text-xs text-gray-600 leading-relaxed" id="fea-desc-1">
                    L'utilisateur compose le code <strong className="font-mono text-[11px] bg-gray-150 p-0.5 px-1 text-gray-800 rounded">*123#</strong>, sélectionne son domaine d'activité et sa commune pour filtrer les prestataires de sa région en quelques secondes.
                  </p>
                </div>

                {/* 2. Confiance et Étoiles */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200 border-t-4 border-t-[#F39C12] hover:shadow-md transition-all duration-180" id="card-feature-2">
                  <div className="text-3xl mb-4" id="fea-icon-2">⭐</div>
                  <h3 className="font-display font-bold text-base text-gray-900 mb-2" id="fea-title-2">Système de confiance</h3>
                  <p className="font-sans text-xs text-gray-600 leading-relaxed" id="fea-desc-2">
                    Notation des artisans par SMS suite au travail accompli. Notre algorithme exclut automatiquement tout profil dont l'évaluation chute sous 3/5 pour garantir un service d'excellence.
                  </p>
                </div>

                {/* 3. Gestion par SMS */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200 border-t-4 border-t-[#7C3AED] hover:shadow-md transition-all duration-180" id="card-feature-3">
                  <div className="text-3xl mb-4" id="fea-icon-3">📱</div>
                  <h3 className="font-display font-bold text-base text-gray-900 mb-2" id="fea-title-3">Zéro Mobile-Internet</h3>
                  <p className="font-sans text-xs text-gray-600 leading-relaxed" id="fea-desc-3">
                    Aucun smartphone requis. L'artisan bascule sa disponibilité via de simples commandes SMS (comme "DISPO NON") adaptées aux téléphones basiques non-connectés.
                  </p>
                </div>

                {/* 4. Modèle Économique */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200 border-t-4 border-t-[#27AE60] hover:shadow-md transition-all duration-180" id="card-feature-4">
                  <div className="text-3xl mb-4" id="fea-icon-4">💳</div>
                  <h3 className="font-display font-bold text-base text-gray-900 mb-2" id="fea-title-4">Modèle économique</h3>
                  <p className="font-sans text-xs text-gray-600 leading-relaxed" id="fea-desc-4">
                    Gratuit pour les clients. Les artisans souscrivent à un faible abonnement de 500 à 1500 FCFA/mois prélevé directement par crédit de communication sur leur forfait mobile.
                  </p>
                </div>
              </div>
            </div>

            {/* ROADMAP SECTION */}
            <div className="border-t border-gray-200 pt-8" id="roadmap-block">
              <div className="flex flex-col mb-6">
                <h2 className="text-xl font-display font-extrabold text-[#111827]">
                  Feuille de Route & Déploiement
                </h2>
                <p className="text-xs text-gray-500">Chronogramme d'exécution de la plateforme au Burkina Faso</p>
              </div>

              {/* Horizontal roadmap container */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4" id="roadmap-grid">
                {[
                  { phase: "Ph 0 · 2 sem", title: "Cadrage", desc: "Benchmark, spécifications et validation des API opérateurs.", state: "completed", date: "Fini" },
                  { phase: "Ph 1 · 6 sem", title: "MVP & Code", desc: "Développement du prototype USSD, SMS et Back-office admin.", state: "active", date: "En cours" },
                  { phase: "Ph 2 · 4 sem", title: "Phase Pilote", desc: "Déploiement expérimental avec 50 artisans à Ouagadougou.", state: "pending", date: "Sem 9" },
                  { phase: "Ph 3 · 4 sem", title: "Lancement", desc: "Campagne radio locale et partenariat d'intégration réseau.", state: "pending", date: "Sem 13" },
                  { phase: "Ph 4 · 6 mois", title: "Scale-up", desc: "Expansion à Bobo-Dioulasso et Koudougou, 2500+ artisans.", state: "pending", date: "Sem 17" }
                ].map((step, idx) => (
                  <div
                    key={idx}
                    className={`bg-white rounded-xl p-4 border relative transition-all ${
                      step.state === "active"
                        ? "border-[#C0392B] ring-2 ring-[#C0392B]/10 shadow' "
                        : step.state === "completed"
                        ? "border-[#27AE60] bg-[#E8F8EF]/5"
                        : "border-gray-200"
                    }`}
                    id={`roadmap-step-${idx}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                          step.state === "active"
                            ? "bg-[#FDECEA] text-[#C0392B]"
                            : step.state === "completed"
                            ? "bg-[#E8F8EF] text-[#27AE60]"
                            : "bg-gray-100 text-gray-600"
                        }`}
                        id={`roadmap-step-badge-${idx}`}
                      >
                        {step.phase}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400 font-semibold">{step.date}</span>
                    </div>
                    <h4 className="font-display font-bold text-xs text-gray-900 mb-1">{step.title}</h4>
                    <p className="text-[11px] text-gray-500 leading-normal">{step.desc}</p>
                    
                    {step.state === "active" && (
                      <div className="absolute top-2 right-2 flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C0392B] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C0392B]"></span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* === SCREEN 2 : USSD DEMO GENERAL === */}
        {activeTab === "ussd" && (
          <div className="space-y-6 animate-fade-in" id="screen-ussd">
            <div className="flex flex-col" id="ussd-header-labels">
              <h2 className="text-2xl font-display font-extrabold text-gray-900">
                Simulateur de Session USSD
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Visualisez le parcours interactif du client en composant un code ou en naviguant dans les étapes.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="ussd-simulator-grid">
              {/* Phone Frame Box - 4 Columns */}
              <div className="lg:col-span-5 flex justify-center" id="phone-column-box">
                <div className="w-[300px] bg-[#0F172A] border-[4px] border-[#1E293B] rounded-[36px] p-4 relative shadow-2xl shrink-0" id="phone-frame-element">
                  
                  {/* Notch & Top bar indicators */}
                  <div className="w-24 h-4 bg-[#0A0F1D] rounded-full mx-auto mb-3 flex items-center justify-center" id="phone-notch">
                    <div className="w-2 h-2 rounded-full bg-slate-800"></div>
                  </div>

                  {/* Phone Screen Container */}
                  <div className="bg-black rounded-2xl min-h-[380px] p-4 flex flex-col justify-between" id="phone-screen-container">
                    
                    {/* Time & Operator status header */}
                    <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono pb-2 border-b border-white/5 mb-3" id="phone-top-bar">
                      <div className="flex items-center gap-1">
                        <div className="flex gap-[1px] items-end">
                          <span className="w-[3px] h-[3px] bg-[#4ADE80] rounded-[0.5px]"></span>
                          <span className="w-[3px] h-[5px] bg-[#4ADE80] rounded-[0.5px]"></span>
                          <span className="w-[3px] h-[7px] bg-[#4ADE80] rounded-[0.5px]"></span>
                          <span className="w-[3px] h-[9px] bg-[#4ADE80] rounded-[0.5px]"></span>
                        </div>
                        <span className="font-semibold text-[#4ADE80]">Orange BF 3G</span>
                      </div>
                      <span className="text-gray-400 flex items-center gap-1">
                        <Clock size={8} /> 18:41
                      </span>
                    </div>

                    {/* Window title */}
                    <div className="text-center font-mono text-[9px] text-gray-500 uppercase tracking-widest mb-2" id="phone-window-title">
                      {ussdStep === 0 ? "LIGNE COMMUTÉE" : "ARTISANCONNECT BF"}
                    </div>

                    {/* Phone Monitor Content - monospaced font terminal style green */}
                    <div className="flex-1 bg-[#0A0A0A] p-3 rounded-lg border border-white/5 flex flex-col justify-center overflow-auto max-h-[220px]" id="phone-text-box">
                      <p className="font-mono text-xs text-[#4ADE80] whitespace-pre-line leading-relaxed tracking-normal" id="phone-screen-text">
                        {ussdStep === 0 && (
                          `Tapez *123# pour appeler le menu principal.\n\nCode USSD gratuit.`
                        )}
                        {ussdStep === 1 && (
                          `Sélectionner un Métier:\n1. Plombier\n2. Électricien\n3. Maçon\n4. Couturier\n0. Autre`
                        )}
                        {ussdStep === 2 && (
                          `Profession: ${selectedMetier?.toUpperCase() || ""}\n\nChoisissez la commune :\n1. Ouaga 2000\n2. Gounghin\n3. Karpala\n4. Cissin\n5. Nongremassom\n0. Retour`
                        )}
                        {ussdStep === 3 && (
                          `Artisans trouvés (${selectedMetier} à ${selectedSecteur}) :\n\n` + 
                          (filteredUSSDArtisans.length > 0 
                            ? filteredUSSDArtisans.map((art, idx) => `${idx + 1}. ${art.nom.split(" ")[0]} (${art.note}/5)\n    Tél: ${art.tel}`).join("\n")
                            : "Aucun prestataire disponible pour le moment.\n\n") + 
                          `\n0. Retour`
                        )}
                        {ussdStep === 4 && chosenUSSDArtisan && (
                          `Confirmer la demande ?\n` +
                          `Artisan: ${chosenUSSDArtisan.nom}\nMétier: ${chosenUSSDArtisan.metier.toUpperCase()}\nTél: ${chosenUSSDArtisan.tel}\n\n` +
                          `1. Oui, envoyer SMS\n2. Annuler`
                        )}
                        {ussdStep === 5 && (
                          `✅ Demande confirmée !\n\nUn SMS contenant les coordonnées complètes de l'artisan vous a été envoyé d'office.\n\nComposez 1 pour quitter.`
                        )}
                      </p>
                    </div>

                    {/* Phone Input Row */}
                    <div className="mt-4 space-y-2" id="phone-input-wrapper">
                      <div className="flex gap-2" id="phone-input-sub-row">
                        <input
                          type="text"
                          value={ussdInput}
                          onChange={(e) => setUssdInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") processUSSDCommand();
                          }}
                          className="flex-1 bg-slate-950 border border-slate-700 rounded-lg p-2 text-white font-mono text-center text-xs focus:outline-none focus:border-[#C0392B]"
                          placeholder={ussdStep === 0 ? "Ex: *123#" : "Ex: 1, 2..."}
                          id="dialer-typed-input"
                        />
                        <button
                          onClick={processUSSDCommand}
                          className="bg-[#C0392B] hover:bg-[#A93226] text-white px-3.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center cursor-pointer"
                          id="send-ussd-btn"
                        >
                          OK
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* Instructions and step list panel - 7 Columns */}
              <div className="lg:col-span-7 space-y-4" id="steps-column-box">
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200" id="ussd-step-panel">
                  <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
                    <span className="text-xs font-bold uppercase text-gray-500 tracking-wider">
                      Étapes du flux de navigation
                    </span>
                    <button
                      onClick={() => handleJumpToStep(0)}
                      className="text-xs font-bold font-display text-[#C0392B] flex items-center gap-1 float-right cursor-pointer"
                    >
                      <RotateCcw size={12} /> Réinitialiser
                    </button>
                  </div>

                  {/* Vertically interactive workflow indicators */}
                  <div className="space-y-3" id="steps-listing">
                    {[
                      { index: 0, title: "1. Déclenchement du service USSD", desc: "Le client compose le code *123# sur le clavier de son téléphone." },
                      { index: 1, title: "2. Choix du corps de métier", desc: "Filtrage structuré de la base de données : plombiers, électriciens, maçons, couturiers." },
                      { index: 2, title: "3. Choix de la commune/secteurs", desc: "La localisation immédiate est demandée pour raccourcir le trajet de l'intervenant." },
                      { index: 3, title: "4. Présentation des 3 meilleurs profils", desc: "Calcul algorithmique de notre base intégrant la notation active pour lister les meilleurs." },
                      { index: 4, title: "5. Validation de la mise en relation", desc: "Une fois le profil choisi, le système pré-valide et déclenche la communication." },
                      { index: 5, title: "6. Téléchargement du ticket client par SMS", desc: "Le client reçoit les infos par SMS et l'opération de notation est planifiée." }
                    ].map((step) => {
                      const isActive = ussdStep === step.index;
                      return (
                        <div
                          key={step.index}
                          onClick={() => handleJumpToStep(step.index)}
                          className={`p-3.5 rounded-xl border transition-all duration-155 cursor-pointer flex items-start gap-3.5 ${
                            isActive
                              ? "border-[#C0392B] bg-[#FDECEA] border-l-4 border-l-[#C0392B]"
                              : "border-gray-200 bg-white hover:bg-gray-50"
                          }`}
                          id={`user-step-card-${step.index}`}
                        >
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] font-bold ${
                            isActive ? "bg-[#C0392B] text-white" : "bg-gray-100 text-gray-500"
                          }`}>
                            {step.index}
                          </div>
                          <div>
                            <h4 className={`text-xs font-bold ${isActive ? "text-[#C0392B]" : "text-gray-900"}`}>{step.title}</h4>
                            <p className="text-[11px] text-gray-500 leading-normal mt-0.5">{step.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* === SCREEN 3 : ARTISANS DIRECTORY === */}
        {activeTab === "artisans" && (
          <div className="space-y-6 animate-fade-in" id="screen-artisans">
            
            {/* Header section with register button */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" id="directory-head">
              <div className="flex flex-col">
                <h2 className="text-2xl font-display font-extrabold text-gray-900">
                  Annuaire des Artisans Enregistrés
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Base de données locale des prestataires du réseau. Utilisez les filtres ou inscrivez un nouvel artisan.
                </p>
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-[#C0392B] hover:bg-[#A93226] text-white font-semibold text-xs py-2.5 px-5 rounded-xl inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                id="open-register-modal-btn"
              >
                <PlusCircle size={15} /> Inscrire un Artisan
              </button>
            </div>

            {/* Filters panel & Search line */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 space-y-4" id="filters-main-card">
              <div className="flex flex-col md:flex-row gap-3 items-center justify-between" id="search-filter-layout">
                {/* Clean tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto" id="directory-tabs">
                  {[
                    { id: "tous", label: "Tous" },
                    { id: "plombier", label: "Plombiers" },
                    { id: "electricien", label: "Électriciens" },
                    { id: "macon", label: "Maçons" },
                    { id: "couturier", label: "Couturiers" },
                  ].map((tab) => {
                    const count = tab.id === "tous" 
                      ? artisans.length 
                      : artisans.filter(a => a.metier === tab.id).length;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setArtisanFilter(tab.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                          artisanFilter === tab.id
                            ? "bg-[#111827] text-white"
                            : "bg-gray-150 text-gray-600 hover:bg-gray-200"
                        }`}
                        id={`filter-tab-${tab.id}`}
                      >
                        {tab.label} <span className="opacity-60 text-[10px] ml-0.5">({count})</span>
                      </button>
                    );
                  })}
                </div>

                {/* Input Search Search bar */}
                <div className="relative w-full md:w-72" id="search-bar-wrap">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" id="search-bar-icon" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Recherche par nom, secteur, tel..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-[#C0392B] focus:bg-white text-gray-900 font-sans"
                    id="search-input-box"
                  />
                </div>
              </div>
            </div>

            {/* ARTISANS TABLE CARD */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden" id="table-artisans-card">
              <div className="overflow-x-auto" id="table-responsive-wrapper">
                <table className="w-full text-left border-collapse" id="main-artisans-table">
                  <thead>
                    <tr className="bg-[#F3F4F6] text-[#6B7280] label-uppercase text-[10px] font-bold border-b border-gray-200" id="artisans-table-header-row">
                      <th className="px-6 py-4">Nom de l'artisan</th>
                      <th className="px-6 py-4">Corps de métier</th>
                      <th className="px-6 py-4">Secteur</th>
                      <th className="px-6 py-4">Téléphone</th>
                      <th className="px-6 py-4">Note moyenne</th>
                      <th className="px-6 py-4">Disponibilité</th>
                      <th className="px-6 py-4">Statut Administratif</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100" id="artisans-table-body">
                    {filteredList.length > 0 ? (
                      filteredList.map((artisan) => (
                        <tr key={artisan.id} className="hover:bg-[#F9FAFB] transition-colors duration-100" id={`artisan-tr-${artisan.id}`}>
                          <td className="px-6 py-4 font-display font-semibold text-xs text-gray-950">
                            {artisan.nom}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1.5 bg-teal-light text-[#0D9488] px-2.5 py-1 rounded-full text-[11px] font-bold capitalize" id={`metier-badge-${artisan.id}`}>
                              {artisan.metier === "plombier" ? "🔧 Plombier" :
                               artisan.metier === "electricien" ? "⚡ Électricien" :
                               artisan.metier === "macon" ? "🧱 Maçon" : "✂️ Couturier"}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-xs font-medium text-gray-600">
                            {artisan.secteur}
                          </td>
                          <td className="px-6 py-4 font-mono text-[11px] font-semibold text-gray-800">
                            {artisan.tel}
                          </td>
                          <td className="px-6 py-4" id={`rating-cell-${artisan.id}`}>
                            <div className="flex items-center gap-1.5" id={`rating-wrap-${artisan.id}`}>
                              {renderStars(artisan.note)}
                              <span className="font-mono text-[10px] text-gray-500 font-bold">({artisan.note}/5)</span>
                            </div>
                          </td>
                          <td className="px-6 py-4" id={`dispo-cell-${artisan.id}`}>
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              artisan.dispo 
                                ? "bg-emerald-50 text-[#27AE60]" 
                                : "bg-[#FEF9EC] text-[#F39C12]"
                            }`}>
                              <span className={`h-1.5 w-1.5 rounded-full ${artisan.dispo ? "bg-[#27AE60]" : "bg-[#F39C12]"}`}></span>
                              {artisan.dispo ? "Disponible" : "Occupé"}
                            </span>
                          </td>
                          <td className="px-6 py-4" id={`statut-cell-${artisan.id}`}>
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              artisan.statut === "valide" 
                                ? "bg-emerald-50 text-[#27AE60]" 
                                : artisan.statut === "en_attente"
                                ? "bg-[#FEF9EC] text-[#F39C12]"
                                : "bg-[#FDECEA] text-[#C0392B]"
                            }`}>
                              {artisan.statut === "valide" && "✓ Validé"}
                              {artisan.statut === "en_attente" && "⏳ En attente"}
                              {artisan.statut === "suspendu" && "🛑 Suspendu"}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr id="no-artisans-row">
                        <td colSpan={7} className="px-6 py-12 text-center text-xs text-gray-400">
                          <AlertTriangle className="mx-auto w-8 h-8 text-gray-300 mb-2" />
                          Aucun artisan trouvé ne correspond à vos critères de recherche.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Inscribe Artisan Modal Wrapper - Normal Flow simulated correctly */}
            {isModalOpen && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-[999]" id="register-artisan-modal">
                <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-gray-100 animate-slide-up" id="modal-box">
                  <div className="bg-[#111827] text-white p-5 flex items-center justify-between" id="modal-header">
                    <div className="flex items-center gap-2">
                      <Wrench className="w-5 h-5 text-teal-accent" />
                      <h3 className="font-display font-extrabold text-sm uppercase">Inscrire un Nouvel Artisan</h3>
                    </div>
                    <button 
                      onClick={() => setIsModalOpen(false)}
                      className="text-gray-400 hover:text-white cursor-pointer"
                      id="close-modal-top-btn"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <form onSubmit={handleCreateArtisanFromModal} className="p-6 space-y-4" id="modal-form">
                    <div className="space-y-1" id="form-group-name">
                      <label className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">
                        Nom complet de l'artisan
                      </label>
                      <input
                        type="text"
                        required
                        value={newArtisan.nom}
                        onChange={(e) => setNewArtisan({ ...newArtisan, nom: e.target.value })}
                        placeholder="Ex: Amadou SAWADOGO"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-[#C0392B] text-gray-900"
                        id="form-input-name"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4" id="form-grid-row-1">
                      <div className="space-y-1" id="form-group-profession">
                        <label className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">
                          Corps de métier
                        </label>
                        <select
                          value={newArtisan.metier}
                          onChange={(e) => setNewArtisan({ ...newArtisan, metier: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-[#C0392B] text-gray-900"
                          id="form-select-profession"
                        >
                          <option value="plombier">Plombier</option>
                          <option value="electricien">Électricien</option>
                          <option value="macon">Maçon</option>
                          <option value="couturier">Couturier</option>
                        </select>
                      </div>

                      <div className="space-y-1" id="form-group-sector">
                        <label className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">
                          Commune / Secteur
                        </label>
                        <select
                          value={newArtisan.secteur}
                          onChange={(e) => setNewArtisan({ ...newArtisan, secteur: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-[#C0392B] text-gray-900"
                          id="form-select-sector"
                        >
                          <option value="Ouaga 2000">Ouaga 2000</option>
                          <option value="Gounghin">Gounghin</option>
                          <option value="Karpala">Karpala</option>
                          <option value="Cissin">Cissin</option>
                          <option value="Nongremassom">Nongremassom</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1" id="form-group-phone">
                      <label className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">
                        Numéro de Téléphone (Orange/Moov/Telecel)
                      </label>
                      <input
                        type="tel"
                        required
                        value={newArtisan.tel}
                        onChange={(e) => setNewArtisan({ ...newArtisan, tel: e.target.value })}
                        placeholder="Ex: 70 12 34 56"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 p-3 text-xs focus:outline-none focus:border-[#C0392B] text-gray-900"
                        id="form-input-phone"
                      />
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-[11px] text-[#F39C12] leading-normal" id="form-warning-info">
                      ⚠️ L'inscription d'un artisan par ce formulaire requiert une validation finale par l'équipe administrative via l'ordinateur central (onglet <strong>Back-office</strong>).
                    </div>

                    <div className="flex gap-2 justify-end pt-3 border-t border-gray-100" id="form-actions-row">
                      <button
                        type="button"
                        onClick={() => setIsModalOpen(false)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs py-2 px-4 rounded-xl transition"
                        id="cancel-modal-btn"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        className="bg-[#C0392B] hover:bg-[#A93226] text-white font-semibold text-xs py-2 px-5 rounded-xl shadow-sm transition cursor-pointer"
                        id="submit-modal-btn"
                      >
                        Créer le profil
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

          </div>
        )}

        {/* === SCREEN 4 : SMS COMMANDS SIMULATOR === */}
        {activeTab === "sms" && (
          <div className="space-y-6 animate-fade-in" id="screen-sms">
            <div className="flex flex-col" id="sms-header-labels">
              <h2 className="text-2xl font-display font-extrabold text-gray-900">
                Commandes SMS & Téléphone Artisans
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                La plateforme est auto-gérable à distance par SMS. Observez la syntaxe des commandes possibles ou simulez un échange.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="sms-main-layout">
              {/* Commands guide checklist - 6 Columns */}
              <div className="lg:col-span-6 space-y-4" id="sms-syntax-guide-column">
                <h3 className="font-display font-bold text-base text-gray-800" id="sms-guide-title">
                  Syntaxe des Commandes SMS (Service 1234)
                </h3>

                <div className="space-y-3" id="sms-guide-cards-stack">
                  {/* INSCRIRE */}
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 border-l-[3px] border-l-[#0D9488]" id="syntax-card-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold text-[#0D9488] bg-teal-light p-1 px-2.5 rounded-md">
                        INSCRIRE
                      </span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-100 px-1.5 py-0.5 rounded">
                        Inscription
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-gray-700 bg-gray-50 p-1.5 px-2.5 rounded border border-gray-100">
                      INSCRIRE [Métier] [Secteur] [Prénom NOM]
                    </p>
                    <p className="text-[11px] text-gray-500 mt-2">
                      Exemple : <span className="italic">INSCRIRE Plombier Gounghin Ibrahim SAWADOGO</span>
                    </p>
                  </div>

                  {/* DISPO OUI/NON */}
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 border-l-[3px] border-l-[#27AE60]" id="syntax-card-2">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold text-[#27AE60] bg-emerald-50 p-1 px-2.5 rounded-md">
                        DISPO OUI / DISPO NON
                      </span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-100 px-1.5 py-0.5 rounded">
                        Visibilité
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-600">
                      Permet à l'artisan d'activer ou désactiver temporairement sa présence dans les listes de recherche clients lors d'un déplacement ou d'un congé.
                    </p>
                  </div>

                  {/* EVAL */}
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 border-l-[3px] border-l-[#F39C12]" id="syntax-card-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold text-[#F39C12] bg-[#FEF9EC] p-1 px-2.5 rounded-md">
                        EVAL
                      </span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-100 px-1.5 py-0.5 rounded">
                        Évaluation
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-gray-700 bg-gray-50 p-1.5 px-2.5 rounded border border-gray-100">
                      EVAL [PrénomArtisan] [Note 1 à 5]
                    </p>
                    <p className="text-[11px] text-gray-500 mt-2">
                      Exemple : <span className="italic">EVAL Ibrahim 5</span>. Envoyé par le client après le travail de réparation.
                    </p>
                  </div>

                  {/* MONPROFIL */}
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 border-l-[3px] border-l-gray-400" id="syntax-card-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold text-gray-600 bg-gray-100 p-1 px-2.5 rounded-md">
                        MONPROFIL
                      </span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-100 px-1.5 py-0.5 rounded">
                        Statistiques
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-600">
                      L'artisan consulte à tout moment sa note moyenne pondérée et son solde d'abonnement actif.
                    </p>
                  </div>
                </div>
              </div>

              {/* Live interactive phone Chat screen - 6 Columns */}
              <div className="lg:col-span-6 flex flex-col" id="sms-chat-column">
                <h3 className="font-display font-bold text-base text-gray-800 mb-3" id="chat-column-title">
                  Messagerie SMS Interactive (Serveur 1234)
                </h3>

                <div className="bg-gray-100 rounded-2xl p-4 border border-gray-200 flex flex-col h-[400px]" id="chat-frame-box">
                  {/* Chat messages viewport */}
                  <div className="flex-1 space-y-3.5 overflow-y-auto pr-1" id="chat-viewport">
                    {smsMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex gap-2 w-full ${msg.isUser ? "justify-end text-right" : "justify-start text-left"}`}
                        id={`chat-msg-element-${msg.id}`}
                      >
                        {!msg.isUser && (
                          <div className="w-7 h-7 bg-[#111827] text-white rounded-full flex items-center justify-center text-[9px] font-mono shrink-0 mt-2">
                            1234
                          </div>
                        )}
                        <div className="max-w-[80%]">
                          <span className="block text-[10px] text-gray-400 font-semibold mb-0.5 font-display">
                            {msg.sender === "Vous" ? `Vous · ${msg.time}` : `Serveur · ${msg.time}`}
                          </span>
                          <div
                            className={`p-3 rounded-2xl text-xs font-sans leading-relaxed shadow-xs whitespace-pre-line inline-block ${
                              msg.isUser
                                ? "bg-[#C0392B] text-white rounded-tr-none text-left"
                                : "bg-white text-gray-950 border border-gray-200 rounded-tl-none text-left"
                            }`}
                            id={`bubble-${msg.id}`}
                          >
                            {msg.text}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input text-area */}
                  <div className="border-t border-gray-200 pt-3 mt-3 flex gap-2" id="chat-controls-bar">
                    <input
                      type="text"
                      value={smsInput}
                      onChange={(e) => setSmsInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSendSMS();
                      }}
                      placeholder="Saisissez une commande (ex: DISPO OUI)"
                      className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-900 font-sans focus:outline-none focus:border-[#C0392B]"
                      id="chat-user-textbox"
                    />
                    <button
                      onClick={handleSendSMS}
                      className="bg-[#C0392B] hover:bg-[#A93226] text-white w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-sm grow-0 shrink-0"
                      id="chat-send-trigger"
                    >
                      <Send size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* === SCREEN 5 : BACK-OFFICE ADMIN === */}
        {activeTab === "admin" && (
          <div className="space-y-8 animate-fade-in" id="screen-admin">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" id="admin-head-block">
              <div className="flex flex-col">
                <h2 className="text-2xl font-display font-extrabold text-gray-900">
                  Console d'Administration & Back-office
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Tableau de bord de pilotage d'ArtisanConnect BF. Validation de la base de données.
                </p>
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-[#27AE60] rounded-full px-3.5 py-1 text-xs font-bold border border-emerald-200 shadow-xs" id="admin-status-pill">
                  <span className="h-2 w-2 rounded-full bg-[#27AE60] animate-pulse"></span>
                  Serveur Opérationnel
                </span>
              </div>
            </div>

            {/* Admin KPI stats row - 6 columns based on criteria */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" id="admin-kpis-grid">
              
              {/* 1. Artisans inscrits */}
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200" id="kpi-art-total">
                <div className="w-8 h-8 rounded-lg bg-teal-light text-teal-accent flex items-center justify-center font-bold text-sm mb-3">
                  <Wrench size={16} />
                </div>
                <div className="font-mono text-2xl font-bold tracking-tight text-gray-950 leading-none">
                  {stats.total}
                </div>
                <p className="text-[11px] text-gray-400 mt-1.5 uppercase font-bold tracking-wide">
                  Artisans inscrits
                </p>
              </div>

              {/* 2. Artisans validés */}
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200" id="kpi-art-validated">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm mb-3">
                  <CheckCircle2 size={16} />
                </div>
                <div className="font-mono text-2xl font-bold tracking-tight text-gray-950 leading-none">
                  {stats.valides}
                </div>
                <p className="text-[11px] text-gray-400 mt-1.5 uppercase font-bold tracking-wide">
                  Profils Validés
                </p>
              </div>

              {/* 3. En attente de validation */}
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200" id="kpi-art-pending">
                <div className="w-8 h-8 rounded-lg bg-[#FEF9EC] text-[#F39C12] flex items-center justify-center font-bold text-sm mb-3">
                  <Clock size={16} />
                </div>
                <div className="font-mono text-2xl font-bold tracking-tight text-red border-amber-400 text-[#F39C12] leading-none animate-pulse">
                  {stats.enAttente}
                </div>
                <p className="text-[11px] text-gray-400 mt-1.5 uppercase font-bold tracking-wide">
                  En Attente (⏳)
                </p>
              </div>

              {/* 4. Requêtes USSD ce mois */}
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200" id="kpi-art-requests">
                <div className="w-8 h-8 rounded-lg bg-[#FDECEA] text-[#C0392B] flex items-center justify-center font-bold text-sm mb-3">
                  <Phone size={16} />
                </div>
                <div className="font-mono text-2xl font-bold tracking-tight text-gray-950 leading-none">
                  1 842
                </div>
                <p className="text-[11px] text-gray-400 mt-1.5 uppercase font-bold tracking-wide">
                  Appels USSD /mois
                </p>
              </div>

              {/* 5. Note globale */}
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200" id="kpi-art-avg-score">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm mb-3">
                  <Star size={16} />
                </div>
                <div className="font-mono text-2xl font-bold tracking-tight text-gray-950 leading-none">
                  {stats.avgScore}/5
                </div>
                <p className="text-[11px] text-gray-400 mt-1.5 uppercase font-bold tracking-wide">
                  Note Moyenne
                </p>
              </div>

              {/* 6. Revenus FCFA */}
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200" id="kpi-art-revenue">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm mb-3">
                  <span className="text-xs font-bold">CFA</span>
                </div>
                <div className="font-mono text-xl font-bold tracking-tight text-gray-950 leading-none">
                  {stats.revenus.toLocaleString("fr-FR")} <span className="text-[9px] font-sans font-normal text-gray-500">FCFA</span>
                </div>
                <p className="text-[11px] text-gray-400 mt-1.5 uppercase font-bold tracking-wide">
                  Revenus Estimés
                </p>
              </div>
            </div>

            {/* Graphs row: USSD query bars + Pie division style breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="graphs-grid-row">
              {/* USSD queries bar chart - 7 columns */}
              <div className="lg:col-span-8 bg-white rounded-3xl p-5 shadow-sm border border-gray-200" id="chart-queries-box">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Volume d'Appels USSD — 30 derniers jours
                  </h3>
                  <div className="text-[11px] text-[#27AE60] bg-[#E8F8EF] p-1 px-2.5 rounded-full font-bold">
                    ▲ +18.4% de croissance hebdomadaire
                  </div>
                </div>

                {/* Styled bars */}
                <div className="h-32 flex items-end gap-[3px] border-b border-gray-150 pb-2 pt-4 px-1" id="chart-bars-viewport">
                  {[
                    18, 22, 17, 34, 45, 52, 48, 62, 59, 78, 65, 87, 72, 91, 84, 99, 102, 95, 115, 108, 124, 131, 119, 135, 128, 142, 155, 148, 162, 175
                  ].map((val, idx) => {
                    // Maximum bar coloring highlighted in rouge-bf
                    const isMax = val === 175;
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center group relative h-full justify-end" id={`bar-item-${idx}`}>
                        <div
                          style={{ height: `${(val / 175) * 100}%` }}
                          className={`w-full rounded-xs transition-all duration-300 ${
                            isMax 
                              ? "bg-[#C0392B]" 
                              : "bg-[#0D9488] opacity-80 hover:opacity-100"
                          }`}
                          id={`bar-vis-${idx}`}
                        ></div>
                        {/* Tooltip dynamic hover */}
                        <div className="absolute bottom-full mb-1 bg-gray-900 text-white font-mono text-[9px] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition duration-150 pointer-events-none z-10" id={`bar-tooltip-${idx}`}>
                          {val} reqs
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {/* Dates labels row */}
                <div className="flex items-center justify-between text-[11px] text-gray-400 mt-2 font-mono font-semibold" id="chart-labels-dates">
                  <span>01 Mai</span>
                  <span>15 Mai</span>
                  <span>30 Mai</span>
                </div>
              </div>

              {/* Pie division métiers progress card - 4 columns */}
              <div className="lg:col-span-4 bg-white rounded-3xl p-5 shadow-sm border border-gray-200" id="pie-breakdown-box">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-6" id="pie-box-title">
                  Répartition par Corps de Métier
                </h3>

                <div className="space-y-4" id="pie-rows-wrap">
                  {[
                    { label: "Plomberie", count: artisans.filter(a => a.metier === "plombier").length, color: "bg-[#0D9488]" },
                    { label: "Électricité", count: artisans.filter(a => a.metier === "electricien").length, color: "bg-[#F39C12]" },
                    { label: "Maçonnerie", count: artisans.filter(a => a.metier === "macon").length, color: "bg-[#7C3AED]" },
                    { label: "Couturier & Design", count: artisans.filter(a => a.metier === "couturier").length, color: "bg-[#27AE60]" },
                  ].map((item, idx) => {
                    const percentage = Math.round((item.count / artisans.length) * 100) || 0;
                    return (
                      <div key={idx} className="space-y-1.5" id={`pie-item-${idx}`}>
                        <div className="flex items-center justify-between text-xs" id={`pie-item-meta-${idx}`}>
                          <span className="font-bold text-gray-800 font-display">{item.label}</span>
                          <span className="font-mono font-bold text-gray-500">{item.count} ({percentage}%)</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden" id={`pie-item-bar-bg-${idx}`}>
                          <div
                            style={{ width: `${percentage}%` }}
                            className={`h-full ${item.color} rounded-full`}
                            id={`pie-item-bar-filled-${idx}`}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* validation requests table */}
            <div className="border-t border-gray-200 pt-6" id="admin-pending-approvals-box">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-extrabold text-base text-gray-900" id="approvals-box-title">
                  Artisans en Attente de Validation Administrative ({pendingArtisans.length})
                </h3>
                <span className="text-[11px] font-semibold text-gray-400 bg-gray-100 p-1 px-2.5 rounded-full uppercase tracking-wider">
                  Postes de Vérification
                </span>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden" id="pending-table-panel">
                <div className="overflow-x-auto" id="pending-table-scroll-wrapper">
                  <table className="w-full text-left border-collapse" id="pending-table">
                    <thead>
                      <tr className="bg-[#F3F4F6] text-[#6B7280] label-uppercase text-[10px] font-bold border-b border-gray-200" id="pending-table-header">
                        <th className="px-6 py-4">Nom de l'artisan</th>
                        <th className="px-6 py-4">Métier soumis</th>
                        <th className="px-6 py-4">Secteur / Commune</th>
                        <th className="px-6 py-4">Numéro Mobile</th>
                        <th className="px-6 py-4 text-right">Actions de modération</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100" id="pending-table-body">
                      {pendingArtisans.length > 0 ? (
                        pendingArtisans.map((artisan) => (
                          <tr key={artisan.id} className="hover:bg-slate-50 transition-colors" id={`pending-tr-${artisan.id}`}>
                            <td className="px-6 py-4 font-display font-bold text-xs text-gray-950">
                              {artisan.nom}
                            </td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider" id={`pending-metier-${artisan.id}`}>
                                {artisan.metier}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-xs font-semibold text-gray-600">
                              {artisan.secteur}
                            </td>
                            <td className="px-6 py-4 font-mono text-[11px] font-semibold text-gray-700">
                              {artisan.tel}
                            </td>
                            <td className="px-6 py-4 text-right" id={`pending-actions-${artisan.id}`}>
                              <div className="flex gap-2 justify-end">
                                <button
                                  onClick={() => handleApprove(artisan.id)}
                                  className="bg-[#27AE60] hover:bg-[#219653] text-white font-bold text-[11px] py-1 px-3 rounded-lg flex items-center gap-1 shadow-sm transition-all cursor-pointer"
                                  id={`approve-btn-${artisan.id}`}
                                >
                                  <Check size={11} /> Autoriser
                                </button>
                                <button
                                  onClick={() => handleReject(artisan.id)}
                                  className="bg-[#C0392B] hover:bg-[#A93226] text-white font-bold text-[11px] py-1 px-3 rounded-lg flex items-center gap-1 shadow-sm transition-all cursor-pointer"
                                  id={`reject-btn-${artisan.id}`}
                                >
                                  <X size={11} /> Rejeter
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr id="empty-approvals-row">
                          <td colSpan={5} className="px-6 py-12 text-center text-xs text-gray-500 font-sans">
                            <CheckCircle2 className="mx-auto w-8 h-8 text-[#27AE60] mb-2" />
                            Tous les artisans inscrits ont été vérifiés et validés avec succès !
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* === SCREEN 6 : ARCHITECTURE TECH === */}
        {activeTab === "archi" && (
          <div className="space-y-8 animate-fade-in" id="screen-archi">
            <div className="flex flex-col" id="archi-head-labels">
              <h2 className="text-2xl font-display font-extrabold text-gray-900">
                Architecture Technique et Base de Données
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                La stack technique complète est basée sur Python, PostgreSQL et la passerelle SMS de l'opérateur local.
              </p>
            </div>

            {/* main component layout cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="archi-cards-grid">
              {/* Stack items - Left column */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200" id="archi-left-card">
                <h3 className="font-display font-bold text-base text-gray-900 mb-4 inline-flex items-center gap-2" id="left-card-title">
                  <span className="p-1 bgColor bg-teal-light text-teal-accent rounded-lg">🧩</span> Composants de la Stack
                </h3>

                <div className="space-y-4" id="stack-items-list">
                  {/* Python */}
                  <div className="flex items-start gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100" id="stack-item-1">
                    <div className="text-3xl shrink-0 mt-0.5">🐍</div>
                    <div>
                      <h4 className="font-display font-bold text-xs text-gray-900">Backend Python (Flask / FastAPI)</h4>
                      <p className="text-[11px] text-gray-500 leading-relaxed mt-0.5">
                        Centralise les requêtes USSD entrantes et gère le parsing des messages SMS en provenance du service national d'itinérance.
                      </p>
                    </div>
                  </div>

                  {/* Africa's Talking */}
                  <div className="flex items-start gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100" id="stack-item-2">
                    <div className="text-3xl shrink-0 mt-0.5">📡</div>
                    <div>
                      <h4 className="font-display font-bold text-xs text-gray-900">Passerelle Africa’s Talking BF</h4>
                      <p className="text-[11px] text-gray-500 leading-relaxed mt-0.5">
                        Passerelle de télécommunication physique fournissant le canal USSD et l'API d'envoi de tickets SMS en temps-réel aux opérateurs.
                      </p>
                    </div>
                  </div>

                  {/* Postgres */}
                  <div className="flex items-start gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100" id="stack-item-3">
                    <div className="text-3xl shrink-0 mt-0.5">🗄️</div>
                    <div>
                      <h4 className="font-display font-bold text-xs text-gray-900">PostgreSQL Cloud Database</h4>
                      <p className="text-[11px] text-gray-500 leading-relaxed mt-0.5">
                        Stocke les artisans, les notes moyennes, l'état de disponibilité instantané, et l'historique complet des évaluations.
                      </p>
                    </div>
                  </div>

                  {/* Host cloud */}
                  <div className="flex items-start gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-150" id="stack-item-4">
                    <div className="text-3xl shrink-0 mt-0.5">☁️</div>
                    <div>
                      <h4 className="font-display font-bold text-xs text-gray-900">Hébergement Render Cloud </h4>
                      <p className="text-[11px] text-gray-500 leading-relaxed mt-0.5">
                        Déploiement continu automatisé garantissant un fonctionnement 24h/24 sans nécessiter d'infrastructure physique locale onéreuse.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Flow - Right column */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200" id="archi-right-card">
                <h3 className="font-display font-bold text-base text-gray-900 mb-4 inline-flex items-center gap-2" id="right-card-title">
                  <span className="p-1 bgColor bg-[#FEF9EC] text-[#F39C12] rounded-lg">🔄</span> Flux de Données Interactif
                </h3>

                <div className="space-y-2.5 font-sans" id="flux-items-list">
                  <div className="bg-teal-light text-[#0D9488] p-2.5 rounded-xl text-xs font-semibold flex justify-between items-center whitespace-normal" id="flux-item-1">
                    <span>📱 Le client compose le code *123#</span>
                    <span className="font-mono text-[9px] bg-white px-2 py-0.5 rounded text-gray-600 uppercase font-bold">1</span>
                  </div>
                  <div className="text-center text-xs text-gray-400 font-bold" id="flux-arrow-1">↓ Requête HTTP POST (Africa's Talking JSON)</div>
                  
                  <div className="bg-[#FEF9EC] text-[#F39C12] p-2.5 rounded-xl text-xs font-semibold flex justify-between items-center whitespace-normal" id="flux-item-2">
                    <span>🐍 Le serveur Python/Flask décode l'état de session</span>
                    <span className="font-mono text-[9px] bg-white px-2 py-0.5 rounded text-gray-600 uppercase font-bold">2</span>
                  </div>
                  <div className="text-center text-xs text-gray-400 font-bold" id="flux-arrow-2">↓ Requête SQL SELECT filtrée par secteur</div>
                  
                  <div className="bg-indigo-50 text-indigo-600 p-2.5 rounded-xl text-xs font-semibold flex justify-between items-center whitespace-normal" id="flux-item-3">
                    <span>🗄️ Extraction des 3 artisans les mieux notés</span>
                    <span className="font-mono text-[9px] bg-white px-2 py-0.5 rounded text-gray-600 uppercase font-bold">3</span>
                  </div>
                  <div className="text-center text-xs text-gray-400 font-bold" id="flux-arrow-3">↓ Réponse HTTP formatée encodée en USSD</div>
                  
                  <div className="bg-emerald-50 text-[#27AE60] p-2.5 rounded-xl text-xs font-semibold flex justify-between items-center whitespace-normal" id="flux-item-4">
                    <span>📲 Affichage à l'écran du mobile + Expédition automatique du ticket</span>
                    <span className="font-mono text-[9px] bg-white px-2 py-0.5 rounded text-gray-600 uppercase font-bold">4</span>
                  </div>
                </div>
              </div>

              {/* Répartition par Spécialité (Pie Chart de la base d'artisans) - Right column */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between" id="archi-piechart-card">
                <div>
                  <h3 className="font-display font-bold text-base text-gray-900 mb-2 inline-flex items-center gap-2" id="piechart-card-heading">
                    <span className="p-1 bgColor bg-[#E8F8EF] text-[#27AE60] rounded-lg">📊</span> Répartition des Métiers
                  </h3>
                  <p className="text-xs text-gray-500 mb-6 font-sans leading-relaxed">
                    Visualisation graphique interactive de la répartition de nos artisans sur le terrain. Survolez ou cliquez sur une spécialité pour analyser sa proportion en direct.
                  </p>
                </div>

                <div className="flex-1 flex items-center justify-center py-2" id="piechart-box-body">
                  <ArtisansPieChart artisans={artisans} />
                </div>
              </div>
            </div>

            {/* DB Schema diagram section - font IBM Plex Mono */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 space-y-4" id="db-schema-block">
              <h3 className="font-display font-bold text-base text-gray-900 border-b border-gray-100 pb-3" id="db-schema-title">
                Schémas Relatifs des Tables d'Entités PostgreSQL
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" id="sql-tables-grid">
                
                {/* 1. TABLE artisans */}
                <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200" id="sql-table-1">
                  <div className="bg-[#0D9488] text-white p-2.5 font-mono text-[11px] font-bold tracking-tight text-center">
                    TABLE artisans
                  </div>
                  <div className="p-3 font-mono text-[10px] text-gray-600 space-y-1 bg-white" id="sql-cols-1">
                    <p><strong className="text-gray-900">🔑 id</strong> : BIGSERIAL PK</p>
                    <p><strong className="text-gray-900">nom</strong> : VARCHAR(100)</p>
                    <p><strong className="text-gray-900">telephone</strong> : VARCHAR(15)</p>
                    <p><strong className="text-gray-900">metier</strong> : VARCHAR(30)</p>
                    <p><strong className="text-gray-900">secteur</strong> : VARCHAR(50)</p>
                    <p><strong className="text-gray-900">note_moy</strong> : FLOAT (Default 5)</p>
                    <p><strong className="text-gray-900">dispo</strong> : BOOLEAN (OUI)</p>
                    <p><strong className="text-gray-900">valide</strong> : BOOLEAN (NON)</p>
                    <p><strong className="text-gray-900">date_ins</strong> : TIMESTAMP</p>
                  </div>
                </div>

                {/* 2. TABLE evaluations */}
                <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200" id="sql-table-2">
                  <div className="bg-[#F39C12] text-white p-2.5 font-mono text-[11px] font-bold tracking-tight text-center">
                    TABLE evaluations
                  </div>
                  <div className="p-3 font-mono text-[10px] text-gray-600 space-y-1 bg-white" id="sql-cols-2">
                    <p><strong className="text-gray-900">🔑 id</strong> : BIGSERIAL PK</p>
                    <p><strong className="text-gray-900">artisan_id</strong> : BIGINT FK</p>
                    <p><strong className="text-gray-900">client_tel</strong> : VARCHAR(15)</p>
                    <p><strong className="text-gray-900">note</strong> : INT (1 à 5)</p>
                    <p><strong className="text-gray-900">date_ev</strong> : TIMESTAMP</p>
                  </div>
                </div>

                {/* 3. TABLE sessions_ussd */}
                <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200" id="sql-table-3">
                  <div className="bg-[#7C3AED] text-white p-2.5 font-mono text-[11px] font-bold tracking-tight text-center">
                    TABLE sessions_ussd
                  </div>
                  <div className="p-3 font-mono text-[10px] text-gray-600 space-y-1 bg-white" id="sql-cols-3">
                    <p><strong className="text-gray-900">🔑 id</strong> : BIGSERIAL PK</p>
                    <p><strong className="text-gray-900">session_id</strong> : VARCHAR(50)</p>
                    <p><strong className="text-gray-900">client_tel</strong> : VARCHAR(15)</p>
                    <p><strong className="text-gray-900">etape_actuelle</strong> : INT</p>
                    <p><strong className="text-gray-900">metier_temp</strong> : VARCHAR</p>
                    <p><strong className="text-gray-900">secteur_temp</strong> : VARCHAR</p>
                  </div>
                </div>

                {/* 4. TABLE requetes_clients */}
                <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200" id="sql-table-4">
                  <div className="bg-[#27AE60] text-white p-2.5 font-mono text-[11px] font-bold tracking-tight text-center">
                    TABLE requetes_clients
                  </div>
                  <div className="p-3 font-mono text-[10px] text-gray-600 space-y-1 bg-white" id="sql-cols-4">
                    <p><strong className="text-gray-900">🔑 id</strong> : BIGSERIAL PK</p>
                    <p><strong className="text-gray-900">client_tel</strong> : VARCHAR(15)</p>
                    <p><strong className="text-gray-900">metier_choisi</strong> : VARCHAR</p>
                    <p><strong className="text-gray-900">secteur_choisi</strong> : VARCHAR</p>
                    <p><strong className="text-gray-900">art_contact_id</strong> : BIGINT FK</p>
                    <p><strong className="text-gray-900">date_req</strong> : TIMESTAMP</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </main>

      {/* === FOOTER === */}
      <footer className="bg-[#111827] text-gray-400 py-6 text-center text-xs mt-12 border-t border-gray-800" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 space-y-1" id="footer-text-stack">
          <p>© 2026 ArtisanConnect BF. Tous droits réservés.</p>
          <p className="text-gray-500">
            Conçu sous les directives strictes de modération et d'optimisation d'affichage pour le Burkina Faso.
          </p>
        </div>
      </footer>
    </div>
  );
}
