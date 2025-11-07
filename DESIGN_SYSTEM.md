# 🎨 HireCipher Design System

A comprehensive guide to the brutalist neumorphism design language used throughout HireCipher.

## Design Philosophy

**Brutalist Neumorphism** combines:
- **Brutalism**: Bold, black borders, strong typography, and unapologetic structure
- **Neumorphism**: Soft shadows, depth, and modern glassmorphism effects
- **Pastel Palette**: Calming yet energetic colors that evoke tech sophistication

### Key Principles

1. **Bold but Approachable** - Strong visual hierarchy with friendly pastel colors
2. **Depth through Shadows** - Multiple shadow layers create tactile interfaces
3. **Clarity First** - Every element has clear purpose and boundaries
4. **Playful Interaction** - Animations that delight without distracting

## Color Palette

### Primary Colors

```css
--pastel-pink: #FFB6C1     /* Light Coral Pink */
--pastel-blue: #B4C7E7     /* Powder Blue */
--pastel-purple: #D4C5F9   /* Lavender */
--pastel-yellow: #FFFACD   /* Lemon Chiffon */
--pastel-green: #C1FFC1    /* Mint Green */
```

### Accent Colors

```css
--accent: #7B68EE          /* Medium Slate Blue */
--dark-bg: #1a1a2e         /* Almost Black */
--light-text: #eaeaea      /* Off White */
```

### Usage Guidelines

**Pastel Pink** - Primary actions, highlights, success states
**Pastel Blue** - Backgrounds, containers, calm sections
**Pastel Purple** - Secondary actions, hover states, gradients
**Pastel Yellow** - Warnings, moderate scores, attention
**Pastel Green** - Success, high scores, positive feedback
**Accent Purple** - Interactive elements, icons, focus states
**Dark BG** - Text, borders, strong contrast

### Color Combinations

**Hero Gradient**: `linear-gradient(135deg, pastel-blue 0%, pastel-purple 100%)`

**Button Gradient**: `linear-gradient(145deg, pastel-pink, pastel-purple)`

**Radial Accents**: `radial-gradient(circle, pastel-pink 0%, transparent 70%)`

## Typography

### Font Stack

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
  'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
```

System fonts for maximum performance and native feel.

### Type Scale

| Element | Size | Weight | Transform | Letter Spacing |
|---------|------|--------|-----------|----------------|
| H1 Hero | 7rem (112px) | 900 | UPPERCASE | 2px |
| H2 Section | 5rem (80px) | 900 | UPPERCASE | 2px |
| H3 Card | 3rem (48px) | 900 | UPPERCASE | 1px |
| H4 Subhead | 2rem (32px) | 800 | - | 1px |
| Body Large | 1.5rem (24px) | 600 | - | 0 |
| Body | 1rem (16px) | 500 | - | 0 |
| Small | 0.875rem (14px) | 500 | - | 0 |

### Brutalist Text Class

```css
.brutalist-text {
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 2px;
  text-shadow: 3px 3px 0px rgba(0, 0, 0, 0.3);
}
```

**When to use:**
- Headlines (H1, H2, H3)
- Call-to-action buttons
- Feature titles
- Section labels
- Important UI labels

## Neumorphic Elements

### Card Component

```css
.neomorph-card {
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  border: 3px solid rgba(0, 0, 0, 0.8);
  box-shadow: 
    8px 8px 0px rgba(0, 0, 0, 0.8),           /* Brutalist drop shadow */
    inset 4px 4px 8px rgba(255, 255, 255, 0.5), /* Top-left highlight */
    inset -4px -4px 8px rgba(0, 0, 0, 0.1);    /* Bottom-right shadow */
}
```

**Hover State:**
```css
.neomorph-card:hover {
  transform: translate(-4px, -4px);
  box-shadow: 
    12px 12px 0px rgba(0, 0, 0, 0.8),
    inset 4px 4px 8px rgba(255, 255, 255, 0.5),
    inset -4px -4px 8px rgba(0, 0, 0, 0.1);
}
```

### Button Component

```css
.neomorph-button {
  background: linear-gradient(145deg, var(--pastel-pink), var(--pastel-purple));
  border: 3px solid rgba(0, 0, 0, 0.9);
  box-shadow: 
    6px 6px 0px rgba(0, 0, 0, 0.9),
    inset 2px 2px 4px rgba(255, 255, 255, 0.6);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
}
```

**States:**
- **Hover**: Translate(-2px, -2px) + larger shadow
- **Active**: Translate(2px, 2px) + smaller shadow (pressed effect)
- **Disabled**: opacity: 0.5, pointer-events: none

### Input Component

```css
.neomorph-input {
  background: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(5px);
  border: 3px solid rgba(0, 0, 0, 0.8);
  box-shadow: 
    inset 4px 4px 8px rgba(0, 0, 0, 0.15),
    inset -4px -4px 8px rgba(255, 255, 255, 0.5);
}
```

**Focus State:**
```css
.neomorph-input:focus {
  border-color: var(--accent);
  box-shadow: 
    inset 4px 4px 8px rgba(0, 0, 0, 0.15),
    inset -4px -4px 8px rgba(255, 255, 255, 0.5),
    0 0 0 3px rgba(123, 104, 238, 0.3);
}
```

## Spacing System

Based on 8px grid:

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Tight spacing, icon gaps |
| sm | 8px | Small gaps, button padding |
| md | 16px | Standard padding |
| lg | 24px | Section spacing |
| xl | 32px | Large gaps |
| 2xl | 48px | Hero spacing |
| 3xl | 64px | Section margins |

## Shadow System

### Brutalist Shadows (Offset Box Shadows)

```css
/* Small */
box-shadow: 4px 4px 0px rgba(0, 0, 0, 0.8);

/* Medium */
box-shadow: 6px 6px 0px rgba(0, 0, 0, 0.9);

/* Large */
box-shadow: 8px 8px 0px rgba(0, 0, 0, 0.8);

/* XL */
box-shadow: 12px 12px 0px rgba(0, 0, 0, 0.8);
```

### Neumorphic Shadows (Inset)

```css
/* Subtle depth */
box-shadow: 
  inset 2px 2px 4px rgba(255, 255, 255, 0.6),
  inset -2px -2px 4px rgba(0, 0, 0, 0.1);

/* Medium depth */
box-shadow: 
  inset 4px 4px 8px rgba(255, 255, 255, 0.5),
  inset -4px -4px 8px rgba(0, 0, 0, 0.1);

/* Strong depth */
box-shadow: 
  inset 6px 6px 12px rgba(255, 255, 255, 0.5),
  inset -6px -6px 12px rgba(0, 0, 0, 0.15);
```

## Border System

All borders are **3px solid** for strong definition:

```css
border: 3px solid rgba(0, 0, 0, 0.8);  /* Default */
border: 3px solid rgba(0, 0, 0, 0.9);  /* Strong */
border: 3px solid var(--accent);       /* Interactive */
```

**No rounded corners except:**
- Buttons: `border-radius: 12px` (slightly rounded)
- Cards: `border-radius: 16px` (medium rounded)
- Large containers: `border-radius: 24px` (large rounded)

## Animation Patterns

### Standard Transitions

```css
transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

**Easing Functions:**
- `ease-out`: Entry animations
- `ease-in-out`: Smooth two-way animations
- `cubic-bezier(0.68, -0.55, 0.265, 1.55)`: Bouncy, playful

### Hover Transforms

```css
/* Card lift */
transform: translate(-4px, -4px);

/* Button press preview */
transform: translate(-2px, -2px);
```

### Float Animation

```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.float-animation {
  animation: float 6s ease-in-out infinite;
}
```

### Pulse Glow

```css
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(123, 104, 238, 0.5); }
  50% { box-shadow: 0 0 40px rgba(123, 104, 238, 0.8); }
}

.pulse-glow {
  animation: pulse-glow 3s ease-in-out infinite;
}
```

## Glassmorphism

For overlay elements:

```css
.glass-effect {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 2px solid rgba(255, 255, 255, 0.2);
}
```

## Coming Soon Overlay

```css
.blur-coming-soon {
  filter: blur(8px);
  pointer-events: none;
  opacity: 0.6;
}
```

With overlay badge:
```jsx
<div className="neomorph-card px-8 py-4 rounded-xl">
  <Lock size={24} />
  <span className="brutalist-text">COMING SOON</span>
</div>
```

## Responsive Breakpoints

```css
/* Mobile First */
/* Small devices (phones) - default */

/* Medium devices (tablets) */
@media (min-width: 768px) { }

/* Large devices (desktops) */
@media (min-width: 1024px) { }

/* Extra large devices */
@media (min-width: 1280px) { }
```

## Component Examples

### Feature Card (Available)

```jsx
<div className="neomorph-card p-8 rounded-2xl">
  <div className="mb-4" style={{ color: '#7B68EE' }}>
    <FileText size={48} />
  </div>
  <h3 className="text-3xl font-black mb-4 brutalist-text">
    FEATURE NAME
  </h3>
  <p className="text-lg font-semibold mb-6">
    Feature description goes here.
  </p>
  <button className="neomorph-button px-6 py-3 text-white rounded-lg">
    Try Now
  </button>
</div>
```

### Feature Card (Coming Soon)

```jsx
<div className="relative">
  <div className="neomorph-card p-8 rounded-2xl blur-coming-soon">
    {/* Content blurred */}
  </div>
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="neomorph-card px-8 py-4 rounded-xl">
      <Lock size={24} />
      <span className="text-2xl font-black brutalist-text">
        COMING SOON
      </span>
    </div>
  </div>
</div>
```

### Score Display

```jsx
<div 
  className="neomorph-card p-4 rounded-xl text-center"
  style={{ backgroundColor: getScoreColor(score, max) }}
>
  <p className="text-sm font-black brutalist-text mb-1">
    LABEL
  </p>
  <p className="text-3xl font-black">
    {score}<span className="text-xl">/{max}</span>
  </p>
</div>
```

## Accessibility

### Color Contrast
- All text on pastel backgrounds: WCAG AA compliant (4.5:1 minimum)
- Dark text (#1a1a2e) on all pastel colors meets standards
- Interactive elements have clear focus states

### Focus Indicators
```css
:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(123, 104, 238, 0.5);
}
```

### Motion
Respect `prefers-reduced-motion`:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Best Practices

### Do's ✅
- Use brutalist-text for headers and CTAs
- Combine multiple shadow layers for depth
- Keep borders thick (3px) and dark
- Use pastel gradients for backgrounds
- Add hover states to interactive elements
- Maintain 8px spacing grid

### Don'ts ❌
- Don't use thin borders or outlines
- Don't mix too many colors in one section
- Don't forget backdrop-filter for glass effects
- Don't make text too light on pastels
- Don't overuse animations
- Don't ignore mobile responsiveness

## Future Enhancements

- Dark mode variant
- Additional color themes
- Custom icon set
- Component library package
- Figma design system
- Storybook documentation

---

**Design System Version:** 1.0.0  
**Last Updated:** November 2025  
**Maintained by:** HireCipher Team

