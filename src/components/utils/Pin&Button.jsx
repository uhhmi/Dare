import { useState, lazy, Suspense } from "react";

// Pins

const PIN_TYPES = [
  'home',
  'cactus',
  'strawberry',
  'fish',
  'female',
  'male',
  'purple',
  'golden',
  'orange',
  'cheese',
  'default'
];

const PinComponent = {
  home: lazy(() => import("./icons/UxPins.jsx").then(m => ({default: m.HomePin}))),
  cactus: lazy(() => import("./icons/UxPins.jsx").then(m => ({default: m.CactusPin}))),
  orange: lazy(() => import("./icons/UxPins.jsx").then(m => ({default: m.OrangePin}))),
  cheese: lazy(() => import("./icons/UxPins.jsx").then(m => ({default: m.CheesePin}))),
  strawberry: lazy(() => import("./icons/UxPins.jsx").then(m => ({default: m.StrawberryPin}))),
  female: lazy(() => import("./icons/UxPins.jsx").then(m => ({default: m.FemalePin}))),
  fish: lazy(() => import("./icons/UxPins.jsx").then(m => ({default: m.FishPin}))),
  male: lazy(() => import("./icons/UxPins.jsx").then(m => ({default: m.MalePin}))),
  purple: lazy(() => import("./icons/UxPins.jsx").then(m => ({default: m.PurplePin}))),
  golden: lazy(() => import("./icons/UxPins.jsx").then(m => ({default: m.GoldenPin}))),
  default: lazy(() => import("./icons/UxPins.jsx").then(m => ({default: m.DefaultPin}))),
};

export const Pin = ({ type }) => {
  const SelectedPin = PinComponent[type] || PinComponent.default
  return <Suspense fallback={<div className="animate-spin"/>}>
    <SelectedPin />
  </Suspense>
};

export const DropdownPinSelector = ({ selectedPin, onSelect, backgroundGradient }) => {
  const [isOpen, setIsOpen] = useState(false);

  return <div className="relative">
    <button
      type="button"
      onClick={() => setIsOpen(!isOpen)}
      className={`flex items-center gap-2 p-2  rounded hover:cursor-pointer base_border ${backgroundGradient}`}
      aria-label="Select pin type"
    >
      <Pin type={selectedPin} />
      <span className="text-xs">▼</span>
    </button>
    
    <ul 
      className={`absolute z-10 overflow-hidden flex flex-col gap-2 mt-1 p-2 bg-blando-100 rounded 
        ${isOpen ? "max-h-[535px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"}
        base_border pinbar_transition`}
    >
      {PIN_TYPES.map(pinType => (
        <li key={pinType}>
          <button
            type="button"
            onClick={() => {
              onSelect(pinType);
              setIsOpen(false);
            }}
            className={`rounded-full hover:cursor-pointer py-1 px-2
              ${selectedPin === pinType ? "ring-2 ring-blue-500" : "hover:bg-bland-shadow/10"}
            `}
            aria-label={`Select ${pinType} pin`}
          >
            <Pin type={pinType} />
          </button>
        </li>
      ))}
    </ul>
  </div>
};

// Button

const createRotatedIcon = (rotation) => {
  // eslint-disable-next-line no-unused-vars
  return lazy(() => import("./icons/UIcons.jsx").then(m => ({
    default: (props) => (
      <m.ArrowIcon 
        className={`transform ${rotation}`} 
        {...props}
      />
    )
  })));
};

// 2. Simplified buttonComponent map
const buttonComponent = {
  sidebar: lazy(() => import("./icons/UIcons.jsx").then(m => ({ default: m.DisplayIcon }))),
  single: lazy(() => import("./icons/UIcons.jsx").then(m => ({ default: m.SinglePageIcon }))),
  double: lazy(() => import("./icons/UIcons.jsx").then(m => ({ default: m.DoublePageIcon }))),
  in: lazy(() => import("./icons/UIcons.jsx").then(m => ({ default: m.ZoomInIcon }))),
  out: lazy(() => import("./icons/UIcons.jsx").then(m => ({ default: m.ZoomOutIcon }))),
  active: lazy(() => import("./icons/UIcons.jsx").then(m => ({ default: m.ArrowActiveIcon }))),
  up: createRotatedIcon('rotate-0'),      // ↑ (default orientation)
  right: createRotatedIcon('rotate-90'),  // →
  down: createRotatedIcon('rotate-180'),  // ↓
  left: createRotatedIcon('-rotate-90'),  // ←
};

// 3. Your Button component remains largely the same
export const Button = ({ 
  type, 
  onClick, 
  active = false, 
  disabled = false,
  className = "",
  children 
}) => {
  const ButtonIcon = buttonComponent[type];

  const baseClasses = "p-2 h-fit rounded transition-all duration-300 ease-in-out";

  const variants = {
    arrow: `m-2 shadow opacity-80 ${
      disabled 
        ? "cursor-default" 
        : "hover:cursor-pointer hover:opacity-100 bg-bland-shadow/25 hover:bg-bland-shadow/15"
    }`,
    ui: `hover:bg-bland-shadow/15 hover:cursor-pointer ${
      active ? "bg-bland-shadow/15" : ""
    }`,
    zoom: "hover:bg-bland-shadow/15 hover:cursor-pointer"
  };

  let variantClass = variants.ui;
  if (['left', 'right', 'up', 'down'].includes(type)) {
    variantClass = variants.arrow;
  } else if (['in', 'out', 'sidebar'].includes(type)) {
    variantClass = variants.zoom;
  }

  return (
    <Suspense fallback={<div className="animate-spin size-6"/>}>
      <button
        onClick={onClick}
        disabled={disabled}
        className={`${baseClasses} ${variantClass} ${className}`}
      >
        {ButtonIcon ? <ButtonIcon /> : children}
      </button>
    </Suspense>
  );
};
