import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function NotFound() {
  const {language}=useLanguage(); const es=language==='es';
  return <section className="min-h-[75vh] flex flex-col justify-center items-center text-center p-8 gap-4"><p className="text-[#0171DC] font-black text-7xl">404</p><h1 className="text-3xl font-black">{es?'Esta página se perdió':'This page got lost'}</h1><p>{es?'La ruta no existe, pero todavía hay mucho por explorar.':'This route does not exist, but there is still plenty to explore.'}</p><Link to="/" className="btn bg-[#0171DC] text-white">{es?'Volver al inicio':'Back to home'}</Link></section>;
}
