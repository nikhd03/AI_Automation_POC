window.LLValidation = {
  email(value){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim()); },
  phone(value){ return /^\+?[0-9\s()-]{7,18}$/.test(String(value).trim()) && String(value).replace(/\D/g,'').length >= 7; },
  required(value){ return String(value ?? '').trim().length > 0; },
  positiveNumber(value){ return value !== '' && Number.isFinite(Number(value)) && Number(value) > 0; },
  validDate(value){ if(!value) return false; const d=new Date(value+'T00:00:00'); return !Number.isNaN(d.getTime()) && d <= new Date(); }
};
