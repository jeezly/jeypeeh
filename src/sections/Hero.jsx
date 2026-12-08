import { useLanguage } from '../context/LanguageContext.jsx';

const icons = {
  github: 'M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49v-1.91c-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.93.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0112 6.96c.85 0 1.7.11 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.71 1.03 1.63 1.03 2.75 0 3.95-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9v2.32c0 .27.18.59.69.49A10.05 10.05 0 0022 12.26C22 6.58 17.52 2 12 2z',
  linkedin: 'M6.5 6.5a2 2 0 110-4 2 2 0 010 4zM5 21h3V9H5v12zm5 0h3v-6.2c0-1.6.3-3.1 2.3-3.1 1.9 0 1.9 1.8 1.9 3.2V21h3v-6.7c0-3.3-.7-5.9-4.6-5.9-1.5 0-2.9 1.1-3.5 2.2V9H10z',
  mail: 'M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z',
};

import './hero.css';

export default function Hero({ onWork }) {
  const { language } = useLanguage();
  const es = language === 'es';
  const cv = es ? '/CV_GarciaHernandezJuanPablo.pdf' : '/Resume_GarciaHernandezJuanPablo.pdf';
  return <section className="jp-hero" aria-labelledby="hero-title">
    <div className="jp-hero-stage">
    <div className="jp-hero-photo"><img src="/img/about/hero.jpg" alt="" fetchPriority="high" decoding="async"/></div>
    <div className="jp-hero-shade" aria-hidden="true"/>
    <div className="jp-hero-inner">
      <div className="jp-hero-copy">
        <p className="jp-hero-status"><span aria-hidden="true"/> {es?'Disponible para trabajar':'Open to work'}</p>
        <h1 id="hero-title">{es?'¡Hola! Soy':"Hi, I’m"} JeyPeeh<span>.</span></h1>
        <p className="jp-hero-kicker">Software Developer &amp; Digital Creative</p>
        <p className="jp-hero-quote">“Told my mom: I'm gon' shine.”</p>
        <div className="jp-hero-actions">
          <button type="button" onClick={onWork} className="jp-hero-primary">{es?'Explorar proyectos':'Explore my work'} <span aria-hidden="true">↗</span></button>
          <a href={cv} download className="jp-hero-resume">{es?'Mi CV':'Resume'} <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v12m-4-4 4 4 4-4M5 20h14"/></svg></a>
        </div>
      </div>
    </div>
        <div className="jp-hero-socials">
          {[["GitHub","https://github.com/jeezly","github"],["LinkedIn","https://www.linkedin.com/in/jeezly","linkedin"],[es?"Correo":"Email","mailto:heezly123@gmail.com","mail"]].map(([label,href,icon])=><a key={icon} href={href} aria-label={label} title={label} {...(icon !== 'mail' ? {target:'_blank',rel:'noopener noreferrer'} : {})}><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d={icons[icon]}/></svg></a>)}
        </div>
    </div>
  </section>;
}
