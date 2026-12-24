import React, { useEffect, useRef, useState } from 'react';
import { naira } from '../format';
import { Bars } from './Charts';

// The slider moves in equal percentages, so cheap and expensive phones are equally easy to aim at.
const LOW = 40000;
const HIGH = 2000000;
const STEPS = 200;
const toPrice = (s) => {
  const raw = LOW * (HIGH / LOW) ** (s / STEPS);
  const unit = raw < 200000 ? 1000 : raw < 1000000 ? 5000 : 10000;
  return Math.round(raw / unit) * unit;
};
const START = 100;
const off = (guess, price) => Math.round((Math.abs(guess - price) / price) * 100);

const specs = (p) => [
  `${p.ram} GB RAM`,
  `${p.storage} GB storage`,
  `${p.screen}-inch screen`,
  p.battery && `${p.battery.toLocaleString('en-NG')} mAh battery`,
].filter(Boolean);

const GuessPrice = ({ onClose }) => {
  const [phones, setPhones] = useState(null);
  const [failed, setFailed] = useState(false);
  const [at, setAt] = useState(0);
  const [step, setStep] = useState(START);
  const [shown, setShown] = useState(false);
  const [score, setScore] = useState({ you: 0, model: 0 });
  const title = useRef(null);

  useEffect(() => {
    let live = true;
    fetch('/data/phones.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((d) => live && setPhones(d))
      .catch(() => live && setFailed(true));
    return () => { live = false; };
  }, []);
  useEffect(() => { if (phones) title.current?.focus(); }, [phones, at]);

  if (failed) return <p role="alert">The phones didn’t load. Check your connection, then <button type="button" onClick={onClose} className="link">go back to the chart</button> and try again.</p>;
  if (!phones) return <p>Loading the phones</p>;

  const phone = phones[at];
  const guess = toPrice(step);
  const you = off(guess, phone.price);
  const model = off(phone.model, phone.price);

  const reveal = () => {
    setShown(true);
    if (you !== model) setScore((s) => (you < model ? { ...s, you: s.you + 1 } : { ...s, model: s.model + 1 }));
  };
  const next = () => {
    setAt((at + 1) % phones.length);
    setStep(START);
    setShown(false);
  };

  return (
    <div>
      <h4 ref={title} tabIndex={-1} className="font-display text-3xl leading-tight outline-none">{phone.name}</h4>
      <ul className="mt-2 flex flex-wrap gap-x-5 text-soft">
        {specs(phone).map((s) => <li key={s}>{s}</li>)}
      </ul>

      {!shown && (
        <div className="mt-6">
          <label htmlFor="guess" className="font-semibold">What did it cost on Jumia?</label>
          <output htmlFor="guess" className="block font-display text-5xl leading-tight">{naira(guess)}</output>
          <div className="mt-2 flex items-center gap-3">
            <button type="button" aria-label="Lower" onClick={() => setStep(Math.max(0, step - 2))} className="size-11 shrink-0 cursor-pointer border border-haze text-2xl leading-none hover:border-ink">−</button>
            <input id="guess" type="range" className="slider" min="0" max={STEPS} value={step} aria-valuetext={naira(guess)} onChange={(e) => setStep(Number(e.target.value))} />
            <button type="button" aria-label="Higher" onClick={() => setStep(Math.min(STEPS, step + 2))} className="size-11 shrink-0 cursor-pointer border border-haze text-2xl leading-none hover:border-ink">+</button>
          </div>
          <button type="button" onClick={reveal} className="button mt-4 bg-night text-cloud hover:bg-slate-lift">Show the real price</button>
        </div>
      )}

      <div aria-live="polite">
        {shown && (
          <div className="mt-6">
            <p className="mb-5 font-display text-3xl leading-tight">
              {you < model ? 'You beat my model.' : you === model ? 'You and my model tied.' : 'My model was closer.'}
            </p>
            <Bars rows={[
              { label: 'Jumia price', value: phone.price, main: true },
              { label: 'You', note: `${you}% off`, value: guess },
              { label: 'My model', note: `${model}% off`, value: phone.model },
            ]} />
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="button" onClick={next} className="button bg-night text-cloud hover:bg-slate-lift">Try another phone</button>
              <span>You {score.you}, model {score.model}</span>
            </div>
          </div>
        )}
      </div>

      <p className="mt-6 text-[0.95rem] text-soft">
        Specs and prices are from the listings I collected. The model had never seen the phone it is pricing. Across all 1,890 listings it lands within 20% of the real price 53.3% of the time. These {phones.length} were picked at random from each price range.
      </p>
      <button type="button" onClick={onClose} className="link cursor-pointer">Back to the chart</button>
    </div>
  );
};

export default GuessPrice;
