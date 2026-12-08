import { createPortal } from 'react-dom';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useDialogFocus } from './accessibility.js';

export default function Modal({ open, onClose, children, className = '' }) {
  const {language}=useLanguage();
  const ref=useDialogFocus(open,onClose);
  if (!open) return null;
  const label=language==='es'?'Detalles':'Details';
  return createPortal(<div ref={ref} className="modal modal-open" onClick={onClose} role="dialog" aria-modal="true" aria-label={label}>
    <div className={`modal-box max-w-2xl relative max-h-[90dvh] overflow-y-auto overscroll-contain ${className}`} onClick={e=>e.stopPropagation()}>
      {children}<div className="modal-action"><button type="button" className="btn btn-outline btn-error" onClick={onClose}>{language==='es'?'Cerrar':'Close'}</button></div>
    </div>
  </div>,document.body);
}
