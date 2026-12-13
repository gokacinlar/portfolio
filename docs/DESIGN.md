# Colors

## Base Palette

- One (Light): #FDF9FD
- Two (Dark): #1F1F24
- Three (Blue accent): #0f3d75
- Four (Red accent): #F03D1F
- Five (Dark purple): #2A293B
- Six (Yellow primary): #FCD93A
- Seven (Yellow secondary): #F9C80E
- Eight (Light purple): #f0ebf0

## Theme Variables

### Light Theme

- Background (bs-body-bg): #FDF9FD
- Text (bs-body-color): #1F1F24

### Dark Theme

- Background (bs-body-bg): #1F1F24
- Text (bs-body-color): #FDF9FD
- Eight (clr-eight): #131112

## Typography

- Base Font Size: 16px
- Primary Font Family: Geist, Franuces, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, Arial, sans-serif
- Monospace Font Family: Cascadia Code, Fira Code, Source Code Pro, Menlo, Consolas, Courier New, monospace

## Border Radius

- Small: 18px
- Large: 23px
- Extra Large: 28px
- Extra Extra Large: 42px

## Component Sizes

- Content width: 650px
- Logo (desktop): 412px
- Icon small: 54px
- Icon (default): 72px
- Header button height: 54px
- Default element height: 54px

## Breakpoints

- Phone: 320px - 599px
- Phone Portrait: 320px - 479px (portrait orientation)
- Phone Landscape: 480px - 767px (landscape orientation)
- Tablet: 600px - 1023px
- Tablet Portrait: 600px - 899px (portrait orientation)
- Tablet Landscape: 900px - 1024px (landscape orientation)
- Desktop Small: 1024px - 1280px
- Desktop Large: 1280px - 1439px
- Large Screen: 1440px+
- High Resolution: -webkit-min-device-pixel-ratio: 1.5, min-resolution: 144dpi


## Button Edge Treatment (`.bee-color-btn`)

Layered inset `box-shadow` (chamfered/"shiny" edges):

```css
box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 -1px 0 rgba(0, 0, 0, 0.15),
    inset 1px 1px 0 rgba(255, 255, 255, 0.5),
    inset -1px -1px 0 rgba(0, 0, 0, 0.3);
```

## Featured Plan Card 3D Tilt (`#featuredPlans .featured-plan`)

Applied via `vanilla-tilt` (`data-tilt`, `data-tilt-perspective="500"`):

```css
.featured-plan {
    transform-style: preserve-3d;
    transform: perspective(500px);
}

.featured-plan > .card-header {
    transform: translateZ(20px);
}

.featured-plan > .card-body {
    transform: translateZ(40px);
}

.featured-plan > .card-footer {
    transform: translateZ(60px);
}
```
